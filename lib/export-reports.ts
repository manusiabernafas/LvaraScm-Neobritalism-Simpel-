'use client';

import * as XLSX from 'xlsx';
import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import {
  AuditLogEntry,
  KopSuratConfig,
  PurchaseOrder,
  SCMMetrics,
  Supplier,
  UserAccount,
} from './types';
import { formatDateID, formatDateTimeID, formatRupiah, getTodayISODate } from './formatters';

function getRoleLabel(role: UserAccount['role']): string {
  return role === 'super_admin' ? 'SUPER ADMIN' : 'ADMIN';
}

export function exportToExcel(params: {
  purchaseOrders: PurchaseOrder[];
  suppliers: Supplier[];
  metrics: SCMMetrics;
  kop: KopSuratConfig;
  auditLog: AuditLogEntry[];
  currentUser: UserAccount;
}): string {
  const { purchaseOrders, suppliers, metrics, kop, auditLog, currentUser } = params;
  const wb = XLSX.utils.book_new();
  const today = getTodayISODate();
  const printDateText = formatDateTimeID(new Date().toISOString());

  const makeKopRows = (sheetTitle: string): (string | number)[][] => [
    [kop.companyName || 'PT LVARSCM LOGISTIK NUSANTARA'],
    [kop.tagline || 'Supply Chain Management Report'],
    [`Alamat: ${kop.address || '-'}`],
    [
      `Telp/WA: ${kop.phone || '-'} | Email: ${kop.email || '-'} | Web: ${kop.website || '-'} | NPWP: ${kop.npwp || '-'}`,
    ],
    [`Laporan: ${sheetTitle} | Dicetak: ${printDateText} | Oleh: ${currentUser.name} (${getRoleLabel(currentUser.role)})`],
    [],
  ];

  // Sheet 1: Purchase_Orders
  const poHeaders = [
    'No. PO',
    'Supplier',
    'Kategori',
    'Daftar Item',
    'Nilai Total (Rp)',
    'ETA',
    'Ekspedisi & Resi',
    'Status Pipeline',
    'Status Approval',
    'Keterangan / Kendala',
  ];
  const poRows = purchaseOrders.map((po) => [
    po.poNumber,
    po.supplierName,
    po.category,
    po.items.map((it) => `${it.name} (${it.qty} ${it.unit})`).join('; '),
    po.totalAmount,
    formatDateID(po.eta),
    `${po.courier} (${po.trackingCode})`,
    po.status,
    po.approvalStatus,
    po.isDelayed && po.delayReason ? `TERLAMBAT: ${po.delayReason}` : po.notes || '-',
  ]);
  const wsPO = XLSX.utils.aoa_to_sheet([
    ...makeKopRows('Purchase Orders & Pengiriman'),
    poHeaders,
    ...poRows,
  ]);
  wsPO['!cols'] = [
    { wch: 16 },
    { wch: 28 },
    { wch: 22 },
    { wch: 38 },
    { wch: 18 },
    { wch: 14 },
    { wch: 28 },
    { wch: 20 },
    { wch: 20 },
    { wch: 34 },
  ];
  XLSX.utils.book_append_sheet(wb, wsPO, 'Purchase_Orders');

  // Sheet 2: Performa_Supplier
  const supHeaders = [
    'Kode Vendor',
    'Nama Supplier',
    'Kategori',
    'Kontak PIC',
    'Telepon',
    'Email',
    'Kota',
    'Lead Time (Hari)',
    'Skor SLA (0-100)',
    'On-Time Rate (%)',
    'Total Spend (Rp)',
    'Status Kontrak',
  ];
  const supRows = suppliers.map((s) => [
    s.code,
    s.name,
    s.category,
    s.contactName,
    s.phone,
    s.email,
    s.city,
    s.avgLeadTimeDays,
    s.slaScore,
    s.onTimeRate,
    s.totalSpend,
    s.status,
  ]);
  const wsSup = XLSX.utils.aoa_to_sheet([
    ...makeKopRows('Direktori & Performa Supplier'),
    supHeaders,
    ...supRows,
  ]);
  wsSup['!cols'] = [
    { wch: 14 },
    { wch: 28 },
    { wch: 22 },
    { wch: 20 },
    { wch: 18 },
    { wch: 26 },
    { wch: 16 },
    { wch: 16 },
    { wch: 16 },
    { wch: 16 },
    { wch: 18 },
    { wch: 14 },
  ];
  XLSX.utils.book_append_sheet(wb, wsSup, 'Performa_Supplier');

  // Sheet 3: Analitik_SCM
  const delayedPOs = purchaseOrders.filter((po) => po.isDelayed);
  const analyticsRows: (string | number)[][] = [
    ...makeKopRows('Analitik Kinerja Rantai Pasok (SCM)'),
    ['RINGKASAN KPI UTAMA', 'NILAI'],
    ['Total Nilai Pengadaan (Spend)', formatRupiah(metrics.totalSpend)],
    ['Jumlah PO Aktif', metrics.activePOsCount],
    ['PO Menunggu Approval Super Admin', metrics.pendingApprovalCount],
    ['On-Time In-Full (OTIF)', `${metrics.otifRate}%`],
    ['Rata-rata Lead Time Pemasok', `${metrics.avgLeadTime} Hari`],
    ['Fill Rate Pemenuhan Order', `${metrics.fillRate}%`],
    ['Rata-rata Skor SLA Pemasok', `${metrics.avgSlaScore} / 100`],
    [],
    ['DISTRIBUSI BIAYA PER KATEGORI', 'TOTAL SPEND (Rp)', 'PORSI (%)'],
    ...metrics.categoryBreakdown.map((c) => [c.category, c.amount, `${c.percentage}%`]),
    [],
    ['BOTTLENECK & PENGIRIMAN TERLAMBAT', 'SUPPLIER', 'ALASAN KENDALA'],
    ...(delayedPOs.length > 0
      ? delayedPOs.map((po) => [po.poNumber, po.supplierName, po.delayReason || 'Kendala transit'])
      : [['Tidak ada pengiriman terlambat', '-', '-']]),
  ];
  const wsAnalytics = XLSX.utils.aoa_to_sheet(analyticsRows);
  wsAnalytics['!cols'] = [{ wch: 36 }, { wch: 28 }, { wch: 48 }];
  XLSX.utils.book_append_sheet(wb, wsAnalytics, 'Analitik_SCM');

  // Sheet 4: Audit_Log (Khusus Super Admin)
  if (currentUser.role === 'super_admin') {
    const auditHeaders = ['Waktu', 'Aktor', 'Role', 'Email', 'Aktivitas', 'Target', 'Detail'];
    const auditRows = auditLog.map((log) => [
      formatDateTimeID(log.timestamp),
      log.actorName,
      getRoleLabel(log.actorRole),
      log.actorEmail,
      log.action,
      log.target,
      log.detail,
    ]);
    const wsAudit = XLSX.utils.aoa_to_sheet([
      ...makeKopRows('Audit Log Aktivitas Sistem (Super Admin)'),
      auditHeaders,
      ...auditRows,
    ]);
    wsAudit['!cols'] = [
      { wch: 20 },
      { wch: 18 },
      { wch: 14 },
      { wch: 26 },
      { wch: 22 },
      { wch: 18 },
      { wch: 46 },
    ];
    XLSX.utils.book_append_sheet(wb, wsAudit, 'Audit_Log');
  }

  const filename = `lvarscm-laporan-${today}.xlsx`;
  XLSX.writeFile(wb, filename);
  return filename;
}

