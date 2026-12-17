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
    'Bahan Baku': '#0B4F6C',
    Kemasan: '#FACC15',
    'Ongkos Kirim / Freight': '#22D3EE',
    Penyimpanan: '#0A0A0A',
  };

  return (
    <div className="space-y-6">
      {/* Executive Header Window (Hero Strip) */}
      <div className="bg-[#FFFFFF] border-brutal shadow-brutal rounded-[2px] p-5 sm:p-6 flex flex-col lg:flex-row lg:items-center lg:justify-between gap-5">
        <div className="space-y-1.5 max-w-2xl">
          <div className="font-mono text-xs font-bold uppercase tracking-wider text-[#0B4F6C]">
            {mode === 'dashboard'
              ? 'Pusat Kendali Operasional Rantai Pasok · Offline-Ready ERP'
              : 'Intelijen Pengadaan, OTIF & Efisiensi Logistik'}
          </div>
          <h1 className="font-display text-2xl sm:text-3xl tracking-tight text-[#0A0A0A] text-balance">
            {mode === 'dashboard'
              ? 'KENDALI RANTAI PASOK TERINTEGRASI'
              : 'ANALITIK MENDALAM SUPPLY CHAIN'}
          </h1>
          <p className="text-sm text-slate-700 leading-relaxed">
            Masuk sebagai <strong className="text-[#0A0A0A]">{currentUser.name}</strong> (
            <span className="font-mono font-bold text-[#0B4F6C]">
              {currentUser.role === 'super_admin' ? 'SUPER ADMIN' : 'ADMIN SCM'}
            </span>
            ) · {currentUser.department}.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('po')}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FACC15] border-2 border-[#0A0A0A] shadow-brutal-sm font-mono text-xs font-bold uppercase text-[#0A0A0A] hover:bg-[#22D3EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Plus className="w-4 h-4" />
            <span>Buat PO Baru</span>
          </button>
          <button
            type="button"
            onClick={onExportExcel}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#FFFFFF] border-2 border-[#0A0A0A] shadow-brutal-sm font-mono text-xs font-bold uppercase text-[#0A0A0A] hover:bg-[#22D3EE] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileSpreadsheet className="w-4 h-4" />
            <span>Export Excel</span>
          </button>
          <button
            type="button"
            onClick={onExportPDF}
            className="inline-flex items-center gap-2 px-4 py-2.5 bg-[#0A0A0A] border-2 border-[#0A0A0A] shadow-brutal-sm font-mono text-xs font-bold uppercase text-[#FFFFFF] hover:bg-[#0B4F6C] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <FileText className="w-4 h-4" />
            <span>Export PDF</span>
          </button>
        </div>
      </div>

      {/* 1. Window KPI Overview (6 Metrik Utama) */}
      <WindowFrame
        title="KPI_OVERVIEW.SYS"
        subtitle="6 Metrik Utama Rantai Pasok"
        variant="white"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4">
          <div className="p-3.5 border-2 border-[#0A0A0A] bg-[#FACC15]/25 flex flex-col justify-between">
            <span className="font-mono text-[11px] font-bold uppercase text-[#0A0A0A]">
              Total Spend Pengadaan
            </span>
            <div className="mt-2 font-mono text-xl font-bold tabular-nums text-[#0A0A0A]">
              {formatCompactRupiah(metrics.totalSpend)}
            </div>
            <span className="mt-1 text-xs text-slate-700 font-mono tabular-nums">
              {formatRupiah(metrics.totalSpend)}
            </span>
          </div>

          <div className="p-3.5 border-2 border-[#0A0A0A] bg-[#FFFFFF] flex flex-col justify-between">
            <span className="font-mono text-[11px] font-bold uppercase text-[#0B4F6C]">
              Jumlah PO Aktif
            </span>
            <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#0A0A0A]">
              {metrics.activePOsCount} <span className="text-sm font-normal">PO</span>
            </div>
            <span className="mt-1 text-xs text-slate-600 font-mono">
              {metrics.pendingApprovalCount} menunggu approval
            </span>
          </div>

          <div className="p-3.5 border-2 border-[#0A0A0A] bg-[#22D3EE]/25 flex flex-col justify-between">
            <span className="font-mono text-[11px] font-bold uppercase text-[#0A0A0A]">
              Tingkat OTIF (%)
            </span>
            <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#0A0A0A]">
              {metrics.otifRate}%
            </div>
            <span className="mt-1 text-xs text-slate-700 font-mono">
              On-Time In-Full Target ≥ 93%
            </span>
          </div>

          <div className="p-3.5 border-2 border-[#0A0A0A] bg-[#FFFFFF] flex flex-col justify-between">
            <span className="font-mono text-[11px] font-bold uppercase text-[#0B4F6C]">
              Rata-rata Lead Time
            </span>
            <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#0A0A0A]">
              {metrics.avgLeadTime} <span className="text-sm font-normal">Hari</span>
            </div>
            <span className="mt-1 text-xs text-slate-600 font-mono">
              Dari PO Terbit ke Gudang
            </span>
          </div>

          <div className="p-3.5 border-2 border-[#0A0A0A] bg-[#FFFFFF] flex flex-col justify-between">
            <span className="font-mono text-[11px] font-bold uppercase text-[#0B4F6C]">
              Fill Rate (%)
            </span>
            <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#0A0A0A]">
              {metrics.fillRate}%
            </div>
            <span className="mt-1 text-xs text-slate-600 font-mono">
              Pemenuhan Kuantitas Item
            </span>
          </div>

          <div className="p-3.5 border-2 border-[#0A0A0A] bg-[#0B4F6C] text-[#FFFFFF] flex flex-col justify-between">
            <span className="font-mono text-[11px] font-bold uppercase text-[#FACC15]">
              Skor Rata-rata SLA
            </span>
            <div className="mt-2 font-mono text-2xl font-bold tabular-nums text-[#FFFFFF]">
              {metrics.avgSlaScore}
              <span className="text-sm font-normal text-[#22D3EE]">/100</span>
            </div>
            <span className="mt-1 text-xs text-slate-200 font-mono">
              {suppliers.filter((s) => s.status === 'Aktif').length} Pemasok Aktif
            </span>
          </div>
        </div>
      </WindowFrame>

      {/* Row 2: Grafik Tren Pengadaan & Bottleneck Dark Window */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* 2. Grafik Tren Pengadaan & Pengiriman (SVG Responsif) */}
        <div className="lg:col-span-7 flex flex-col">
          <WindowFrame
            title="TREN_PENGADAAN_6BLN.SVG"
            subtitle="Volume PO Terbit vs Diterima Tepat Waktu"
            className="h-full"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-4 text-xs font-mono">
                  <div className="flex items-center gap-1.5">
                    <span className="w-3.5 h-3.5 inline-block bg-[#0B4F6C] border border-[#0A0A0A]" />
                    <span className="font-bold">PO Terbit</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3.5 h-3.5 inline-block bg-[#22D3EE] border border-[#0A0A0A]" />
                    <span className="font-bold">Diterima Tepat Waktu</span>
                  </div>
                  <div className="flex items-center gap-1.5">
                    <span className="w-3.5 h-1 inline-block bg-[#FACC15] border border-[#0A0A0A]" />
                    <span className="font-bold">Spend (Jt Rp)</span>
                  </div>
                </div>

                {hoveredMonthIdx !== null && (
                  <div className="px-2.5 py-1 bg-[#FACC15] border-2 border-[#0A0A0A] font-mono text-xs font-bold tabular-nums">
                    {metrics.monthlyTrends[hoveredMonthIdx].month}:{' '}
                    {metrics.monthlyTrends[hoveredMonthIdx].poIssued} PO ·{' '}
                    {metrics.monthlyTrends[hoveredMonthIdx].onTimeReceived} Tepat Waktu · Rp{' '}
                    {metrics.monthlyTrends[hoveredMonthIdx].spendMillion} Jt
                  </div>
                )}
              </div>

              <div className="w-full border-2 border-[#0A0A0A] bg-[#FFFFFF] p-3">
                <svg
                  viewBox="0 0 600 240"
                  className="w-full h-56 overflow-visible"
                  role="img"
                  aria-label="Grafik Tren Pengadaan dan Pengiriman Bulanan"
                >
                  {/* Grid Lines */}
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
                          stroke="#CBD5E1"
                          strokeDasharray="4 4"
                          strokeWidth={1}
                        />
                        <text
                          x={34}
                          y={y + 4}
                          textAnchor="end"
                          className="fill-slate-600 text-[10px] font-mono"
                        >
                          {labelVal}
                        </text>
                      </g>
                    );
                  })}

                  {/* Bars */}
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
                          fill={isHovered ? '#FACC15' : 'transparent'}
                          fillOpacity={isHovered ? 0.16 : 0}
                        />
                        {/* PO Issued Bar */}
                        <rect
                          x={groupX}
                          y={195 - hIssued}
                          width={24}
                          height={hIssued}
                          fill="#0B4F6C"
                          stroke="#0A0A0A"
                          strokeWidth={2}
                        />
                        {/* On-Time Received Bar */}
                        <rect
                          x={groupX + 27}
                          y={195 - hReceived}
                          width={24}
                          height={hReceived}
                          fill="#22D3EE"
                          stroke="#0A0A0A"
                          strokeWidth={2}
                        />
                        <text
                          x={groupX + 12}
                          y={195 - hIssued - 6}
                          textAnchor="middle"
                          className="fill-[#0A0A0A] text-[10px] font-mono font-bold"
                        >
                          {item.poIssued}
                        </text>
                        <text
                          x={groupX + 39}
                          y={195 - hReceived - 6}
                          textAnchor="middle"
                          className="fill-[#0A0A0A] text-[10px] font-mono font-bold"
                        >
                          {item.onTimeReceived}
                        </text>
                        <text
                          x={groupX + 25}
                          y={218}
                          textAnchor="middle"
                          className="fill-[#0A0A0A] text-[11px] font-mono font-bold uppercase"
                        >
                          {item.month}
                        </text>
                      </g>
                    );
                  })}

                  {/* Baseline */}
                  <line x1={42} y1={195} x2={580} y2={195} stroke="#0A0A0A" strokeWidth={2.5} />
                </svg>
              </div>
            </div>
          </WindowFrame>
        </div>

        {/* 4. Status Pengiriman & Bottleneck Alert (Dark Window #0A0A0A) */}
        <div className="lg:col-span-5 flex flex-col">
          <WindowFrame
            title="BOTTLENECK_ALERT.LOG"
            subtitle={`${delayedOrUrgentPOs.length} Perhatian`}
            variant="dark"
            className="h-full"
          >
            <div className="space-y-3">
              {delayedOrUrgentPOs.length === 0 ? (
                <div className="p-4 border-2 border-[#22D3EE] text-sm text-[#22D3EE] flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 shrink-0" />
                  <span>Seluruh pengiriman dan approval berjalan normal tanpa hambatan.</span>
                </div>
              ) : (
                delayedOrUrgentPOs.map((po) => (
                  <div
                    key={po.id}
                    className={`p-3 border-2 ${
                      po.isDelayed
                        ? 'border-[#FACC15] bg-[#161616]'
                        : 'border-[#22D3EE]/60 bg-[#141414]'
                    } space-y-1.5`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        {po.isDelayed ? (
                          <AlertTriangle className="w-4 h-4 text-[#FACC15] shrink-0" />
                        ) : (
                          <ShieldAlert className="w-4 h-4 text-[#22D3EE] shrink-0" />
                        )}
                        <span className="font-mono text-xs font-bold text-[#FFFFFF] truncate">
                          {po.poNumber} · {po.supplierName}
                        </span>
                      </div>
                      <span className="font-mono text-[11px] font-bold text-[#FACC15] whitespace-nowrap shrink-0">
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
                      <span className="font-mono text-[11px] text-[#22D3EE]">
                        {po.status} · {po.trackingCode}
                      </span>
                      {po.approvalStatus === 'Menunggu Approval' &&
                      currentUser.role === 'super_admin' ? (
                        <button
                          type="button"
                          onClick={() => onApprovePO(po.id)}
                          className="px-2.5 py-1 bg-[#FACC15] text-[#0A0A0A] font-mono text-[11px] font-bold uppercase hover:bg-[#22D3EE] transition-colors cursor-pointer"
                        >
                          Approve Sekarang
                        </button>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onNavigate('po', po.status)}
                          className="px-2.5 py-1 border border-[#FFFFFF]/40 text-[#FFFFFF] font-mono text-[11px] hover:border-[#FACC15] hover:text-[#FACC15] transition-colors cursor-pointer"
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

      {/* Row 3: Leaderboard Pemasok & Analisis Kategori Spend */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* 3. Leaderboard Pemasok (Top Suppliers Window) */}
        <div className="lg:col-span-7 flex flex-col">
          <WindowFrame
            title="TOP_SUPPLIERS_SLA.DAT"
            subtitle="Peringkat Performa Pemasok"
            className="h-full"
            headerRight={
              <button
                type="button"
                onClick={() => onNavigate('vendor')}
                className="font-mono text-[11px] font-bold uppercase underline hover:text-[#0B4F6C] cursor-pointer"
              >
                Kelola Pemasok
              </button>
            }
          >
            <div className="space-y-3">
              {topSuppliers.map((sup, index) => (
                <div
                  key={sup.id}
                  className="p-3 border-2 border-[#0A0A0A] bg-[#FFFFFF] flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div className="flex items-start gap-3 min-w-0">
                    <div
                      className={`w-8 h-8 border-2 border-[#0A0A0A] font-mono text-xs font-bold flex items-center justify-center shrink-0 ${
                        index === 0
                          ? 'bg-[#FACC15]'
                          : index === 1
                            ? 'bg-[#22D3EE]'
                            : 'bg-slate-100'
                      }`}
                    >
                      #{index + 1}
                    </div>
                    <div className="min-w-0">
                      <div className="font-semibold text-sm text-[#0A0A0A] truncate">
                        {sup.name}
                      </div>
                      <div className="text-xs text-slate-600 font-mono">
                        {sup.category} · {sup.city} · Lead Time {sup.avgLeadTimeDays} hr
                      </div>
                    </div>
                  </div>

                  <div className="flex items-center gap-4 shrink-0">
                    <div className="w-32">
                      <div className="flex items-center justify-between text-[11px] font-mono font-bold mb-1">
                        <span>SLA {sup.slaScore}/100</span>
                        <span className="text-[#0B4F6C]">{sup.onTimeRate}%</span>
                      </div>
                      <div className="w-full h-2.5 border border-[#0A0A0A] bg-slate-100">
                        <div
                          className="h-full bg-[#0B4F6C]"
                          style={{ width: `${Math.min(100, sup.slaScore)}%` }}
                        />
                      </div>
                    </div>
                    <div className="text-right min-w-[96px]">
                      <div className="font-mono text-xs font-bold tabular-nums text-[#0A0A0A]">
                        {formatCompactRupiah(sup.totalSpend)}
                      </div>
                      <div className="font-mono text-[11px] text-slate-500">{sup.status}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </WindowFrame>
        </div>

        {/* 5. Analisis Kategori Spend & Distribusi Biaya Logistik */}
        <div className="lg:col-span-5 flex flex-col">
          <WindowFrame
            title="SPEND_DISTRIBUTION.XLS"
            subtitle="Breakdown Biaya Logistik & Pengadaan"
            className="h-full"
          >
            <div className="space-y-4">
              {/* Segmented Stacked Bar */}
              <div className="space-y-1.5">
                <div className="flex items-center justify-between font-mono text-xs font-bold">
                  <span>PROPORSIONAL SPEND</span>
                  <span className="tabular-nums">{formatCompactRupiah(metrics.totalSpend)}</span>
                </div>
                <div className="w-full h-6 border-2 border-[#0A0A0A] flex overflow-hidden bg-slate-100">
                  {metrics.categoryBreakdown.map((cat) => (
                    <div
                      key={cat.category}
                      title={`${cat.category}: ${cat.percentage}%`}
                      style={{
                        width: `${Math.max(cat.percentage, 2)}%`,
                        backgroundColor: categoryColors[cat.category] || '#0B4F6C',
                      }}
                      className="h-full border-r border-[#0A0A0A] last:border-r-0 transition-all"
                    />
                  ))}
                </div>
              </div>

              {/* Category Breakdown List */}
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
                      className={`w-full text-left p-3 border-2 border-[#0A0A0A] transition-colors cursor-pointer ${
                        isSelected ? 'bg-[#FACC15]/35' : 'bg-[#FFFFFF] hover:bg-slate-50'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span
                            className="w-3.5 h-3.5 border border-[#0A0A0A] shrink-0"
                            style={{ backgroundColor: categoryColors[cat.category] }}
                          />
                          <span className="font-semibold text-sm">{cat.category}</span>
                        </div>
                        <span className="font-mono text-xs font-bold tabular-nums">
                          {cat.percentage}%
                        </span>
                      </div>
                      <div className="mt-1 flex items-center justify-between text-xs font-mono text-slate-600">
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
                <div className="p-3 bg-[#0B4F6C]/10 border-2 border-[#0A0A0A] text-xs font-mono">
                  Filter aktif:{' '}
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

      {/* 6. Tracking Rute & Status Pipeline SCM */}
      <WindowFrame
        title="PIPELINE_TRACKING.SCM"
        subtitle="Alur Status Pengadaan End-to-End"
        variant="white"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {PIPELINE_STAGES.map((stage, idx) => {
            const count = metrics.pipelineCounts[stage] || 0;
            const stageValue = purchaseOrders
              .filter((po) => po.approvalStatus !== 'Ditolak' && po.status === stage)
              .reduce((sum, po) => sum + po.totalAmount, 0);

            const stageIcon =
              idx === 0 ? (
                <FileText className="w-4 h-4" />
              ) : idx === 1 ? (
                <TrendingUp className="w-4 h-4" />
              ) : idx === 2 ? (
                <Truck className="w-4 h-4" />
              ) : idx === 3 ? (
                <ShieldAlert className="w-4 h-4" />
              ) : (
                <PackageCheck className="w-4 h-4" />
              );

            return (
              <button
                key={stage}
                type="button"
                onClick={() => onNavigate('po', stage)}
                className="group text-left p-4 border-2 border-[#0A0A0A] bg-[#FFFFFF] hover:bg-[#FACC15] transition-colors flex flex-col justify-between gap-3 cursor-pointer"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="font-mono text-[11px] font-bold px-1.5 py-0.5 border border-[#0A0A0A] bg-[#22D3EE] text-[#0A0A0A]">
                    TAHAP 0{idx + 1}
                  </span>
                  {stageIcon}
                </div>

                <div>
                  <div className="font-semibold text-sm text-[#0A0A0A]">{stage}</div>
                  <div className="mt-1 font-mono text-2xl font-bold tabular-nums text-[#0B4F6C] group-hover:text-[#0A0A0A]">
                    {count} <span className="text-xs font-normal">PO</span>
                  </div>
                </div>

                <div className="pt-2 border-t border-[#0A0A0A]/20 flex items-center justify-between font-mono text-[11px]">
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
  );
}
