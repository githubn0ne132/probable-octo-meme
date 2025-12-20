import { NextRequest, NextResponse } from 'next/server';
import db from '@/lib/db';

export async function GET(request: NextRequest) {
  const searchParams = request.nextUrl.searchParams;
  const page = parseInt(searchParams.get('page') || '1');
  const limit = parseInt(searchParams.get('limit') || '50');
  const offset = (page - 1) * limit;

  try {
    const stmt = db.prepare(`
      SELECT t.*, c.name as category_name, c.type as category_type
      FROM transactions t
      LEFT JOIN categories c ON t.category_id = c.id
      ORDER BY t.date DESC, t.id DESC
      LIMIT ? OFFSET ?
    `);

    const transactions = stmt.all(limit, offset);

    const countStmt = db.prepare('SELECT COUNT(*) as count FROM transactions');
    const totalResult = countStmt.get() as { count: number };

    return NextResponse.json({
      data: transactions,
      pagination: {
        total: totalResult.count,
        page,
        limit,
        totalPages: Math.ceil(totalResult.count / limit)
      }
    });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to fetch transactions' }, { status: 500 });
  }
}

export async function PUT(request: NextRequest) {
  try {
    const body = await request.json();
    const { id, category_id } = body;

    if (!id || category_id === undefined) {
      return NextResponse.json({ error: 'Missing id or category_id' }, { status: 400 });
    }

    const stmt = db.prepare('UPDATE transactions SET category_id = ? WHERE id = ?');
    const result = stmt.run(category_id, id);

    if (result.changes === 0) {
      return NextResponse.json({ error: 'Transaction not found' }, { status: 404 });
    }

    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to update transaction' }, { status: 500 });
  }
}
