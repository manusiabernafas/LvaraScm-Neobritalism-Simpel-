import { NextRequest, NextResponse } from 'next/server';
import { getDb, insertAuditEntry } from '@/lib/db';
import { AuditLogEntry, KopSuratConfig } from '@/lib/types';

export const runtime = 'nodejs';

export async function PUT(req: NextRequest) {
  try {
    const body = (await req.json()) as {
      kop: KopSuratConfig;
      audit?: AuditLogEntry;
    };
    const { kop, audit } = body;

    if (!kop || !kop.companyName) {
      return NextResponse.json({ error: 'Konfigurasi Kop Surat tidak valid.' }, { status: 400 });
    }

    const db = getDb();
    db.prepare(
      `UPDATE kop_surat
       SET logo_base64 = ?, company_name = ?, tagline = ?, address = ?,
           phone = ?, email = ?, website = ?, npwp = ?, city = ?,
           signer_title = ?, signer_name = ?
       WHERE id = 1`
    ).run(
      kop.logoBase64 ?? '',
      kop.companyName,
      kop.tagline ?? '',
      kop.address ?? '',
      kop.phone ?? '',
      kop.email ?? '',
      kop.website ?? '',
      kop.npwp ?? '',
      kop.city ?? '',
      kop.signerTitle ?? '',
      kop.signerName ?? ''
    );

    if (audit) insertAuditEntry(audit);
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error('SQLite update Kop error:', err);
    return NextResponse.json({ error: 'Gagal memperbarui Kop Surat di SQLite.' }, { status: 500 });
  }
}
