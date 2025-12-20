import { sql } from "drizzle-orm";
import { text, integer, sqliteTable } from "drizzle-orm/sqlite-core";

export const transactions = sqliteTable("transactions", {
  id: text("id").primaryKey(), // Deterministic hash
  date: text("date").notNull(), // ISO string
  amount: integer("amount").notNull(), // In cents
  label: text("label").notNull(),
  originalRaw: text("original_raw").notNull(),
  category: text("category"),
  createdAt: text("created_at")
    .default(sql`(CURRENT_TIMESTAMP)`)
    .notNull(),
});

export type Transaction = typeof transactions.$inferSelect;
export type NewTransaction = typeof transactions.$inferInsert;
