'use client';

import React, { useState } from 'react';
import {
  AlertTriangle,
  Check,
  PackageCheck,
  Plus,
  Search,
  Trash2,
  X,
} from 'lucide-react';
import { WindowFrame } from './WindowFrame';
import {
  POItem,
  POStatus,
  PurchaseOrder,
  SpendCategory,
  Supplier,
  UserAccount,
} from '@/lib/types';
import {
  PIPELINE_STAGES,
  PO_APPROVAL_THRESHOLD,
  SPEND_CATEGORIES,
} from '@/lib/seed-data';
import { formatDateID, formatRupiah, getTodayISODate } from '@/lib/formatters';

interface PurchaseOrderModuleProps {
  purchaseOrders: PurchaseOrder[];
  suppliers: Supplier[];
  currentUser: UserAccount;
  initialStageFilter?: POStatus | 'ALL';
  onCreatePO: (po: Omit<PurchaseOrder, 'id' | 'poNumber' | 'createdAt'>) => void;
  onUpdatePOStatus: (poId: string, status: POStatus) => void;
  onRecordGoodsReceipt: (poId: string, receivedMap: Record<string, number>) => void;
  onApprovePO: (poId: string) => void;
  onRejectPO: (poId: string) => void;
  onToggleDelay: (poId: string, isDelayed: boolean, reason: string) => void;
  onDeletePO: (poId: string) => void;
}

