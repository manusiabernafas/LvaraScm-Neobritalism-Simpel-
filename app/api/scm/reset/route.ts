import { NextRequest, NextResponse } from 'next/server';
import { getDb, insertAuditEntry, readFullBootstrap, seedAllTables } from '@/lib/db';
import { AuditLogEntry } from '@/lib/types';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    let audit: AuditLogEntry | undefined;
    try {
      const body = (await req.json()) as { audit?: AuditLogEntry };
      audit = body.audit;
    } catch {
      // Optional body
    }

    const db = getDb();
    seedAllTables(db);
    if (audit) {
      insertAuditEntry(audit);
    }

    const fresh = readFullBootstrap();
    return NextResponse.json(fresh);
  } catch (err) {
    console.error('SQLite reset error:', err);
    return NextResponse.json({ error: 'Gagal mereset database SQLite.' }, { status: 500 });
  }
}
