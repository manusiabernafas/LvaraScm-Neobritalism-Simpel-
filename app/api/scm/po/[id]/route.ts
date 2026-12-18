import { NextRequest, NextResponse } from 'next/server';
import { getDb, insertAuditEntry } from '@/lib/db';
import { AuditLogEntry, PurchaseOrder } from '@/lib/types';

export const runtime = 'nodejs';

export async function PATCH(
  req: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const { id } = await context.params;
    const body = (await req.json()) as {
      po: PurchaseOrder;
      audit?: AuditLogEntry;
    };
    const { po, audit } = body;

    if (!po) {
      return NextResponse.json({ error: 'Data PO tidak lengkap.' }, { status: 400 });
    }

    const db = getDb();
    db.prepare(
      `UPDATE purchase_orders
       SET supplier_id = ?, supplier_name = ?, category = ?, items_json = ?,
           total_amount = ?, eta = ?, courier = ?, tracking_code = ?,
           status = ?, approval_status = ?, approved_by = ?, notes = ?,
           is_delayed = ?, delay_reason = ?
       WHERE id = ?`
    ).run(
      po.supplierId,
      po.supplierName,
      po.category,
      JSON.stringify(po.items),
      po.totalAmount,
      po.eta,
      po.courier,
      po.trackingCode,
      po.status,
      po.approvalStatus,
      po.approvedBy ?? null,
      po.notes ?? null,
      po.isDelayed ? 1 : 0,
      po.delayReason ?? null,
      id
    );

    if (audit) {
      insertAuditEntry(audit);
    }

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('SQLite update PO error:', err);
    return NextResponse.json({ error: 'Gagal memperbarui PO di SQLite.' }, { status: 500 });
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
    db.prepare('DELETE FROM purchase_orders WHERE id = ?').run(id);
    if (audit) insertAuditEntry(audit);

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('SQLite delete PO error:', err);
    return NextResponse.json({ error: 'Gagal menghapus PO di SQLite.' }, { status: 500 });
  }
}
