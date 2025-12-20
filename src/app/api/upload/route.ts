import { NextRequest, NextResponse } from 'next/server';
import Papa from 'papaparse';
import db from '@/lib/db';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const fileContent = await file.text();

    // Parse CSV
    const parsed = Papa.parse(fileContent, {
      header: true,
      skipEmptyLines: true,
      transformHeader: (header) => header.trim().toLowerCase(),
    });

    if (parsed.errors.length > 0) {
      console.error('CSV Parsing errors:', parsed.errors);
      return NextResponse.json({ error: 'Error parsing CSV', details: parsed.errors }, { status: 400 });
    }

    const transactions = parsed.data;
    let insertedCount = 0;

    const insertStmt = db.prepare(`
      INSERT INTO transactions (date, amount, description, bank_name)
      VALUES (?, ?, ?, ?)
    `);

    // Basic heuristic to identify columns
    // We expect: Date, Amount, Description/Label
    // Common headers: date, date operation, montant, amount, libelle, description, label

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const transaction = db.transaction((rows: any[]) => {
      for (const row of rows) {
        // Find Date
        const dateKey = Object.keys(row).find(k => k.includes('date'));
        // Find Amount
        const amountKey = Object.keys(row).find(k => k.includes('amount') || k.includes('montant') || k.includes('credit') || k.includes('debit'));
        // Find Description
        const descKey = Object.keys(row).find(k => k.includes('desc') || k.includes('libelle') || k.includes('label') || k.includes('operation'));

        if (dateKey && amountKey && descKey) {
          const dateStr = row[dateKey];
          let amountStr = row[amountKey];
          const description = row[descKey];

          // Normalize Amount (handle comma as decimal separator, etc)
          // Boursorama/CA often use French format: "1 200,50" or "-12,00"
          let amount = 0;
          if (typeof amountStr === 'string') {
            amountStr = amountStr.replace(/\s/g, '').replace(',', '.');
            amount = parseFloat(amountStr);
          } else if (typeof amountStr === 'number') {
            amount = amountStr;
          }

          if (isNaN(amount)) continue;

          insertStmt.run(dateStr, amount, description, 'Unknown'); // Bank name could be inferred from filename or input
          insertedCount++;
        }
      }
    });

    transaction(transactions);

    return NextResponse.json({ success: true, count: insertedCount });
  } catch (error) {
    console.error('Upload error:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
