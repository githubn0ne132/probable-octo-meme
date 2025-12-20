import { NextResponse } from 'next/server';
import db from '@/lib/db';

export async function POST() {
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'Not allowed in production' }, { status: 403 });
  }

  try {
    db.exec('DELETE FROM transactions');
    // Don't delete categories as they are seeded and needed
    return NextResponse.json({ success: true });
  } catch (error) {
    return NextResponse.json({ error: 'Failed to reset DB' }, { status: 500 });
  }
}
