import { NextRequest, NextResponse } from 'next/server';
import { insertAuditEntry } from '@/lib/db';
import { AuditLogEntry } from '@/lib/types';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const entry = (await req.json()) as AuditLogEntry;
    if (!entry || !entry.id || !entry.action) {
      return NextResponse.json({ error: 'Audit log tidak valid.' }, { status: 400 });
    }
    insertAuditEntry(entry);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('SQLite audit log error:', err);
    return NextResponse.json({ error: 'Gagal mencatat audit log ke SQLite.' }, { status: 500 });
  }
}
