import { NextRequest, NextResponse } from 'next/server';
import { getDb, insertAuditEntry } from '@/lib/db';
import { AuditLogEntry, PurchaseOrder } from '@/lib/types';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      po: PurchaseOrder;
      audit?: AuditLogEntry;
    };
    const { po, audit } = body;

    if (!po || !po.id || !po.poNumber || !po.supplierId) {
      return NextResponse.json({ error: 'Data Purchase Order tidak valid.' }, { status: 400 });
    }

    const db = getDb();
    db.prepare(
      `INSERT INTO purchase_orders (
        id, po_number, supplier_id, supplier_name, category, items_json,
        total_amount, eta, courier, tracking_code, status, approval_status,
        approved_by, created_by, created_at, notes, is_delayed, delay_reason
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      po.id,
      po.poNumber,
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
      po.createdBy,
      po.createdAt,
      po.notes ?? null,
      po.isDelayed ? 1 : 0,
      po.delayReason ?? null
    );

    if (audit) {
      insertAuditEntry(audit);
    }

    return NextResponse.json({ ok: true, po });
  } catch (err) {
    console.error('SQLite create PO error:', err);
    return NextResponse.json({ error: 'Gagal menyimpan PO ke SQLite.' }, { status: 500 });
  }
}
