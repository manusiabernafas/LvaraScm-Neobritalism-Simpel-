'use client';

import React, { useState } from 'react';
import { Building2, Edit3, Plus, Search, Trash2, X } from 'lucide-react';
import { WindowFrame } from './WindowFrame';
import {
  SpendCategory,
  Supplier,
  SupplierStatus,
  UserAccount,
} from '@/lib/types';
import { SPEND_CATEGORIES } from '@/lib/seed-data';
import { formatRupiah } from '@/lib/formatters';

interface SupplierModuleProps {
  suppliers: Supplier[];
  currentUser: UserAccount;
  onSaveSupplier: (
    data: Omit<Supplier, 'id'>,
    existingId?: string
  ) => void;
  onDeleteSupplier: (id: string) => void;
}

export function SupplierModule({
  suppliers,
  currentUser,
  onSaveSupplier,
  onDeleteSupplier,
}: SupplierModuleProps) {
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<SupplierStatus | 'ALL'>('ALL');
  const [editingSupplier, setEditingSupplier] = useState<Supplier | null>(null);
  const [showModal, setShowModal] = useState(false);

  const [code, setCode] = useState('');
  const [name, setName] = useState('');
  const [category, setCategory] = useState<SpendCategory>('Bahan Baku');
  const [contactName, setContactName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('');
  const [avgLeadTimeDays, setAvgLeadTimeDays] = useState(3);
  const [slaScore, setSlaScore] = useState(90);
  const [onTimeRate, setOnTimeRate] = useState(92);
  const [totalSpend, setTotalSpend] = useState(0);
  const [status, setStatus] = useState<SupplierStatus>('Aktif');

  const openCreateModal = () => {
    setEditingSupplier(null);
    setCode(`VND-${Math.floor(100 + Math.random() * 900)}`);
    setName('');
    setCategory('Bahan Baku');
    setContactName('');
    setPhone('+62 ');
    setEmail('');
    setCity('Jakarta');
    setAvgLeadTimeDays(3);
    setSlaScore(90);
    setOnTimeRate(94);
    setTotalSpend(50000000);
    setStatus('Aktif');
    setShowModal(true);
  };

  const openEditModal = (sup: Supplier) => {
    setEditingSupplier(sup);
    setCode(sup.code);
    setName(sup.name);
    setCategory(sup.category);
    setContactName(sup.contactName);
    setPhone(sup.phone);
    setEmail(sup.email);
    setCity(sup.city);
    setAvgLeadTimeDays(sup.avgLeadTimeDays);
    setSlaScore(sup.slaScore);
    setOnTimeRate(sup.onTimeRate);
    setTotalSpend(sup.totalSpend);
    setStatus(sup.status);
    setShowModal(true);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSaveSupplier(
      {
        code: code.trim(),
        name: name.trim(),
        category,
        contactName: contactName.trim(),
        phone: phone.trim(),
        email: email.trim(),
        city: city.trim(),
        avgLeadTimeDays: Number(avgLeadTimeDays),
        slaScore: Math.min(100, Math.max(0, Number(slaScore))),
        onTimeRate: Math.min(100, Math.max(0, Number(onTimeRate))),
        totalSpend: Math.max(0, Number(totalSpend)),
        status,
      },
      editingSupplier?.id
    );
    setShowModal(false);
  };

  const filtered = suppliers.filter((s) => {
    const matchStatus = statusFilter === 'ALL' || s.status === statusFilter;
    const q = search.trim().toLowerCase();
    const matchSearch =
      !q ||
      s.name.toLowerCase().includes(q) ||
      s.code.toLowerCase().includes(q) ||
      s.city.toLowerCase().includes(q) ||
      s.category.toLowerCase().includes(q);
    return matchStatus && matchSearch;
  });

  return (
    <div className="space-y-6">
      <WindowFrame
        title="VENDOR_DIRECTORY_SLA.SYS"
        subtitle={`${filtered.length} Pemasok Terdaftar`}
        headerRight={
          <button
            type="button"
            onClick={openCreateModal}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FACC15] border-2 border-[#0A0A0A] font-mono text-xs font-bold uppercase hover:bg-[#22D3EE] transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5" />
            <span>Tambah Pemasok</span>
          </button>
        }
      >
        {/* Filter Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-500" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama vendor, kode, kategori, atau kota..."
              className="w-full pl-9 pr-3 py-2 border-2 border-[#0A0A0A] text-sm focus:outline-none focus:bg-[#22D3EE]/10"
            />
          </div>

          <div className="flex items-center gap-1.5">
            {(['ALL', 'Aktif', 'Review', 'Nonaktif'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 border-2 border-[#0A0A0A] font-mono text-xs font-bold uppercase cursor-pointer ${
                  statusFilter === st ? 'bg-[#0A0A0A] text-[#FFFFFF]' : 'bg-[#FFFFFF] hover:bg-slate-100'
                }`}
              >
                {st === 'ALL' ? 'Semua' : st}
              </button>
            ))}
          </div>
        </div>

        {/* Supplier Table */}
        <div className="overflow-x-auto border-2 border-[#0A0A0A]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#0B4F6C] text-[#FFFFFF] font-mono text-xs uppercase border-b-2 border-[#0A0A0A]">
                <th className="p-3 whitespace-nowrap">Kode & Nama Vendor</th>
                <th className="p-3">Kontak & Kota</th>
                <th className="p-3 whitespace-nowrap">Lead Time</th>
                <th className="p-3 whitespace-nowrap">Skor SLA (0–100)</th>
                <th className="p-3 text-right whitespace-nowrap">Total Nilai Kontrak</th>
                <th className="p-3 whitespace-nowrap">Status</th>
                <th className="p-3 text-right whitespace-nowrap">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-[#0A0A0A] text-sm">
              {filtered.map((sup) => (
                <tr key={sup.id} className="bg-[#FFFFFF] hover:bg-[#22D3EE]/10">
                  <td className="p-3 align-top">
                    <div className="font-mono text-xs font-bold text-[#0B4F6C]">{sup.code}</div>
                    <div className="font-semibold text-[#0A0A0A]">{sup.name}</div>
                    <div className="text-xs text-slate-600">{sup.category}</div>
                  </td>

                  <td className="p-3 align-top">
                    <div className="font-medium">{sup.contactName}</div>
                    <div className="text-xs text-slate-600 font-mono">{sup.phone}</div>
                    <div className="text-xs text-slate-600">
                      {sup.email} · {sup.city}
                    </div>
                  </td>

                  <td className="p-3 align-top font-mono font-bold tabular-nums whitespace-nowrap">
                    {sup.avgLeadTimeDays} Hari
                  </td>

                  <td className="p-3 align-top min-w-[140px]">
                    <div className="flex items-center justify-between font-mono text-xs font-bold mb-1">
                      <span>{sup.slaScore}/100</span>
                      <span className="text-[#0B4F6C]">{sup.onTimeRate}% OT</span>
                    </div>
                    <div className="w-full h-2.5 border border-[#0A0A0A] bg-slate-100">
                      <div
                        className="h-full"
                        style={{
                          width: `${sup.slaScore}%`,
                          backgroundColor:
                            sup.slaScore >= 90
                              ? '#0B4F6C'
                              : sup.slaScore >= 80
                                ? '#FACC15'
                                : '#EF4444',
                        }}
                      />
                    </div>
                  </td>

                  <td className="p-3 align-top text-right font-mono font-bold tabular-nums whitespace-nowrap">
                    {formatRupiah(sup.totalSpend)}
                  </td>

                  <td className="p-3 align-top font-mono text-xs font-bold whitespace-nowrap">
                    <span
                      className={
                        sup.status === 'Aktif'
                          ? 'text-[#0B4F6C]'
                          : sup.status === 'Review'
                            ? 'text-[#B45309]'
                            : 'text-slate-500'
                      }
                    >
                      {sup.status}
                    </span>
                  </td>

                  <td className="p-3 align-top text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditModal(sup)}
                        title="Edit data pemasok"
                        className="p-1.5 border-2 border-[#0A0A0A] bg-[#FFFFFF] hover:bg-[#FACC15] transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      {currentUser.role === 'super_admin' && (
                        <button
                          type="button"
                          onClick={() => onDeleteSupplier(sup.id)}
                          title="Hapus Pemasok (Khusus Super Admin)"
                          className="p-1.5 border-2 border-[#0A0A0A] bg-[#FFFFFF] text-[#DC2626] hover:bg-[#DC2626] hover:text-[#FFFFFF] transition-colors cursor-pointer"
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
      </WindowFrame>

      {/* Modal Tambah / Edit Supplier */}
      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Form Pemasok"
        >
          <div className="w-full max-w-xl max-h-[90vh] flex flex-col bg-[#FFFFFF] border-brutal shadow-brutal rounded-[2px] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 bg-[#FACC15] border-b-2 border-[#0A0A0A]">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4" />
                <h3 className="font-mono text-sm font-bold uppercase">
                  {editingSupplier ? 'EDIT DATA PEMASOK' : 'TAMBAH PEMASOK BARU'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="w-7 h-7 border-2 border-[#0A0A0A] bg-[#FFFFFF] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 overflow-y-auto space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-xs font-bold uppercase mb-1">
                    Kode Vendor
                  </label>
                  <input
                    type="text"
                    required
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full px-3 py-2 border-2 border-[#0A0A0A] font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs font-bold uppercase mb-1">
                    Status Kontrak
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as SupplierStatus)}
                    className="w-full px-3 py-2 border-2 border-[#0A0A0A] text-sm bg-[#FFFFFF]"
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Review">Review</option>
                    <option value="Nonaktif">Nonaktif</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-mono text-xs font-bold uppercase mb-1">
                    Nama Perusahaan Pemasok
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="PT ..."
                    className="w-full px-3 py-2 border-2 border-[#0A0A0A] text-sm"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs font-bold uppercase mb-1">
                    Kategori Utama
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as SpendCategory)}
                    className="w-full px-3 py-2 border-2 border-[#0A0A0A] text-sm bg-[#FFFFFF]"
                  >
                    {SPEND_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block font-mono text-xs font-bold uppercase mb-1">
                    Kota
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2 border-2 border-[#0A0A0A] text-sm"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs font-bold uppercase mb-1">
                    Nama PIC / Kontak
                  </label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full px-3 py-2 border-2 border-[#0A0A0A] text-sm"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs font-bold uppercase mb-1">
                    Telepon / WA
                  </label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3 py-2 border-2 border-[#0A0A0A] font-mono text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block font-mono text-xs font-bold uppercase mb-1">
                    Email Pemasok
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3 py-2 border-2 border-[#0A0A0A] text-sm"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs font-bold uppercase mb-1">
                    Lead Time Rata-rata (Hari)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min={0.5}
                    required
                    value={avgLeadTimeDays}
                    onChange={(e) => setAvgLeadTimeDays(Number(e.target.value))}
                    className="w-full px-3 py-2 border-2 border-[#0A0A0A] font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs font-bold uppercase mb-1">
                    Skor SLA (0–100)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    required
                    value={slaScore}
                    onChange={(e) => setSlaScore(Number(e.target.value))}
                    className="w-full px-3 py-2 border-2 border-[#0A0A0A] font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs font-bold uppercase mb-1">
                    Ketepatan Waktu (%)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min={0}
                    max={100}
                    required
                    value={onTimeRate}
                    onChange={(e) => setOnTimeRate(Number(e.target.value))}
                    className="w-full px-3 py-2 border-2 border-[#0A0A0A] font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs font-bold uppercase mb-1">
                    Total Nilai Kontrak (Rp)
                  </label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={totalSpend}
                    onChange={(e) => setTotalSpend(Number(e.target.value))}
                    className="w-full px-3 py-2 border-2 border-[#0A0A0A] font-mono text-sm"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 border-2 border-[#0A0A0A] bg-[#FFFFFF] font-mono text-xs font-bold uppercase cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 border-2 border-[#0A0A0A] bg-[#FACC15] shadow-brutal-sm font-mono text-xs font-bold uppercase hover:bg-[#22D3EE] cursor-pointer"
                >
                  Simpan Pemasok
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
