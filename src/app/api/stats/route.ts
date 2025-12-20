import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET() {
  try {
    // Total Income and Expense
    const totalsStmt = db.prepare(`
      SELECT
        SUM(CASE WHEN c.type = 'income' THEN t.amount ELSE 0 END) as total_income,
        SUM(CASE WHEN c.type = 'expense' THEN t.amount ELSE 0 END) as total_expense
      FROM transactions t
      LEFT JOIN categories c ON t.category_id = c.id
    `);

    const totals = totalsStmt.get() as { total_income: number, total_expense: number };

    // Uncategorized total
    const uncategorizedStmt = db.prepare(`
      SELECT SUM(amount) as total
      FROM transactions
      WHERE category_id IS NULL
    `);
    const uncategorized = uncategorizedStmt.get() as { total: number };

    // Expense by Category
    const byCategoryStmt = db.prepare(`
      SELECT c.name, SUM(t.amount) as total
      FROM transactions t
      JOIN categories c ON t.category_id = c.id
      WHERE c.type = 'expense'
      GROUP BY c.name
      ORDER BY total DESC
    `);
    const expenseByCategory = byCategoryStmt.all();

    return NextResponse.json({
      summary: {
        income: totals.total_income || 0,
        expense: totals.total_expense || 0,
        uncategorized: uncategorized.total || 0,
        net: (totals.total_income || 0) - (totals.total_expense || 0)
      },
      expenseByCategory
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch stats' }, { status: 500 });
  }
}
