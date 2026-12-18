import { NextRequest, NextResponse } from 'next/server';
import { getDb, insertAuditEntry } from '@/lib/db';
import { AuditLogEntry } from '@/lib/types';

export const runtime = 'nodejs';

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = (await req.json()) as {
      active: boolean;
      audit?: AuditLogEntry;
    };

    const db = getDb();
    db.prepare('UPDATE users SET active = ? WHERE id = ?').run(body.active ? 1 : 0, id);
    if (body.audit) insertAuditEntry(body.audit);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('SQLite toggle user error:', err);
    return NextResponse.json({ error: 'Gagal mengubah status user di SQLite.' }, { status: 500 });
  }
}

export async function DELETE(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    let audit: AuditLogEntry | undefined;
    try {
      const body = (await req.json()) as { audit?: AuditLogEntry };
      audit = body.audit;
    } catch {
      // Optional body
    }

    const db = getDb();
    db.prepare('DELETE FROM users WHERE id = ?').run(id);
    if (audit) insertAuditEntry(audit);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('SQLite delete user error:', err);
    return NextResponse.json({ error: 'Gagal menghapus user di SQLite.' }, { status: 500 });
  }
}
