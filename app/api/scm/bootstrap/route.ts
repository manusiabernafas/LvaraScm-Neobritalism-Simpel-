import { NextResponse } from 'next/server';
import { readFullBootstrap } from '@/lib/db';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    const data = readFullBootstrap();
    return NextResponse.json(data);
  } catch (err) {
    console.error('SQLite bootstrap error:', err);
    return NextResponse.json(
      { error: 'Gagal memuat database SQLite LvarScm.' },
      { status: 500 }
    );
  }
}
