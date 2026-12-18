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
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#FF6B1A]">
            Manajemen Vendor &amp; SLA
          </span>
          <h1 className="font-pixel text-3xl font-bold text-[#141416] mt-0.5">
            Direktori Pemasok
          </h1>
        </div>
        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-lg bg-[#FF6B1A] text-[#FFFFFF] text-xs font-semibold hover:bg-[#EA580C] transition-colors shrink-0 cursor-pointer"
        >
          <Plus className="w-4 h-4" />
          <span>Tambah Pemasok</span>
        </button>
      </div>

      <WindowFrame
        title="Daftar Pemasok Terverifikasi"
        subtitle={`${filtered.length} Pemasok Terdaftar`}
      >
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
          <div className="relative flex-1 max-w-md">
            <Search className="w-4 h-4 absolute left-3.5 top-1/2 -translate-y-1/2 text-[#5C5F66]" />
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Cari nama vendor, kode, kategori, atau kota..."
              className="w-full pl-10 pr-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm focus:outline-none focus:border-[#FF6B1A]"
            />
          </div>

          <div className="flex items-center gap-1.5">
            {(['ALL', 'Aktif', 'Review', 'Nonaktif'] as const).map((st) => (
              <button
                key={st}
                type="button"
                onClick={() => setStatusFilter(st)}
                className={`px-3 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
                  statusFilter === st
                    ? 'bg-[#FF6B1A] text-[#FFFFFF]'
                    : 'bg-[#FFF3EB] text-[#141416] hover:bg-[#FFA970]/40'
                }`}
              >
                {st === 'ALL' ? 'Semua' : st}
              </button>
            ))}
          </div>
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#141416]/10">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FFF3EB] text-[#141416] text-xs font-bold border-b border-[#FF6B1A]/20">
                <th className="p-3.5 whitespace-nowrap">Kode &amp; Nama Vendor</th>
                <th className="p-3.5">Kontak &amp; Kota</th>
                <th className="p-3.5 whitespace-nowrap">Lead Time</th>
                <th className="p-3.5 whitespace-nowrap">Skor SLA (0–100)</th>
                <th className="p-3.5 text-right whitespace-nowrap">Total Nilai Kontrak</th>
                <th className="p-3.5 whitespace-nowrap">Status</th>
                <th className="p-3.5 text-right whitespace-nowrap">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#141416]/8 text-sm">
              {filtered.map((sup) => (
                <tr key={sup.id} className="bg-[#FFFFFF] hover:bg-[#FFF3EB]/45 transition-colors">
                  <td className="p-3.5 align-top">
                    <div className="font-mono text-xs font-bold text-[#FF6B1A]">{sup.code}</div>
                    <div className="font-semibold text-[#141416]">{sup.name}</div>
                    <div className="text-xs text-[#5C5F66]">{sup.category}</div>
                  </td>

                  <td className="p-3.5 align-top">
                    <div className="font-medium">{sup.contactName}</div>
                    <div className="text-xs text-[#5C5F66] font-mono">{sup.phone}</div>
                    <div className="text-xs text-[#5C5F66]">
                      {sup.email} · {sup.city}
                    </div>
                  </td>

                  <td className="p-3.5 align-top font-mono font-bold tabular-nums whitespace-nowrap">
                    {sup.avgLeadTimeDays} Hari
                  </td>

                  <td className="p-3.5 align-top min-w-[150px]">
                    <div className="flex items-center justify-between font-mono text-xs font-bold mb-1">
                      <span>{sup.slaScore}/100</span>
                      <span className="text-[#FF6B1A]">{sup.onTimeRate}% OT</span>
                    </div>
                    <div className="w-full h-2 rounded-full bg-[#FFF3EB] overflow-hidden">
                      <div
                        className="h-full rounded-full"
                        style={{
                          width: `${sup.slaScore}%`,
                          backgroundColor:
                            sup.slaScore >= 90
                              ? '#FF6B1A'
                              : sup.slaScore >= 80
                                ? '#FFA970'
                                : '#EF4444',
                        }}
                      />
                    </div>
                  </td>

                  <td className="p-3.5 align-top text-right font-mono font-bold tabular-nums whitespace-nowrap">
                    {formatRupiah(sup.totalSpend)}
                  </td>

                  <td className="p-3.5 align-top text-xs font-bold whitespace-nowrap">
                    <span
                      className={
                        sup.status === 'Aktif'
                          ? 'text-[#FF6B1A]'
                          : sup.status === 'Review'
                            ? 'text-amber-600'
                            : 'text-[#5C5F66]'
                      }
                    >
                      {sup.status}
                    </span>
                  </td>

                  <td className="p-3.5 align-top text-right whitespace-nowrap">
                    <div className="inline-flex items-center gap-1.5">
                      <button
                        type="button"
                        onClick={() => openEditModal(sup)}
                        title="Edit data pemasok"
                        className="p-1.5 rounded-lg border border-[#141416]/12 bg-[#FFFFFF] hover:border-[#FF6B1A] hover:text-[#FF6B1A] transition-colors cursor-pointer"
                      >
                        <Edit3 className="w-4 h-4" />
                      </button>
                      {currentUser.role === 'super_admin' && (
                        <button
                          type="button"
                          onClick={() => onDeleteSupplier(sup.id)}
                          title="Hapus Pemasok (Khusus Super Admin)"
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
      </WindowFrame>

      {showModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141416]/65 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Form Pemasok"
        >
          <div className="w-full max-w-xl max-h-[90vh] flex flex-col bg-[#FFFFFF] rounded-2xl border border-[#141416]/12 shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 bg-[#FFF3EB] border-b border-[#FF6B1A]/20">
              <div className="flex items-center gap-2">
                <Building2 className="w-4 h-4 text-[#FF6B1A]" />
                <h3 className="font-pixel text-base font-bold text-[#141416]">
                  {editingSupplier ? 'Edit Data Pemasok' : 'Tambah Pemasok Baru'}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowModal(false)}
                className="w-8 h-8 rounded-lg bg-[#FFFFFF] border border-[#141416]/12 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="p-5 overflow-y-auto space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
                    Kode Vendor
                  </label>
                  <input
                    type="text"
                    required
                    value={code}
                    onChange={(e) => setCode(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
                    Status Kontrak
                  </label>
                  <select
                    value={status}
                    onChange={(e) => setStatus(e.target.value as SupplierStatus)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm bg-[#FFFFFF]"
                  >
                    <option value="Aktif">Aktif</option>
                    <option value="Review">Review</option>
                    <option value="Nonaktif">Nonaktif</option>
                  </select>
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
                    Nama Perusahaan Pemasok
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="PT ..."
                    className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
                    Kategori Utama
                  </label>
                  <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value as SpendCategory)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm bg-[#FFFFFF]"
                  >
                    {SPEND_CATEGORIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
                    Kota
                  </label>
                  <input
                    type="text"
                    required
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
                    Nama PIC / Kontak
                  </label>
                  <input
                    type="text"
                    required
                    value={contactName}
                    onChange={(e) => setContactName(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
                    Telepon / WA
                  </label>
                  <input
                    type="text"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 font-mono text-sm"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
                    Email Pemasok
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
                    Lead Time Rata-rata (Hari)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    min={0.5}
                    required
                    value={avgLeadTimeDays}
                    onChange={(e) => setAvgLeadTimeDays(Number(e.target.value))}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
                    Skor SLA (0–100)
                  </label>
                  <input
                    type="number"
                    min={0}
                    max={100}
                    required
                    value={slaScore}
                    onChange={(e) => setSlaScore(Number(e.target.value))}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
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
                    className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
                    Total Nilai Kontrak (Rp)
                  </label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={totalSpend}
                    onChange={(e) => setTotalSpend(Number(e.target.value))}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 font-mono text-sm"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-2 pt-3">
                <button
                  type="button"
                  onClick={() => setShowModal(false)}
                  className="px-4 py-2 rounded-lg border border-[#141416]/15 bg-[#FFFFFF] text-xs font-semibold text-[#5C5F66] cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#FF6B1A] text-[#FFFFFF] text-xs font-semibold hover:bg-[#EA580C] cursor-pointer"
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
