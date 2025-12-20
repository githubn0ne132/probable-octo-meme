import { describe, it, expect } from 'vitest';
import { z } from 'zod';
import { TransactionSchema, RawTransactionSchema } from '@/lib/validation';

describe('Validation Schemas', () => {
  it('should validate a correct transaction', () => {
    const validTransaction = {
      id: 'some-hash',
      date: '2024-01-01',
      amount: 1000, // cents
      label: 'Salary',
      originalRaw: 'raw data',
    };
    const result = TransactionSchema.safeParse(validTransaction);
    expect(result.success).toBe(true);
  });

  it('should validate a raw transaction', () => {
      const raw = {
          date: '01/01/2024',
          amount: '1000,00',
          label: 'Test'
      };
      const result = RawTransactionSchema.safeParse(raw);
      expect(result.success).toBe(true);
  })
});
