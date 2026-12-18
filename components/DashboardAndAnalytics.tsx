'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  CheckCircle2,
  FileSpreadsheet,
  FileText,
  PackageCheck,
  Plus,
  ShieldAlert,
  TrendingUp,
  Truck,
} from 'lucide-react';
import { WindowFrame } from './WindowFrame';
import {
  PixelCardIcon,
  PixelHeroStage,
  PixelSparkleIcon,
  SteppedPixelDivider,
} from './PixelArtAssets';
import {
  AppTab,
  POStatus,
  PurchaseOrder,
  SCMMetrics,
  Supplier,
  UserAccount,
} from '@/lib/types';
import { PIPELINE_STAGES } from '@/lib/seed-data';
import { formatCompactRupiah, formatDateID, formatRupiah } from '@/lib/formatters';

interface DashboardAndAnalyticsProps {
  mode: 'dashboard' | 'analitik';
  metrics: SCMMetrics;
  purchaseOrders: PurchaseOrder[];
  suppliers: Supplier[];
  currentUser: UserAccount;
  onNavigate: (tab: AppTab, stageFilter?: POStatus | 'ALL') => void;
  onApprovePO: (poId: string) => void;
  onExportExcel: () => void;
  onExportPDF: () => void;
}

export function DashboardAndAnalytics({
  mode,
  metrics,
  purchaseOrders,
  suppliers,
  currentUser,
  onNavigate,
  onApprovePO,
  onExportExcel,
  onExportPDF,
}: DashboardAndAnalyticsProps) {
  const [hoveredMonthIdx, setHoveredMonthIdx] = useState<number | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<string>('ALL');
  const [commandInput, setCommandInput] = useState('');

  const topSuppliers = [...suppliers]
    .sort((a, b) => b.slaScore - a.slaScore)
    .slice(0, mode === 'analitik' ? suppliers.length : 5);

  const bottleneckPOs = purchaseOrders.filter(
    (po) =>
      po.isDelayed ||
      po.approvalStatus === 'Menunggu Approval' ||
      (po.status !== 'Diterima di Gudang' && po.status !== 'QC / Inspeksi')
  );

  const delayedOrUrgentPOs = bottleneckPOs
    .sort((a, b) => Number(Boolean(b.isDelayed)) - Number(Boolean(a.isDelayed)))
    .slice(0, 6);

  const filteredCategoryPOs =
    selectedCategory === 'ALL'
      ? purchaseOrders
      : purchaseOrders.filter((p) => p.category === selectedCategory);

  const maxTrendVal = Math.max(
    ...metrics.monthlyTrends.map((m) => Math.max(m.poIssued, m.onTimeReceived)),
    10
  );

  const categoryColors: Record<string, string> = {
    'Bahan Baku': '#FF6B1A',
    Kemasan: '#FFA970',
    'Ongkos Kirim / Freight': '#2B1408',
    Penyimpanan: '#FDBA74',
  };

  const handlePromptSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const q = commandInput.trim().toLowerCase();
    if (!q) {
      onNavigate('po');
      return;
    }
    if (q.includes('pdf')) {
      onExportPDF();
    } else if (q.includes('excel') || q.includes('xlsx')) {
      onExportExcel();
    } else if (q.includes('kop') || q.includes('logo')) {
      onNavigate('kop');
    } else if (q.includes('vendor') || q.includes('pemasok') || q.includes('supplier')) {
      onNavigate('vendor');
    } else if (q.includes('analitik') || q.includes('kpi') || q.includes('otif')) {
      onNavigate('analitik');
    } else if (q.includes('admin') || q.includes('audit') || q.includes('log')) {
      onNavigate('admin');
    } else {
      onNavigate('po');
    }
    setCommandInput('');
  };

  return (
    <div className="w-full">
      {/* 1. Hero Section with Micro-Grid Canvas, Pixel Headline, Mascot Stage, & Orange Prompt Bar */}
      {mode === 'dashboard' && (
        <section className="bg-pixel-grid pt-10 pb-6 px-4 sm:px-6 relative overflow-hidden">
          <div className="max-w-4xl mx-auto text-center space-y-4">
            <h1 className="font-pixel text-[40px] sm:text-[52px] font-bold leading-[1.08] tracking-[-0.02em] text-[#141416] text-balance">
              Piksel ringkas.
              <br />
              Rantai pasok cerdas.
            </h1>
            <p className="max-w-lg mx-auto text-sm text-[#5C5F66] leading-relaxed">
              ERP Supply Chain Management berbasis SQLite dan PWA offline-ready. Masuk sebagai{' '}
              <strong className="text-[#141416]">{currentUser.name}</strong> (
              <span className="text-[#FF6B1A] font-semibold">
                {currentUser.role === 'super_admin' ? 'Super Admin' : 'Admin SCM'}
              </span>
              ) dengan OTIF <span className="font-mono font-semibold">{metrics.otifRate}%</span>.
            </p>

            {/* Centered Pixel-Art Mascot & Flanking Floating Islands */}
            <PixelHeroStage />

            {/* Interactive Prompt / Command Search Bar */}
            <form
              onSubmit={handlePromptSubmit}
              className="max-w-[540px] mx-auto bg-[#FFFFFF] rounded-2xl border-[1.5px] border-[#FF6B1A] shadow-orange-prompt p-2 flex items-center gap-2.5"
            >
              <div className="pl-2 flex items-center justify-center shrink-0">
                <PixelSparkleIcon className="w-5 h-5" />
              </div>
              <input
                type="text"
                value={commandInput}
                onChange={(e) => setCommandInput(e.target.value)}
                placeholder="Cari PO, vendor, atau ketik perintah ('export pdf', 'kop')..."
                className="flex-1 min-w-0 bg-transparent text-sm text-[#141416] placeholder:text-[#5C5F66]/75 focus:outline-none"
              />
              <button
                type="submit"
                aria-label="Jalankan perintah cepat"
                className="w-9 h-9 rounded-lg bg-[#FF6B1A] hover:bg-[#EA580C] text-[#FFFFFF] flex items-center justify-center transition-colors shrink-0 cursor-pointer"
              >
                <ArrowRight className="w-4 h-4" />
              </button>
            </form>

            {/* Clean Inline Quick Actions */}
            <div className="pt-2 flex flex-wrap items-center justify-center gap-3 text-xs font-semibold">
              <button
                type="button"
                onClick={() => onNavigate('po')}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FF6B1A] text-[#FFFFFF] hover:bg-[#EA580C] transition-colors cursor-pointer"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Buat PO Baru</span>
              </button>
              <button
                type="button"
                onClick={onExportExcel}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FFFFFF] border border-[#141416]/12 text-[#141416] hover:border-[#FF6B1A] hover:text-[#FF6B1A] transition-colors cursor-pointer"
              >
                <FileSpreadsheet className="w-3.5 h-3.5 text-[#FF6B1A]" />
                <span>Export Excel</span>
              </button>
              <button
                type="button"
                onClick={onExportPDF}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-lg bg-[#FFFFFF] border border-[#141416]/12 text-[#141416] hover:border-[#FF6B1A] hover:text-[#FF6B1A] transition-colors cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-[#FF6B1A]" />
                <span>Export PDF</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 2. Stepped Pixel Wave Divider + Orange Feature Section ("BUILT FOR REAL WORK") */}
      {mode === 'dashboard' && (
        <>
          <SteppedPixelDivider />
          <section className="bg-[#FF6B1A] pt-4 pb-12 px-4 sm:px-6">
            <div className="max-w-[1200px] mx-auto space-y-6">
              <div className="text-center">
                <span className="text-[11px] sm:text-xs font-bold tracking-[0.08em] uppercase text-[#FFFFFF]">
                  DIBANGUN UNTUK KERJA NYATA · SQLITE + OFFLINE PWA
                </span>
              </div>

              {/* 3-Column Horizontal-Icon Feature Cards (#FFF3EB) */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="bg-[#FFF3EB] rounded-2xl p-5 flex items-start gap-4">
                  <div className="pt-0.5 shrink-0">
                    <PixelCardIcon kind="idea" className="w-10 h-10" />
                  </div>
                  <div className="min-w-0 space-y-1.5">
                    <h3 className="text-base font-bold text-[#141416]">
                      Analitik &amp; OTIF Real-Time
                    </h3>
                    <p className="text-[13px] text-[#5C5F66] leading-relaxed">
                      Pantau {metrics.otifRate}% ketepatan pengiriman, fill rate, dan deteksi
                      bottleneck ekspedisi.
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate('analitik')}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF6B1A] hover:text-[#EA580C] pt-1 cursor-pointer"
                    >
                      <span>Buka analitik</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="bg-[#FFF3EB] rounded-2xl p-5 flex items-start gap-4">
                  <div className="pt-0.5 shrink-0">
                    <PixelCardIcon kind="calendar" className="w-10 h-10" />
                  </div>
                  <div className="min-w-0 space-y-1.5">
                    <h3 className="text-base font-bold text-[#141416]">
                      PO &amp; Goods Receipt
                    </h3>
                    <p className="text-[13px] text-[#5C5F66] leading-relaxed">
                      {metrics.activePOsCount} PO aktif dengan {metrics.pendingApprovalCount}{' '}
                      antrean approval di atas Rp 50 Jt.
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate('po')}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF6B1A] hover:text-[#EA580C] pt-1 cursor-pointer"
                    >
                      <span>Kelola PO</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                <div className="bg-[#FFF3EB] rounded-2xl p-5 flex items-start gap-4">
                  <div className="pt-0.5 shrink-0">
                    <PixelCardIcon kind="layers" className="w-10 h-10" />
                  </div>
                  <div className="min-w-0 space-y-1.5">
                    <h3 className="text-base font-bold text-[#141416]">
                      Kop Surat &amp; Laporan
                    </h3>
                    <p className="text-[13px] text-[#5C5F66] leading-relaxed">
                      Atur logo, alamat, dan tanda tangan resmi untuk export Excel (.xlsx) &amp;
                      PDF.
                    </p>
                    <button
                      type="button"
                      onClick={() => onNavigate('kop')}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#FF6B1A] hover:text-[#EA580C] pt-1 cursor-pointer"
                    >
                      <span>Atur Kop &amp; Logo</span>
                      <ArrowRight className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </>
      )}

      {/* Analytical Mode Header Banner */}
      {mode === 'analitik' && (
        <section className="bg-pixel-grid pt-8 pb-6 px-4 sm:px-6 border-b border-[#141416]/8">
          <div className="max-w-[1320px] mx-auto flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#FF6B1A]">
                Intelijen Pengadaan &amp; Efisiensi Logistik
              </span>
              <h1 className="font-pixel text-3xl sm:text-4xl font-bold text-[#141416] mt-1">
                Analitik Rantai Pasok Mendalam
              </h1>
            </div>
            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onExportExcel}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FFFFFF] border border-[#141416]/12 text-xs font-semibold hover:border-[#FF6B1A] hover:text-[#FF6B1A] cursor-pointer"
              >
                <FileSpreadsheet className="w-4 h-4 text-[#FF6B1A]" />
                <span>Export Excel</span>
              </button>
              <button
                type="button"
                onClick={onExportPDF}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FF6B1A] text-[#FFFFFF] text-xs font-semibold hover:bg-[#EA580C] cursor-pointer"
              >
                <FileText className="w-4 h-4" />
                <span>Export PDF</span>
              </button>
            </div>
          </div>
        </section>
      )}

      {/* 3. Main ERP Data Windows Section */}
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-8 space-y-6">
        {/* Window KPI Overview (6 Metrik Utama) */}
        <WindowFrame
          title="Ringkasan KPI Rantai Pasok"
          subtitle="6 Metrik Utama Operasional"
          variant="white"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
            <div className="p-4 rounded-xl bg-[#FFF3EB] flex flex-col justify-between">
              <span className="text-xs font-semibold text-[#FF6B1A]">
                Total Spend Pengadaan
              </span>
              <div className="mt-2 font-mono text-xl font-bold tabular-nums text-[#141416]">
                {formatCompactRupiah(metrics.totalSpend)}
              </div>
              <span className="mt-1 text-[11px] text-[#5C5F66] font-mono tabular-nums">
                {formatRupiah(metrics.totalSpend)}
              </span>
            </div>

            <div className="p-4 rounded-xl bg-[#FAFAFC] border border-[#141416]/8 flex flex-col justify-between">
              <span className="text-xs font-semibold text-[#5C5F66]">Jumlah PO Aktif</span>
              <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#141416]">
                {metrics.activePOsCount}{' '}
                <span className="text-xs font-normal text-[#5C5F66]">PO</span>
              </div>
              <span className="mt-1 text-[11px] text-[#FF6B1A] font-medium">
                {metrics.pendingApprovalCount} menunggu approval
              </span>
            </div>

            <div className="p-4 rounded-xl bg-[#FFF3EB] flex flex-col justify-between">
              <span className="text-xs font-semibold text-[#FF6B1A]">Tingkat OTIF (%)</span>
              <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#141416]">
                {metrics.otifRate}%
              </div>
              <span className="mt-1 text-[11px] text-[#5C5F66]">
                Target On-Time In-Full ≥ 93%
              </span>
            </div>

            <div className="p-4 rounded-xl bg-[#FAFAFC] border border-[#141416]/8 flex flex-col justify-between">
              <span className="text-xs font-semibold text-[#5C5F66]">Rata-rata Lead Time</span>
              <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#141416]">
                {metrics.avgLeadTime}{' '}
                <span className="text-xs font-normal text-[#5C5F66]">Hari</span>
              </div>
              <span className="mt-1 text-[11px] text-[#5C5F66]">
                Dari PO Terbit ke Gudang
              </span>
            </div>

            <div className="p-4 rounded-xl bg-[#FAFAFC] border border-[#141416]/8 flex flex-col justify-between">
              <span className="text-xs font-semibold text-[#5C5F66]">Fill Rate (%)</span>
              <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#141416]">
                {metrics.fillRate}%
              </div>
              <span className="mt-1 text-[11px] text-[#5C5F66]">
                Pemenuhan Kuantitas Item
              </span>
            </div>

            <div className="p-4 rounded-xl bg-[#FF6B1A] text-[#FFFFFF] flex flex-col justify-between">
              <span className="text-xs font-semibold text-white/90">Skor Rata-rata SLA</span>
              <div className="mt-2 font-mono text-2xl font-bold tabular-nums">
                {metrics.avgSlaScore}
                <span className="text-sm font-normal text-white/80">/100</span>
              </div>
              <span className="mt-1 text-[11px] text-white/90">
                {suppliers.filter((s) => s.status === 'Aktif').length} Pemasok Aktif
              </span>
            </div>
          </div>
        </WindowFrame>

        {/* Row 2: Grafik Tren Pengadaan & Bottleneck Dark Card */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 flex flex-col">
            <WindowFrame
              title="Tren Pengadaan & Pengiriman 6 Bulan"
              subtitle="PO Terbit vs Diterima Tepat Waktu"
              className="h-full"
            >
              <div className="space-y-4">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <div className="flex items-center gap-4 text-xs font-medium text-[#5C5F66]">
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-[2px] inline-block bg-[#FF6B1A]" />
                      <span className="font-semibold text-[#141416]">PO Terbit</span>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <span className="w-3 h-3 rounded-[2px] inline-block bg-[#FFA970]" />
                      <span className="font-semibold text-[#141416]">Diterima Tepat Waktu</span>
                    </div>
                  </div>

                  {hoveredMonthIdx !== null && (
                    <div className="px-3 py-1 rounded-lg bg-[#FFF3EB] border border-[#FF6B1A]/30 font-mono text-xs font-semibold tabular-nums text-[#141416]">
                      {metrics.monthlyTrends[hoveredMonthIdx].month}:{' '}
                      {metrics.monthlyTrends[hoveredMonthIdx].poIssued} PO ·{' '}
                      {metrics.monthlyTrends[hoveredMonthIdx].onTimeReceived} Tepat Waktu · Rp{' '}
                      {metrics.monthlyTrends[hoveredMonthIdx].spendMillion} Jt
                    </div>
                  )}
                </div>

                <div className="w-full rounded-xl bg-[#FAFAFC] border border-[#141416]/8 p-3">
                  <svg
                    viewBox="0 0 600 240"
                    className="w-full h-56 overflow-visible"
                    role="img"
                    aria-label="Grafik Tren Pengadaan dan Pengiriman Bulanan"
                  >
                    {[0, 0.25, 0.5, 0.75, 1].map((ratio, idx) => {
                      const y = 195 - ratio * 155;
                      const labelVal = Math.round(maxTrendVal * ratio);
                      return (
                        <g key={idx}>
                          <line
                            x1={42}
                            y1={y}
                            x2={580}
                            y2={y}
                            stroke="#E2E8F0"
                            strokeDasharray="4 4"
                            strokeWidth={1}
                          />
                          <text
                            x={34}
                            y={y + 4}
                            textAnchor="end"
                            className="fill-[#5C5F66] text-[10px] font-mono"
                          >
                            {labelVal}
                          </text>
                        </g>
                      );
                    })}

                    {metrics.monthlyTrends.map((item, idx) => {
                      const groupX = 62 + idx * 86;
                      const hIssued = (item.poIssued / maxTrendVal) * 155;
                      const hReceived = (item.onTimeReceived / maxTrendVal) * 155;
                      const isHovered = hoveredMonthIdx === idx;
                      return (
                        <g
                          key={item.month}
                          onMouseEnter={() => setHoveredMonthIdx(idx)}
                          onMouseLeave={() => setHoveredMonthIdx(null)}
                          className="cursor-pointer"
                        >
                          <rect
                            x={groupX - 6}
                            y={28}
                            width={64}
                            height={170}
                            rx={6}
                            fill={isHovered ? '#FF6B1A' : 'transparent'}
                            fillOpacity={isHovered ? 0.08 : 0}
                          />
                          <rect
                            x={groupX}
                            y={195 - hIssued}
                            width={24}
                            height={hIssued}
                            rx={4}
                            fill="#FF6B1A"
                          />
                          <rect
                            x={groupX + 27}
                            y={195 - hReceived}
                            width={24}
                            height={hReceived}
                            rx={4}
                            fill="#FFA970"
                          />
                          <text
                            x={groupX + 12}
                            y={195 - hIssued - 6}
                            textAnchor="middle"
                            className="fill-[#141416] text-[10px] font-mono font-bold"
                          >
                            {item.poIssued}
                          </text>
                          <text
                            x={groupX + 39}
                            y={195 - hReceived - 6}
                            textAnchor="middle"
                            className="fill-[#5C5F66] text-[10px] font-mono font-bold"
                          >
                            {item.onTimeReceived}
                          </text>
                          <text
                            x={groupX + 25}
                            y={218}
                            textAnchor="middle"
                            className="fill-[#141416] text-[11px] font-sans font-bold uppercase"
                          >
                            {item.month}
                          </text>
                        </g>
                      );
                    })}

                    <line x1={42} y1={195} x2={580} y2={195} stroke="#2B1408" strokeWidth={1.5} />
                  </svg>
                </div>
              </div>
            </WindowFrame>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <WindowFrame
              title="Bottleneck & Prioritas Pengiriman"
              subtitle={`${delayedOrUrgentPOs.length} Perhatian`}
              variant="dark"
              className="h-full"
            >
              <div className="space-y-3">
                {delayedOrUrgentPOs.length === 0 ? (
                  <div className="p-4 rounded-xl bg-white/5 border border-white/10 text-sm text-[#FFA970] flex items-center gap-2">
                    <CheckCircle2 className="w-5 h-5 shrink-0" />
                    <span>Seluruh pengiriman dan approval berjalan normal tanpa hambatan.</span>
                  </div>
                ) : (
                  delayedOrUrgentPOs.map((po) => (
                    <div
                      key={po.id}
                      className={`p-3.5 rounded-xl border ${
                        po.isDelayed
                          ? 'border-[#FF6B1A] bg-[#FF6B1A]/10'
                          : 'border-white/10 bg-white/5'
                      } space-y-1.5`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2 min-w-0">
                          {po.isDelayed ? (
                            <AlertTriangle className="w-4 h-4 text-[#FF6B1A] shrink-0" />
                          ) : (
                            <ShieldAlert className="w-4 h-4 text-[#FFA970] shrink-0" />
                          )}
                          <span className="font-mono text-xs font-bold text-[#FFFFFF] truncate">
                            {po.poNumber} · {po.supplierName}
                          </span>
                        </div>
                        <span className="font-mono text-[11px] font-semibold text-[#FFA970] whitespace-nowrap shrink-0">
                          ETA {formatDateID(po.eta)}
                        </span>
                      </div>

                      <p className="text-xs text-slate-300">
                        {po.isDelayed
                          ? po.delayReason || 'Kendala keterlambatan ekspedisi / bea cukai.'
                          : po.approvalStatus === 'Menunggu Approval'
                            ? `Menunggu persetujuan Super Admin (${formatRupiah(po.totalAmount)})`
                            : `Status saat ini: ${po.status} (${po.courier})`}
                      </p>

                      <div className="flex items-center justify-between gap-2 pt-1">
                        <span className="font-mono text-[11px] text-[#FFA970]">
                          {po.status} · {po.trackingCode}
                        </span>
                        {po.approvalStatus === 'Menunggu Approval' &&
                        currentUser.role === 'super_admin' ? (
                          <button
                            type="button"
                            onClick={() => onApprovePO(po.id)}
                            className="px-3 py-1 rounded-lg bg-[#FF6B1A] text-[#FFFFFF] text-[11px] font-semibold hover:bg-[#EA580C] transition-colors cursor-pointer"
                          >
                            Approve Sekarang
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => onNavigate('po', po.status)}
                            className="px-2.5 py-1 rounded-lg bg-white/10 text-[#FFFFFF] text-[11px] font-medium hover:bg-[#FF6B1A] transition-colors cursor-pointer"
                          >
                            Detail PO →
                          </button>
                        )}
                      </div>
                    </div>
                  ))
                )}
              </div>
            </WindowFrame>
          </div>
        </div>

        {/* Row 3: Leaderboard Pemasok & Distribusi Kategori Spend */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          <div className="lg:col-span-7 flex flex-col">
            <WindowFrame
              title="Leaderboard Performa Pemasok"
              subtitle="Peringkat Skor SLA & Ketepatan Waktu"
              className="h-full"
              headerRight={
                <button
                  type="button"
                  onClick={() => onNavigate('vendor')}
                  className="text-xs font-semibold text-[#FF6B1A] hover:text-[#EA580C] cursor-pointer"
                >
                  Kelola Pemasok →
                </button>
              }
            >
              <div className="space-y-3">
                {topSuppliers.map((sup, index) => (
                  <div
                    key={sup.id}
                    className="p-3.5 rounded-xl bg-[#FAFAFC] border border-[#141416]/8 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                  >
                    <div className="flex items-start gap-3 min-w-0">
                      <div
                        className={`w-8 h-8 rounded-lg font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                          index === 0
                            ? 'bg-[#FF6B1A] text-[#FFFFFF]'
                            : index === 1
                              ? 'bg-[#FFA970] text-[#141416]'
                              : 'bg-[#FFF3EB] text-[#FF6B1A]'
                        }`}
                      >
                        #{index + 1}
                      </div>
                      <div className="min-w-0">
                        <div className="font-semibold text-sm text-[#141416] truncate">
                          {sup.name}
                        </div>
                        <div className="text-xs text-[#5C5F66]">
                          {sup.category} · {sup.city} · Lead Time {sup.avgLeadTimeDays} hr
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4 shrink-0">
                      <div className="w-32">
                        <div className="flex items-center justify-between text-[11px] font-mono font-bold mb-1">
                          <span>SLA {sup.slaScore}/100</span>
                          <span className="text-[#FF6B1A]">{sup.onTimeRate}%</span>
                        </div>
                        <div className="w-full h-2 rounded-full bg-[#FFF3EB] overflow-hidden">
                          <div
                            className="h-full rounded-full bg-[#FF6B1A]"
                            style={{ width: `${Math.min(100, sup.slaScore)}%` }}
                          />
                        </div>
                      </div>
                      <div className="text-right min-w-[96px]">
                        <div className="font-mono text-xs font-bold tabular-nums text-[#141416]">
                          {formatCompactRupiah(sup.totalSpend)}
                        </div>
                        <div className="text-[11px] text-[#5C5F66]">{sup.status}</div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </WindowFrame>
          </div>

          <div className="lg:col-span-5 flex flex-col">
            <WindowFrame
              title="Distribusi Biaya Logistik & Spend"
              subtitle="Breakdown per Kategori Pengadaan"
              className="h-full"
            >
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <div className="flex items-center justify-between text-xs font-semibold">
                    <span>Proporsional Spend</span>
                    <span className="font-mono tabular-nums">
                      {formatCompactRupiah(metrics.totalSpend)}
                    </span>
                  </div>
                  <div className="w-full h-5 rounded-full overflow-hidden flex bg-[#FFF3EB]">
                    {metrics.categoryBreakdown.map((cat) => (
                      <div
                        key={cat.category}
                        title={`${cat.category}: ${cat.percentage}%`}
                        style={{
                          width: `${Math.max(cat.percentage, 3)}%`,
                          backgroundColor: categoryColors[cat.category] || '#FF6B1A',
                        }}
                        className="h-full transition-all"
                      />
                    ))}
                  </div>
                </div>

                <div className="space-y-2.5">
                  {metrics.categoryBreakdown.map((cat) => {
                    const isSelected = selectedCategory === cat.category;
                    return (
                      <button
                        key={cat.category}
                        type="button"
                        onClick={() =>
                          setSelectedCategory(isSelected ? 'ALL' : cat.category)
                        }
                        className={`w-full text-left p-3.5 rounded-xl border transition-colors cursor-pointer ${
                          isSelected
                            ? 'bg-[#FFF3EB] border-[#FF6B1A]'
                            : 'bg-[#FAFAFC] border-[#141416]/8 hover:border-[#FF6B1A]/50'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2">
                            <span
                              className="w-3 h-3 rounded-[3px] shrink-0"
                              style={{ backgroundColor: categoryColors[cat.category] }}
                            />
                            <span className="font-semibold text-sm text-[#141416]">
                              {cat.category}
                            </span>
                          </div>
                          <span className="font-mono text-xs font-bold tabular-nums text-[#FF6B1A]">
                            {cat.percentage}%
                          </span>
                        </div>
                        <div className="mt-1 flex items-center justify-between text-xs font-mono text-[#5C5F66]">
                          <span className="tabular-nums">{formatRupiah(cat.amount)}</span>
                          <span>
                            {purchaseOrders.filter((p) => p.category === cat.category).length} PO
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>

                {mode === 'analitik' && (
                  <div className="p-3 rounded-xl bg-[#FFF3EB] text-xs font-medium text-[#141416]">
                    Filter kategori:{' '}
                    <strong>
                      {selectedCategory === 'ALL' ? 'Semua Kategori' : selectedCategory}
                    </strong>{' '}
                    ({filteredCategoryPOs.length} transaksi PO)
                  </div>
                )}
              </div>
            </WindowFrame>
          </div>
        </div>

        {/* Row 4: Pipeline Tracking SCM */}
        <WindowFrame
          title="Tracking Rute & Status Pipeline SCM"
          subtitle="Alur Pengadaan End-to-End"
          variant="white"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3.5">
            {PIPELINE_STAGES.map((stage, idx) => {
              const count = metrics.pipelineCounts[stage] || 0;
              const stageValue = purchaseOrders
                .filter((po) => po.approvalStatus !== 'Ditolak' && po.status === stage)
                .reduce((sum, po) => sum + po.totalAmount, 0);

              const stageIcon =
                idx === 0 ? (
                  <FileText className="w-4 h-4 text-[#FF6B1A]" />
                ) : idx === 1 ? (
                  <TrendingUp className="w-4 h-4 text-[#FF6B1A]" />
                ) : idx === 2 ? (
                  <Truck className="w-4 h-4 text-[#FF6B1A]" />
                ) : idx === 3 ? (
                  <ShieldAlert className="w-4 h-4 text-[#FF6B1A]" />
                ) : (
                  <PackageCheck className="w-4 h-4 text-[#FF6B1A]" />
                );

              return (
                <button
                  key={stage}
                  type="button"
                  onClick={() => onNavigate('po', stage)}
                  className="group text-left p-4 rounded-xl bg-[#FFF3EB] hover:bg-[#FF6B1A] hover:text-[#FFFFFF] transition-colors flex flex-col justify-between gap-3 cursor-pointer"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-bold text-[#FF6B1A] group-hover:text-[#FFFFFF]">
                      TAHAP 0{idx + 1}
                    </span>
                    <span className="p-1.5 rounded-lg bg-[#FFFFFF]">{stageIcon}</span>
                  </div>

                  <div>
                    <div className="font-semibold text-sm">{stage}</div>
                    <div className="mt-1 font-mono text-2xl font-bold tabular-nums">
                      {count} <span className="text-xs font-normal">PO</span>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-[#141416]/10 group-hover:border-white/25 flex items-center justify-between font-mono text-[11px]">
                    <span className="tabular-nums font-bold">
                      {formatCompactRupiah(stageValue)}
                    </span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </div>
                </button>
              );
            })}
          </div>
        </WindowFrame>
      </div>
    </div>
  );
}
