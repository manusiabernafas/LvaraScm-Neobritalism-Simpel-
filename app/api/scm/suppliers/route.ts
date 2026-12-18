import { NextRequest, NextResponse } from 'next/server';
import { getDb, insertAuditEntry } from '@/lib/db';
import { AuditLogEntry, Supplier } from '@/lib/types';

export const runtime = 'nodejs';

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      supplier: Supplier;
      audit?: AuditLogEntry;
    };
    const { supplier, audit } = body;

    if (!supplier || !supplier.id || !supplier.name) {
      return NextResponse.json({ error: 'Data pemasok tidak valid.' }, { status: 400 });
    }

    const db = getDb();
    db.prepare(
      `INSERT INTO suppliers (
        id, code, name, category, contact_name, phone, email, city,
        avg_lead_time_days, sla_score, on_time_rate, total_spend, status
      ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    ).run(
      supplier.id,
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
      supplier.status
    );

    if (audit) insertAuditEntry(audit);
    return NextResponse.json({ ok: true, supplier });
  } catch (err) {
    console.error('SQLite create supplier error:', err);
    return NextResponse.json({ error: 'Gagal menyimpan pemasok ke SQLite.' }, { status: 500 });
  }
}