export function PurchaseOrderModule({
  purchaseOrders,
  suppliers,
  currentUser,
  initialStageFilter = 'ALL',
  onCreatePO,
  onUpdatePOStatus,
  onRecordGoodsReceipt,
  onApprovePO,
  onRejectPO,
  onToggleDelay,
  onDeletePO,
}: PurchaseOrderModuleProps) {
  const [search, setSearch] = useState('');
  const [stageFilter, setStageFilter] = useState<POStatus | 'ALL'>(initialStageFilter);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [receiptPO, setReceiptPO] = useState<PurchaseOrder | null>(null);
  const [receiptQuantities, setReceiptQuantities] = useState<Record<string, number>>({});
  const [delayModalPO, setDelayModalPO] = useState<PurchaseOrder | null>(null);
  const [delayReasonInput, setDelayReasonInput] = useState('');

  const activeSuppliers = suppliers.filter((s) => s.status !== 'Nonaktif');
  const [supplierId, setSupplierId] = useState(activeSuppliers[0]?.id || '');
  const [category, setCategory] = useState<SpendCategory>(
    activeSuppliers[0]?.category || 'Bahan Baku'
  );
  const [eta, setEta] = useState(getTodayISODate());
  const [courier, setCourier] = useState('PT Nusantara Logistik Express');
  const [trackingCode, setTrackingCode] = useState('');
  const [notes, setNotes] = useState('');
  const [items, setItems] = useState<POItem[]>([
    {
      id: 'new-item-1',
      sku: 'RM-001',
      name: '',
      qty: 10,
      unit: 'Unit',
      unitPrice: 1500000,
      receivedQty: 0,
    },
  ]);

  const filteredPOs = purchaseOrders.filter((po) => {
    const matchStage = stageFilter === 'ALL' || po.status === stageFilter;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      po.poNumber.toLowerCase().includes(q) ||
      po.supplierName.toLowerCase().includes(q) ||
      po.trackingCode.toLowerCase().includes(q) ||
      po.items.some((i) => i.name.toLowerCase().includes(q));
    return matchStage && matchSearch;
  });

  const draftTotal = items.reduce(
    (sum, it) => sum + Number(it.qty || 0) * Number(it.unitPrice || 0),
    0
  );
  const requiresSuperApproval = draftTotal > PO_APPROVAL_THRESHOLD;

  const handleAddLineItem = () => {
    setItems((prev) => [
      ...prev,
      {
        id: `new-item-${Date.now()}`,
        sku: `SKU-${prev.length + 101}`,
        name: '',
        qty: 1,
        unit: 'Pcs',
        unitPrice: 500000,
        receivedQty: 0,
      },
    ]);
  };

  const handleUpdateLineItem = (
    idx: number,
    field: keyof POItem,
    val: string | number
  ) => {
    setItems((prev) =>
      prev.map((it, i) => (i === idx ? { ...it, [field]: val } : it))
    );
  };

  const handleRemoveLineItem = (idx: number) => {
    if (items.length <= 1) return;
    setItems((prev) => prev.filter((_, i) => i !== idx));
  };

  const handleSubmitPO = (e: React.FormEvent) => {
    e.preventDefault();
    const chosenSupplier = suppliers.find((s) => s.id === supplierId);
    if (!chosenSupplier) return;
    const cleanItems = items
      .filter((it) => it.name.trim() !== '')
      .map((it) => ({
        ...it,
        qty: Math.max(1, Number(it.qty)),
        unitPrice: Math.max(0, Number(it.unitPrice)),
      }));
    if (cleanItems.length === 0) return;

    const totalAmount = cleanItems.reduce(
      (sum, it) => sum + it.qty * it.unitPrice,
      0
    );

    onCreatePO({
      supplierId: chosenSupplier.id,
      supplierName: chosenSupplier.name,
      category,
      items: cleanItems,
      totalAmount,
      eta,
      courier: courier.trim() || 'Armada Ekspedisi Reguler',
      trackingCode:
        trackingCode.trim() ||
        `TRK-${Math.floor(10000 + Math.random() * 90000)}`,
      status: 'PO Terbit',
      approvalStatus:
        totalAmount > PO_APPROVAL_THRESHOLD
          ? 'Menunggu Approval'
          : 'Otomatis Disetujui',
      createdBy: currentUser.name,
      notes: notes.trim(),
    });

    setShowCreateModal(false);
    setNotes('');
    setTrackingCode('');
    setItems([
      {
        id: `new-item-${Date.now()}`,
        sku: 'RM-001',
        name: '',
        qty: 10,
        unit: 'Unit',
        unitPrice: 1500000,
        receivedQty: 0,
      },
    ]);
  };

  const openReceiptModal = (po: PurchaseOrder) => {
    const initialMap: Record<string, number> = {};
    po.items.forEach((it) => {
      initialMap[it.id] = it.receivedQty > 0 ? it.receivedQty : it.qty;
    });
    setReceiptQuantities(initialMap);
    setReceiptPO(po);
  };

  const submitReceipt = (e: React.FormEvent) => {
    e.preventDefault();
    if (!receiptPO) return;
    onRecordGoodsReceipt(receiptPO.id, receiptQuantities);
    setReceiptPO(null);
  };

  const openDelayModal = (po: PurchaseOrder) => {
    setDelayReasonInput(po.delayReason || '');
    setDelayModalPO(po);
  };

  const submitDelay = (e: React.FormEvent) => {
    e.preventDefault();
    if (!delayModalPO) return;
    onToggleDelay(delayModalPO.id, true, delayReasonInput.trim() || 'Kendala transit ekspedisi');
    setDelayModalPO(null);
  };

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#FF6B1A]">
            Pengadaan &amp; Penerimaan Gudang
          </span>
          <h1 className="font-pixel text-3xl font-bold text-[#141416] mt-0.5">
            Purchase Order &amp; Goods Receipt
          </h1>
        </div>
        <button
          type="button"
          onClick={() => setShowCreateModal(true)}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#FF6B1A] text-[#FFFFFF] text-xs font-semibold hover:bg-[#EA580C] transition-colors shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Buat PO Baru</span>
        </button>
      </div>

      <WindowFrame
        title="Daftar Purchase Order"
        subtitle={`${filteredPOs.length} Transaksi · Approval > Rp 50 Jt oleh Super Admin`}
      >
        <div className="space-y-4 mb-5">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
            <div className="relative flex-1 max-w-md">
              <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5C5F66]" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                placeholder="Cari No. PO, pemasok, resi, atau nama item..."
                className="w-full pl-10 pr-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm focus:outline-none focus:border-[#FF6B1A]"
              />
            </div>

            <div className="text-xs text-[#5C5F66]">
              Role aktif:{' '}
              <strong className="text-[#141416]">
                {currentUser.role === 'super_admin'
                  ? 'Super Admin (Approval & Hapus Aktif)'
                  : 'Admin SCM (Draf, Status & Goods Receipt)'}
              </strong>
            </div>
          </div>

          <div className="flex items-center gap-1.5 overflow-x-auto pb-1">
            <button
              type="button"
              onClick={() => setStageFilter('ALL')}
              className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                stageFilter === 'ALL'
                  ? 'bg-[#141416] text-[#FFFFFF]'
                  : 'bg-[#FFF3EB] text-[#141416] hover:bg-[#FFA970]/40'
              }`}
            >
              Semua ({purchaseOrders.length})
            </button>
            {PIPELINE_STAGES.map((stage) => (
              <button
                key={stage}
                type="button"
                onClick={() => setStageFilter(stage)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 cursor-pointer transition-colors ${
                  stageFilter === stage
                    ? 'bg-[#FF6B1A] text-[#FFFFFF]'
                    : 'bg-[#FAFAFC] border border-[#141416]/10 text-[#5C5F66] hover:text-[#141416]'
                }`}
              >
                {stage}
              </button>
            ))}
          </div>
        </div>

        {filteredPOs.length === 0 ? (
          <div className="p-8 rounded-xl border border-dashed border-[#FF6B1A]/40 bg-[#FFF3EB]/40 text-center space-y-3">
            <p className="text-sm font-semibold text-[#141416]">
              Tidak ada Purchase Order yang sesuai filter.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch('');
                setStageFilter('ALL');
              }}
              className="px-4 py-2 rounded-lg bg-[#FF6B1A] text-[#FFFFFF] text-xs font-semibold cursor-pointer"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="overflow-x-auto rounded-xl border border-[#141416]/10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-[#FFF3EB] text-[#141416] text-xs font-bold border-b border-[#FF6B1A]/20">
                  <th className="p-3.5 whitespace-nowrap">Kode PO</th>
                  <th className="p-3.5">Pemasok &amp; Item</th>
                  <th className="p-3.5 text-right whitespace-nowrap">Nilai Total</th>
                  <th className="p-3.5 whitespace-nowrap">ETA &amp; Ekspedisi</th>
                  <th className="p-3.5 whitespace-nowrap">Status Pipeline</th>
                  <th className="p-3.5 whitespace-nowrap">Approval</th>
                  <th className="p-3.5 text-right whitespace-nowrap">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#141416]/8 text-sm">
                {filteredPOs.map((po) => (
                  <tr
                    key={po.id}
                    className={`hover:bg-[#FFF3EB]/45 transition-colors ${
                      po.isDelayed ? 'bg-[#FFF3EB]/70' : 'bg-[#FFFFFF]'
                    }`}
                  >
                    <td className="p-3.5 align-top font-mono font-bold whitespace-nowrap">
                      <div className="text-[#141416]">{po.poNumber}</div>
                      <div className="text-[11px] font-sans font-normal text-[#5C5F66]">
                        {po.category}
                      </div>
                      {po.isDelayed && (
                        <div className="mt-1 inline-flex items-center gap-1 text-[11px] text-[#EA580C] font-sans font-bold">
                          <AlertTriangle className="w-3 h-3" />
                          <span>Terlambat</span>
                        </div>
                      )}
                    </td>

                    <td className="p-3.5 align-top min-w-[220px]">
                      <div className="font-semibold text-[#141416]">{po.supplierName}</div>
                      <div className="text-xs text-[#5C5F66] mt-0.5">
                        {po.items
                          .map((it) => `${it.name} (${it.qty} ${it.unit})`)
                          .join(', ')}
                      </div>
                      {po.delayReason && po.isDelayed && (
                        <div className="mt-1 text-xs font-medium text-[#EA580C]">
                          Kendala: {po.delayReason}
                        </div>
                      )}
                    </td>

                    <td className="p-3.5 align-top text-right font-mono font-bold tabular-nums whitespace-nowrap">
                      {formatRupiah(po.totalAmount)}
                    </td>

                    <td className="p-3.5 align-top whitespace-nowrap">
                      <div className="font-mono text-xs font-semibold">{formatDateID(po.eta)}</div>
                      <div className="text-xs text-[#5C5F66]">{po.courier}</div>
                      <div className="font-mono text-[11px] text-[#FF6B1A]">{po.trackingCode}</div>
                    </td>

                    <td className="p-3.5 align-top whitespace-nowrap">
                      <select
                        aria-label={`Status pipeline ${po.poNumber}`}
                        value={po.status}
                        onChange={(e) => onUpdatePOStatus(po.id, e.target.value as POStatus)}
                        disabled={po.approvalStatus === 'Ditolak'}
                        className="px-2.5 py-1.5 rounded-lg border border-[#141416]/15 bg-[#FFFFFF] text-xs font-semibold focus:outline-none focus:border-[#FF6B1A] cursor-pointer disabled:opacity-50"
                      >
                        {PIPELINE_STAGES.map((st) => (
                          <option key={st} value={st}>
                            {st}
                          </option>
                        ))}
                      </select>
                    </td>

                    <td className="p-3.5 align-top whitespace-nowrap">
                      <div
                        className={`text-xs font-bold ${
                          po.approvalStatus === 'Menunggu Approval'
                            ? 'text-[#EA580C]'
                            : po.approvalStatus === 'Ditolak'
                              ? 'text-red-600'
                              : 'text-[#141416]'
                        }`}
                      >
                        {po.approvalStatus}
                      </div>
                      {po.approvedBy && (
                        <div className="text-[11px] text-[#5C5F66]">oleh {po.approvedBy}</div>
                      )}
                      {po.approvalStatus === 'Menunggu Approval' && (
                        <div className="mt-1.5 flex items-center gap-1.5">
                          {currentUser.role === 'super_admin' ? (
                            <>
                              <button
                                type="button"
                                onClick={() => onApprovePO(po.id)}
                                className="px-2.5 py-1 rounded-md bg-[#FF6B1A] text-[#FFFFFF] text-[11px] font-semibold hover:bg-[#EA580C] cursor-pointer"
                              >
                                Approve
                              </button>
                              <button
                                type="button"
                                onClick={() => onRejectPO(po.id)}
                                className="px-2.5 py-1 rounded-md border border-[#141416]/15 bg-[#FFFFFF] text-[11px] font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
                              >
                                Tolak
                              </button>
                            </>
                          ) : (
                            <span className="text-[11px] text-[#5C5F66]">
                              Perlu Super Admin
                            </span>
                          )}
                        </div>
                      )}
                    </td>

                    <td className="p-3.5 align-top text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => openReceiptModal(po)}
                          title="Catat Penerimaan Barang (Goods Receipt)"
                          className="p-1.5 rounded-lg bg-[#FFF3EB] text-[#FF6B1A] hover:bg-[#FF6B1A] hover:text-[#FFFFFF] transition-colors cursor-pointer"
                        >
                          <PackageCheck className="w-4 h-4" />
                        </button>

                        {po.isDelayed ? (
                          <button
                            type="button"
                            onClick={() => onToggleDelay(po.id, false, '')}
                            title="Tandai kendala selesai"
                            className="p-1.5 rounded-lg bg-[#FF6B1A] text-[#FFFFFF] hover:bg-[#EA580C] transition-colors cursor-pointer"
                          >
                            <Check className="w-4 h-4" />
                          </button>
                        ) : (
                          <button
                            type="button"
                            onClick={() => openDelayModal(po)}
                            title="Laporkan keterlambatan / kendala"
                            className="p-1.5 rounded-lg border border-[#141416]/12 bg-[#FFFFFF] text-[#5C5F66] hover:border-[#FF6B1A] hover:text-[#FF6B1A] transition-colors cursor-pointer"
                          >
                            <AlertTriangle className="w-4 h-4" />
                          </button>
                        )}

                        {currentUser.role === 'super_admin' && (
                          <button
                            type="button"
                            onClick={() => onDeletePO(po.id)}
                            title="Hapus PO (Khusus Super Admin)"
                            className="p-1.5 rounded-lg border border-[#141416]/12 bg-[#FFFFFF] text-red-600 hover:bg-red-600 hover:text-[#FFFFFF] transition-colors cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </WindowFrame>

      {/* Modal Buat PO Baru */}
      {showCreateModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141416]/65 backdrop-blur-xs p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label="Buat Purchase Order Baru"
        >
          <div className="w-full max-w-3xl max-h-[90vh] flex flex-col bg-[#FFFFFF] rounded-2xl border border-[#141416]/12 shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 bg-[#FFF3EB] border-b border-[#FF6B1A]/20">
              <h3 className="font-pixel text-base font-bold text-[#141416]">
                Buat Purchase Order (PO) Baru
              </h3>
              <button
                type="button"
                onClick={() => setShowCreateModal(false)}
                className="w-8 h-8 rounded-lg bg-[#FFFFFF] border border-[#141416]/12 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmitPO} className="p-5 overflow-y-auto space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
                    Pemasok (Supplier)
                  </label>
                  <select
                    required
                    value={supplierId}
                    onChange={(e) => {
                      const id = e.target.value;
                      setSupplierId(id);
                      const found = suppliers.find((s) => s.id === id);
                      if (found) setCategory(found.category);
                    }}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm bg-[#FFFFFF]"
                  >
                    {activeSuppliers.map((sup) => (
                      <option key={sup.id} value={sup.id}>
                        {sup.name} ({sup.city})
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
                    Kategori Spend
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as SpendCategory)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm bg-[#FFFFFF]"
                  >
                    {SPEND_CATEGORIES.map((cat) => (
                      <option key={cat} value={cat}>
                        {cat}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
                    Estimasi Tiba (ETA)
                  </label>
                  <input
                    type="date"
                    required
                    value={eta}
                    onChange={(e) => setEta(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 font-mono text-sm"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
                    Ekspedisi &amp; No. Resi
                  </label>
                  <div className="grid grid-cols-2 gap-2">
                    <input
                      type="text"
                      required
                      value={courier}
                      onChange={(e) => setCourier(e.target.value)}
                      placeholder="Nama Ekspedisi"
                      className="w-full px-3 py-2 rounded-xl border border-[#141416]/15 text-sm"
                    />
                    <input
                      type="text"
                      value={trackingCode}
                      onChange={(e) => setTrackingCode(e.target.value)}
                      placeholder="No. Resi (opsional)"
                      className="w-full px-3 py-2 rounded-xl border border-[#141416]/15 font-mono text-sm"
                    />
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold uppercase tracking-wider text-[#5C5F66]">
                    Daftar Item Pengadaan
                  </span>
                  <button
                    type="button"
                    onClick={handleAddLineItem}
                    className="px-3 py-1 rounded-lg bg-[#FFF3EB] text-[#FF6B1A] text-xs font-semibold hover:bg-[#FF6B1A] hover:text-white transition-colors cursor-pointer"
                  >
                    + Tambah Baris
                  </button>
                </div>

                <div className="space-y-2">
                  {items.map((it, idx) => (
                    <div
                      key={it.id}
                      className="grid grid-cols-12 gap-2 items-center p-2.5 rounded-xl bg-[#FAFAFC] border border-[#141416]/10"
                    >
                      <input
                        type="text"
                        required
                        value={it.name}
                        onChange={(e) => handleUpdateLineItem(idx, 'name', e.target.value)}
                        placeholder="Nama Barang / Jasa"
                        className="col-span-12 sm:col-span-4 px-2.5 py-1.5 rounded-lg border border-[#141416]/15 bg-[#FFFFFF] text-sm"
                      />
                      <input
                        type="number"
                        min={1}
                        required
                        value={it.qty}
                        onChange={(e) => handleUpdateLineItem(idx, 'qty', Number(e.target.value))}
                        placeholder="Qty"
                        className="col-span-4 sm:col-span-2 px-2 py-1.5 rounded-lg border border-[#141416]/15 bg-[#FFFFFF] font-mono text-sm"
                      />
                      <input
                        type="text"
                        required
                        value={it.unit}
                        onChange={(e) => handleUpdateLineItem(idx, 'unit', e.target.value)}
                        placeholder="Satuan"
                        className="col-span-4 sm:col-span-2 px-2 py-1.5 rounded-lg border border-[#141416]/15 bg-[#FFFFFF] text-sm"
                      />
                      <input
                        type="number"
                        min={0}
                        required
                        value={it.unitPrice}
                        onChange={(e) =>
                          handleUpdateLineItem(idx, 'unitPrice', Number(e.target.value))
                        }
                        placeholder="Harga Satuan"
                        className="col-span-4 sm:col-span-3 px-2 py-1.5 rounded-lg border border-[#141416]/15 bg-[#FFFFFF] font-mono text-sm"
                      />
                      <button
                        type="button"
                        onClick={() => handleRemoveLineItem(idx)}
                        disabled={items.length <= 1}
                        aria-label="Hapus baris item"
                        className="col-span-12 sm:col-span-1 py-1.5 rounded-lg border border-[#141416]/15 bg-[#FFFFFF] text-red-600 flex items-center justify-center disabled:opacity-40 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-[#141416] mb-1">
                  Catatan Pengadaan
                </label>
                <input
                  type="text"
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Instruksi bongkar muat atau spesifikasi QC..."
                  className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm"
                />
              </div>

              <div
                className={`p-4 rounded-xl border flex flex-col sm:flex-row sm:items-center justify-between gap-2 ${
                  requiresSuperApproval
                    ? 'bg-[#FFF3EB] border-[#FF6B1A]'
                    : 'bg-[#FAFAFC] border-[#141416]/12'
                }`}
              >
                <div>
                  <div className="text-xs font-bold text-[#FF6B1A] uppercase">
                    Validasi Approval Otomatis
                  </div>
                  <div className="text-xs text-[#5C5F66]">
                    {requiresSuperApproval
                      ? 'Nilai PO > Rp 50.000.000 — Wajib disetujui Super Admin sebelum diproses penuh.'
                      : 'Nilai PO ≤ Rp 50.000.000 — Otomatis Disetujui saat diterbitkan.'}
                  </div>
                </div>
                <div className="font-mono text-lg font-bold tabular-nums text-[#141416]">
                  {formatRupiah(draftTotal)}
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 rounded-lg border border-[#141416]/15 bg-[#FFFFFF] text-xs font-semibold text-[#5C5F66] cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#FF6B1A] text-[#FFFFFF] text-xs font-semibold hover:bg-[#EA580C] cursor-pointer"
                >
                  Terbitkan PO
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Goods Receipt */}
      {receiptPO && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141416]/65 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Pencatatan Goods Receipt"
        >
          <div className="w-full max-w-lg bg-[#FFFFFF] rounded-2xl border border-[#141416]/12 shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 bg-[#FFF3EB] border-b border-[#FF6B1A]/20">
              <h3 className="font-pixel text-base font-bold text-[#141416]">
                Goods Receipt · {receiptPO.poNumber}
              </h3>
              <button
                type="button"
                onClick={() => setReceiptPO(null)}
                className="w-8 h-8 rounded-lg bg-[#FFFFFF] border border-[#141416]/12 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={submitReceipt} className="p-5 space-y-4">
              <p className="text-xs text-[#5C5F66]">
                Catat kuantitas aktual yang diterima di gudang dari{' '}
                <strong className="text-[#141416]">{receiptPO.supplierName}</strong>.
              </p>
              <div className="space-y-2.5">
                {receiptPO.items.map((it) => (
                  <div
                    key={it.id}
                    className="p-3 rounded-xl bg-[#FAFAFC] border border-[#141416]/10 flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="font-semibold text-sm">{it.name}</div>
                      <div className="font-mono text-xs text-[#5C5F66]">
                        Dipesan: {it.qty} {it.unit}
                      </div>
                    </div>
                    <div className="flex items-center gap-2">
                      <input
                        type="number"
                        min={0}
                        max={it.qty * 2}
                        value={receiptQuantities[it.id] ?? it.qty}
                        onChange={(e) =>
                          setReceiptQuantities((prev) => ({
                            ...prev,
                            [it.id]: Number(e.target.value),
                          }))
                        }
                        className="w-24 px-2.5 py-1.5 rounded-lg border border-[#141416]/15 font-mono text-sm text-right"
                      />
                      <span className="font-mono text-xs">{it.unit}</span>
                    </div>
                  </div>
                ))}
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setReceiptPO(null)}
                  className="px-4 py-2 rounded-lg border border-[#141416]/15 text-xs font-semibold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#FF6B1A] text-[#FFFFFF] text-xs font-semibold hover:bg-[#EA580C] cursor-pointer"
                >
                  Simpan Penerimaan Gudang
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Delay Reason */}
      {delayModalPO && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141416]/65 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Catat Kendala Pengiriman"
        >
          <div className="w-full max-w-md bg-[#FFFFFF] rounded-2xl border border-[#141416]/12 shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 bg-[#141416] text-[#FFFFFF]">
              <h3 className="font-pixel text-base font-bold text-[#FFA970]">
                Lapor Bottleneck · {delayModalPO.poNumber}
              </h3>
              <button
                type="button"
                onClick={() => setDelayModalPO(null)}
                className="w-8 h-8 rounded-lg bg-white/10 flex items-center justify-center text-[#FFFFFF] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <form onSubmit={submitDelay} className="p-5 space-y-4">
              <div>
                <label className="block text-xs font-semibold text-[#141416] mb-1">
                  Alasan Keterlambatan / Kendala Logistik
                </label>
                <textarea
                  rows={3}
                  required
                  value={delayReasonInput}
                  onChange={(e) => setDelayReasonInput(e.target.value)}
                  placeholder="Contoh: Antrean bongkar muat pelabuhan / kendala bea cukai..."
                  className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm focus:outline-none focus:border-[#FF6B1A]"
                />
              </div>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setDelayModalPO(null)}
                  className="px-4 py-2 rounded-lg border border-[#141416]/15 text-xs font-semibold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 rounded-lg bg-[#FF6B1A] text-[#FFFFFF] text-xs font-semibold hover:bg-[#EA580C] cursor-pointer"
                >
                  Catat ke Bottleneck Alert
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
