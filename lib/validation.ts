import { z } from "zod";

export const RawTransactionSchema = z.object({
  date: z.string(), // We will validate format later
  amount: z.string(), // Often comes as string "12,00" or "-10.50"
  label: z.string(),
});

export const TransactionSchema = z.object({
  id: z.string(),
  date: z.string(),
  amount: z.number(),
  label: z.string(),
  originalRaw: z.string(),
  category: z.string().optional(),
});
