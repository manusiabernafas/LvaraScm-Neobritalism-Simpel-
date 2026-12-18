import { NextRequest, NextResponse } from 'next/server';
import { getDb, insertAuditEntry } from '@/lib/db';
import { AuditLogEntry, UserAccount } from '@/lib/types';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      user: UserAccount;
      audit?: AuditLogEntry;
    };
    const { user, audit } = body;

    if (!user || !user.id || !user.email) {
      return NextResponse.json({ error: 'Data akun user tidak valid.' }, { status: 400 });
    }

    const db = getDb();
    db.prepare(
      `INSERT INTO users (id, name, email, pin, role, department, active, created_at)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      user.id,
      user.name,
      user.email,
      user.pin,
      user.role,
      user.department,
      user.active ? 1 : 0,
      user.createdAt
    );

    if (audit) insertAuditEntry(audit);
    return NextResponse.json({ ok: true, user });
  } catch (err) {
    console.error('SQLite create user error:', err);
    return NextResponse.json({ error: 'Gagal menambah akun user ke SQLite.' }, { status: 500 });
  }
}