function detectImageFormat(dataUrl: string): 'PNG' | 'JPEG' | 'WEBP' {
  if (dataUrl.startsWith('data:image/png')) return 'PNG';
  if (dataUrl.startsWith('data:image/webp')) return 'WEBP';
  return 'JPEG';
}

export function exportToPDF(params: {
  purchaseOrders: PurchaseOrder[];
  suppliers: Supplier[];
  metrics: SCMMetrics;
  kop: KopSuratConfig;
  currentUser: UserAccount;
}): string {
  const { purchaseOrders, suppliers, metrics, kop, currentUser } = params;
  const doc = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });
  const pageWidth = doc.internal.pageSize.getWidth();
  const pageHeight = doc.internal.pageSize.getHeight();
  const marginX = 14;
  const today = getTodayISODate();

  // 1. Custom Kop & Logo Header
  let textStartX = marginX;
  const topY = 12;

  if (kop.logoBase64) {
    try {
      const fmt = detectImageFormat(kop.logoBase64);
      doc.addImage(kop.logoBase64, fmt, marginX, topY, 22, 22, undefined, 'FAST');
      textStartX = marginX + 27;
    } catch {
      // Fallback geometric badge if base64 image cannot be parsed
      doc.setFillColor(255, 107, 26);
      doc.rect(marginX, topY, 20, 20, 'F');
      doc.setFillColor(255, 243, 235);
      doc.rect(marginX + 3, topY + 3, 14, 5, 'F');
      textStartX = marginX + 25;
    }
  } else {
    doc.setFillColor(255, 107, 26);
    doc.rect(marginX, topY, 20, 20, 'F');
    doc.setDrawColor(43, 20, 8);
    doc.setLineWidth(0.8);
    doc.rect(marginX, topY, 20, 20, 'S');
    doc.setFillColor(255, 243, 235);
    doc.rect(marginX + 3, topY + 3, 14, 5, 'F');
    doc.setTextColor(255, 255, 255);
    doc.setFont('helvetica', 'bold');
    doc.setFontSize(8);
    doc.text('LVAR', marginX + 10, topY + 15, { align: 'center' });
    textStartX = marginX + 25;
  }

  doc.setTextColor(20, 20, 22);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(14);
  doc.text((kop.companyName || 'PT LVARSCM LOGISTIK NUSANTARA').toUpperCase(), textStartX, topY + 5);

  doc.setFont('helvetica', 'bold');
  doc.setFontSize(9);
  doc.setTextColor(234, 88, 12);
  doc.text(kop.tagline || 'Integrated Supply Chain Management', textStartX, topY + 10);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8);
  doc.setTextColor(92, 95, 102);
  doc.text(kop.address || '-', textStartX, topY + 14.5, {
    maxWidth: pageWidth - marginX - textStartX,
  });

  const contactParts = [
    kop.phone ? `Telp: ${kop.phone}` : '',
    kop.email ? `Email: ${kop.email}` : '',
    kop.website ? `Web: ${kop.website}` : '',
    kop.npwp ? `NPWP: ${kop.npwp}` : '',
  ]
    .filter(Boolean)
    .join('  |  ');
  doc.text(contactParts, textStartX, topY + 21, {
    maxWidth: pageWidth - marginX - textStartX,
  });

  // Double border Kop line (#2B1408 & #FF6B1A)
  const kopLineY = 39;
  doc.setDrawColor(43, 20, 8);
  doc.setLineWidth(1.1);
  doc.line(marginX, kopLineY, pageWidth - marginX, kopLineY);
  doc.setDrawColor(255, 107, 26);
  doc.setLineWidth(0.5);
  doc.line(marginX, kopLineY + 1.4, pageWidth - marginX, kopLineY + 1.4);

  // 2. Document Title & Printer Meta
  doc.setTextColor(20, 20, 22);
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(11);
  doc.text('LAPORAN RESMI MANAJEMEN RANTAI PASOK (LvarScm ERP)', marginX, 47);

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(8.5);
  doc.setTextColor(60, 60, 60);
  doc.text(
    `Tanggal Cetak: ${formatDateTimeID(new Date().toISOString())}   |   Dicetak Oleh: ${currentUser.name} [${getRoleLabel(currentUser.role)}]`,
    marginX,
    52
  );

  // 3. KPI Summary Table
  autoTable(doc, {
    startY: 56,
    margin: { left: marginX, right: marginX },
    head: [['Total Spend Pengadaan', 'PO Aktif', 'OTIF (%)', 'Lead Time', 'Fill Rate', 'Skor SLA']],
    body: [
      [
        formatRupiah(metrics.totalSpend),
        `${metrics.activePOsCount} PO`,
        `${metrics.otifRate}%`,
        `${metrics.avgLeadTime} Hari`,
        `${metrics.fillRate}%`,
        `${metrics.avgSlaScore}/100`,
      ],
    ],
    theme: 'grid',
    headStyles: {
      fillColor: [234, 88, 12],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 8,
      halign: 'center',
    },
    bodyStyles: {
      fontSize: 8.5,
      fontStyle: 'bold',
      textColor: [20, 20, 22],
      halign: 'center',
    },
    styles: {
      lineColor: [43, 20, 8],
      lineWidth: 0.25,
      cellPadding: 2.5,
    },
  });

  const afterKpiY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 7;

  // 4. Purchase Orders Table
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(20, 20, 22);
  doc.text('A. DAFTAR PURCHASE ORDER & STATUS PENGIRIMAN', marginX, afterKpiY);

  autoTable(doc, {
    startY: afterKpiY + 3,
    margin: { left: marginX, right: marginX },
    head: [['No. PO', 'Supplier', 'Kategori', 'Nilai (Rp)', 'ETA', 'Status', 'Approval']],
    body: purchaseOrders.map((po) => [
      po.poNumber,
      po.supplierName,
      po.category,
      formatRupiah(po.totalAmount),
      formatDateID(po.eta),
      po.isDelayed ? `${po.status} (Terlambat)` : po.status,
      po.approvalStatus,
    ]),
    theme: 'grid',
    headStyles: {
      fillColor: [234, 88, 12],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 7.5,
    },
    bodyStyles: {
      fontSize: 7.5,
      textColor: [20, 20, 22],
    },
    columnStyles: {
      0: { cellWidth: 25, fontStyle: 'bold' },
      3: { halign: 'right', cellWidth: 28 },
      4: { cellWidth: 20 },
    },
    styles: {
      lineColor: [43, 20, 8],
      lineWidth: 0.2,
      cellPadding: 2,
    },
  });

  const afterPOY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY + 8;

  // 5. Supplier Performance Table
  const startSupY = afterPOY > pageHeight - 75 ? (doc.addPage(), 18) : afterPOY;
  doc.setFont('helvetica', 'bold');
  doc.setFontSize(10);
  doc.setTextColor(20, 20, 22);
  doc.text('B. PERFORMA & SLA PEMASOK (VENDOR)', marginX, startSupY);

  autoTable(doc, {
    startY: startSupY + 3,
    margin: { left: marginX, right: marginX },
    head: [['Kode', 'Nama Pemasok', 'Kategori', 'Lead Time', 'SLA', 'On-Time', 'Total Spend']],
    body: suppliers.map((s) => [
      s.code,
      s.name,
      s.category,
      `${s.avgLeadTimeDays} hr`,
      `${s.slaScore}/100`,
      `${s.onTimeRate}%`,
      formatRupiah(s.totalSpend),
    ]),
    theme: 'grid',
    headStyles: {
      fillColor: [234, 88, 12],
      textColor: [255, 255, 255],
      fontStyle: 'bold',
      fontSize: 7.5,
    },
    bodyStyles: {
      fontSize: 7.5,
      textColor: [15, 23, 42],
    },
    columnStyles: {
      0: { cellWidth: 22, fontStyle: 'bold' },
      3: { halign: 'center', cellWidth: 18 },
      4: { halign: 'center', cellWidth: 16 },
      5: { halign: 'center', cellWidth: 16 },
      6: { halign: 'right', cellWidth: 28 },
    },
    styles: {
      lineColor: [10, 10, 10],
      lineWidth: 0.2,
      cellPadding: 2,
    },
  });

  // 6. Signature Block (Bottom Right)
  const finalY = (doc as unknown as { lastAutoTable: { finalY: number } }).lastAutoTable.finalY;
  let sigY = finalY + 12;
  if (sigY > pageHeight - 45) {
    doc.addPage();
    sigY = 25;
  }

  const sigX = pageWidth - marginX - 65;
  const formattedPrintDay = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  doc.setFont('helvetica', 'normal');
  doc.setFontSize(9);
  doc.setTextColor(10, 10, 10);
  doc.text(`${kop.city || 'Jakarta'}, ${formattedPrintDay}`, sigX, sigY);
  doc.setFont('helvetica', 'bold');
  doc.text(kop.signerTitle || 'Head of Supply Chain & Logistics', sigX, sigY + 5);

  doc.setDrawColor(10, 10, 10);
  doc.setLineWidth(0.3);
  doc.line(sigX, sigY + 25, sigX + 60, sigY + 25);
  doc.text(kop.signerName || 'Hendra Wijaya', sigX, sigY + 30);

  // Page numbering footer
  const totalPages = doc.getNumberOfPages();
  for (let i = 1; i <= totalPages; i++) {
    doc.setPage(i);
    doc.setFont('helvetica', 'normal');
    doc.setFontSize(7.5);
    doc.setTextColor(100, 116, 139);
    doc.text(
      `LvarScm ERP Offline-Ready PWA — Hal ${i} dari ${totalPages}`,
      marginX,
      pageHeight - 8
    );
  }

  const filename = `lvarscm-laporan-${today}.pdf`;
  doc.save(filename);
  return filename;
}
