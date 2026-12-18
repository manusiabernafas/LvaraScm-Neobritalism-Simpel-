import { NextRequest, NextResponse } from 'next/server';
import { getDb, insertAuditEntry } from '@/lib/db';
import { AuditLogEntry, Supplier } from '@/lib/types';

export const runtime = 'nodejs';

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = (await req.json()) as {
      supplier: Supplier;
      audit?: AuditLogEntry;
    };
    const { supplier, audit } = body;

    const db = getDb();
    db.prepare(
      `UPDATE suppliers
       SET code = ?, name = ?, category = ?, contact_name = ?, phone = ?,
           email = ?, city = ?, avg_lead_time_days = ?, sla_score = ?,
           on_time_rate = ?, total_spend = ?, status = ?
       WHERE id = ?`
    ).run(
      supplier.code,
      supplier.name,
      supplier.category,
      supplier.contactName,
      supplier.phone,
      supplier.email,
      supplier.city,
      supplier.avgLeadTimeDays,
      supplier.slaScore,
      supplier.onTimeRate,
      supplier.totalSpend,
      supplier.status,
      id
    );

    if (audit) insertAuditEntry(audit);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('SQLite update supplier error:', err);
    return NextResponse.json({ error: 'Gagal memperbarui pemasok di SQLite.' }, { status: 500 });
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
    db.prepare('DELETE FROM suppliers WHERE id = ?').run(id);
    if (audit) insertAuditEntry(audit);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('SQLite delete supplier error:', err);
    return NextResponse.json({ error: 'Gagal menghapus pemasok di SQLite.' }, { status: 500 });
  }
}
