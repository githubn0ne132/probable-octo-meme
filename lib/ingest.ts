"use server";

import { db } from "./db";
import { transactions, type NewTransaction } from "./schema";
import { z } from "zod";
import crypto from "crypto";
import jschardet from "jschardet";
import { sql } from "drizzle-orm";

// Helper to parse French/European number formats (e.g. "1 200,50" -> 1200.50)
function parseAmount(amountStr: string): number {
  // Remove spaces
  let clean = amountStr.replace(/\s/g, "");
  // Replace comma with dot
  clean = clean.replace(",", ".");
  const val = parseFloat(clean);
  if (isNaN(val)) return 0;
  // Store in cents
  return Math.round(val * 100);
}

// Helper to generate deterministic hash
function generateHash(date: string, amount: number, label: string): string {
  const data = `${date}|${amount}|${label.trim().toLowerCase()}`;
  return crypto.createHash("sha256").update(data).digest("hex");
}

export async function processFile(formData: FormData) {
  const file = formData.get("file") as File;
  if (!file) {
    throw new Error("No file uploaded");
  }

  const buffer = await file.arrayBuffer();
  const nodeBuffer = Buffer.from(buffer);

  // Detect encoding
  const detected = jschardet.detect(nodeBuffer);
  const encoding = detected.encoding || "utf-8";

  const decoder = new TextDecoder(encoding);
  const content = decoder.decode(nodeBuffer);

  // Simple CSV parsing (assuming headers exist)
  // TODO: Make this more robust for different bank formats.
  // For now, we look for common headers or assume column order if specified.
  // We'll try to guess columns based on header row.

  const lines = content.split(/\r?\n/).filter(line => line.trim() !== "");
  if (lines.length < 2) throw new Error("File is empty or invalid");

  const header = lines[0].toLowerCase();
  const separator = header.includes(";") ? ";" : ",";

  // Map columns
  const headers = lines[0].split(separator).map(h => h.trim().replace(/"/g, "").toLowerCase());

  const dateIdx = headers.findIndex(h => h.includes("date") || h.includes("jour"));
  const amountIdx = headers.findIndex(h => h.includes("montant") || h.includes("amount") || h.includes("crédit") || h.includes("debit"));
  // Note: some banks split credit/debit. For simplicity, we assume signed amount or "montant".

  const labelIdx = headers.findIndex(h => h.includes("libellé") || h.includes("label") || h.includes("description") || h.includes("opé"));

  if (dateIdx === -1 || amountIdx === -1) {
    throw new Error("Could not detect Date or Amount columns");
  }

  const newTransactions: NewTransaction[] = [];
  const skipped = 0;

  for (let i = 1; i < lines.length; i++) {
    const line = lines[i];
    // basic split respecting quotes is hard without library, but banking exports usually simpler.
    // Let's stick to simple split for now.
    const cols = line.split(separator).map(c => c.trim().replace(/^"|"$/g, ""));

    if (cols.length < headers.length) continue;

    const dateStr = cols[dateIdx];
    const amountStr = cols[amountIdx];
    const label = labelIdx !== -1 ? cols[labelIdx] : "Unknown";

    if (!dateStr || !amountStr) continue;

    // Normalizing Date (expecting DD/MM/YYYY or YYYY-MM-DD)
    let isoDate = dateStr;
    if (dateStr.includes("/")) {
      const parts = dateStr.split("/");
      if (parts.length === 3) {
        // Assume DD/MM/YYYY
        isoDate = `${parts[2]}-${parts[1]}-${parts[0]}`;
      }
    }

    const amountInCents = parseAmount(amountStr);
    const hash = generateHash(isoDate, amountInCents, label);

    newTransactions.push({
      id: hash,
      date: isoDate,
      amount: amountInCents,
      label: label,
      originalRaw: line,
    });
  }

  // Bulk insert with ignore on conflict (deduplication)
  if (newTransactions.length > 0) {
    // SQLite allows INSERT OR IGNORE
    // Drizzle: .onConflictDoNothing()
    await db.insert(transactions)
      .values(newTransactions)
      .onConflictDoNothing()
      .run();
  }

  return {
    processed: newTransactions.length,
    skipped
  };
}
