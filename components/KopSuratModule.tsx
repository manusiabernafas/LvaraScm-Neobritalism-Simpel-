'use client';

import React, { useRef, useState } from 'react';
import {
  FileSpreadsheet,
  FileText,
  ImagePlus,
  Lock,
  RotateCcw,
  Save,
  Trash2,
} from 'lucide-react';
import { WindowFrame } from './WindowFrame';
import { KopSuratConfig, UserAccount, UserRole } from '@/lib/types';

interface KopSuratModuleProps {
  kop: KopSuratConfig;
  currentUser: UserAccount;
  onSaveKop: (nextKop: KopSuratConfig) => void;
  onResetKop: () => void;
  onExportPDF: () => void;
  onExportExcel: () => void;
  onQuickSwitchRole: (role: UserRole) => void;
}

export function KopSuratModule({
  kop,
  currentUser,
  onSaveKop,
  onResetKop,
  onExportPDF,
  onExportExcel,
  onQuickSwitchRole,
}: KopSuratModuleProps) {
  const isSuperAdmin = currentUser.role === 'super_admin';
  const [draft, setDraft] = useState<KopSuratConfig>(kop);
  const [savedNotice, setSavedNotice] = useState(false);
  const [uploadError, setUploadError] = useState('');
  const fileInputRef = useRef<HTMLInputElement | null>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUploadError('');
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      setUploadError('File harus berupa gambar (PNG, JPG, WEBP, atau SVG).');
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      const result = reader.result as string;
      const img = new window.Image();
      img.onload = () => {
        const maxDim = 320;
        let w = img.width || 240;
        let h = img.height || 240;
        if (w > maxDim || h > maxDim) {
          const scale = maxDim / Math.max(w, h);
          w = Math.round(w * scale);
          h = Math.round(h * scale);
        }
        const canvas = document.createElement('canvas');
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext('2d');
        if (ctx) {
          ctx.drawImage(img, 0, 0, w, h);
          const pngDataUrl = canvas.toDataURL('image/png');
          setDraft((prev) => ({ ...prev, logoBase64: pngDataUrl }));
        } else {
          setDraft((prev) => ({ ...prev, logoBase64: result }));
        }
      };
      img.onerror = () => {
        setDraft((prev) => ({ ...prev, logoBase64: result }));
      };
      img.src = result;
    };
    reader.readAsDataURL(file);
  };

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!isSuperAdmin) return;
    onSaveKop(draft);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 3000);
  };

  const formattedToday = new Intl.DateTimeFormat('id-ID', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }).format(new Date());

  return (
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      <div>
        <span className="text-xs font-bold uppercase tracking-[0.08em] text-[#FF6B1A]">
          Identitas Dokumen Resmi PDF &amp; Excel
        </span>
        <h1 className="font-pixel text-3xl font-bold text-[#141416] mt-0.5">
          Custom Kop &amp; Logo Laporan
        </h1>
      </div>

      {!isSuperAdmin && (
        <div className="p-4 rounded-2xl bg-[#FFF3EB] border border-[#FF6B1A]/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="flex items-start gap-3">
            <Lock className="w-5 h-5 shrink-0 mt-0.5 text-[#FF6B1A]" />
            <div>
              <div className="text-xs font-bold uppercase text-[#FF6B1A]">
                Mode Read-Only (Akses Admin SCM)
              </div>
              <p className="text-xs text-[#5C5F66] mt-0.5">
                Hanya <strong className="text-[#141416]">Super Admin</strong> yang dapat mengubah Kop
                &amp; Logo laporan. Anda tetap dapat melihat pratinjau dan mengunduh laporan
                PDF/Excel menggunakan Kop resmi ini.
              </p>
            </div>
          </div>
          <button
            type="button"
            onClick={() => onQuickSwitchRole('super_admin')}
            className="px-4 py-2 rounded-lg bg-[#FF6B1A] text-[#FFFFFF] text-xs font-semibold whitespace-nowrap shrink-0 hover:bg-[#EA580C] cursor-pointer"
          >
            Beralih ke Super Admin
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Form Konfigurasi Kop & Logo */}
        <div className="lg:col-span-6">
          <WindowFrame
            title="Pengaturan Kop Surat & Logo"
            subtitle={isSuperAdmin ? 'Mode Edit Super Admin' : 'Pratinjau Read-Only'}
          >
            <form onSubmit={handleSave} className="space-y-4">
              <div className="p-4 rounded-xl bg-[#FFF3EB]/60 border border-[#FF6B1A]/20 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-xs font-bold text-[#141416]">
                    Logo Perusahaan (Tersimpan di SQLite &amp; Offline Cache)
                  </span>
                  {draft.logoBase64 && isSuperAdmin && (
                    <button
                      type="button"
                      onClick={() => setDraft((prev) => ({ ...prev, logoBase64: '' }))}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-red-600 hover:underline cursor-pointer"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      <span>Hapus Logo</span>
                    </button>
                  )}
                </div>

                <div className="flex items-center gap-4">
                  <div className="w-20 h-20 rounded-xl border border-[#141416]/15 bg-[#FFFFFF] flex items-center justify-center overflow-hidden shrink-0">
                    {draft.logoBase64 ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={draft.logoBase64}
                        alt="Logo Perusahaan"
                        className="w-full h-full object-contain p-1"
                      />
                    ) : (
                      <div className="text-center font-mono text-[10px] text-[#5C5F66] p-1">
                        TANPA LOGO
                      </div>
                    )}
                  </div>

                  <div className="space-y-2 flex-1">
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      disabled={!isSuperAdmin}
                      onChange={handleFileChange}
                      className="hidden"
                    />
                    <button
                      type="button"
                      disabled={!isSuperAdmin}
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-lg bg-[#FF6B1A] text-[#FFFFFF] text-xs font-semibold disabled:opacity-50 hover:bg-[#EA580C] transition-colors cursor-pointer"
                    >
                      <ImagePlus className="w-4 h-4" />
                      <span>{draft.logoBase64 ? 'Ganti Logo' : 'Upload Logo'}</span>
                    </button>
                    <p className="text-xs text-[#5C5F66]">
                      Format PNG/JPG/SVG. Otomatis disematkan saat export PDF.
                    </p>
                    {uploadError && (
                      <p className="text-xs font-semibold text-red-600">{uploadError}</p>
                    )}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
                    Nama Perusahaan / Entitas
                  </label>
                  <input
                    type="text"
                    required
                    disabled={!isSuperAdmin}
                    value={draft.companyName}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, companyName: e.target.value }))
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm disabled:bg-slate-50"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
                    Bidang Usaha / Tagline
                  </label>
                  <input
                    type="text"
                    disabled={!isSuperAdmin}
                    value={draft.tagline}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, tagline: e.target.value }))
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm disabled:bg-slate-50"
                  />
                </div>

                <div className="sm:col-span-2">
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
                    Alamat Lengkap
                  </label>
                  <textarea
                    rows={2}
                    required
                    disabled={!isSuperAdmin}
                    value={draft.address}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, address: e.target.value }))
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm disabled:bg-slate-50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
                    No. Telepon / WhatsApp
                  </label>
                  <input
                    type="text"
                    disabled={!isSuperAdmin}
                    value={draft.phone}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, phone: e.target.value }))
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 font-mono text-sm disabled:bg-slate-50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
                    Email Resmi
                  </label>
                  <input
                    type="email"
                    disabled={!isSuperAdmin}
                    value={draft.email}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, email: e.target.value }))
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm disabled:bg-slate-50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
                    Website
                  </label>
                  <input
                    type="text"
                    disabled={!isSuperAdmin}
                    value={draft.website}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, website: e.target.value }))
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm disabled:bg-slate-50"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
                    NPWP (Opsional)
                  </label>
                  <input
                    type="text"
                    disabled={!isSuperAdmin}
                    value={draft.npwp}
                    onChange={(e) =>
                      setDraft((prev) => ({ ...prev, npwp: e.target.value }))
                    }
                    className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 font-mono text-sm disabled:bg-slate-50"
                  />
                </div>
              </div>

              <div className="pt-3 border-t border-[#141416]/10 space-y-3">
                <div className="text-xs font-bold uppercase tracking-wider text-[#FF6B1A]">
                  Pengaturan Tanda Tangan Bawah PDF
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <div>
                    <label className="block text-xs font-semibold text-[#141416] mb-1">
                      Kota Terbit
                    </label>
                    <input
                      type="text"
                      disabled={!isSuperAdmin}
                      value={draft.city}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, city: e.target.value }))
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm disabled:bg-slate-50"
                    />
                  </div>
                  <div className="sm:col-span-2">
                    <label className="block text-xs font-semibold text-[#141416] mb-1">
                      Jabatan Penandatangan
                    </label>
                    <input
                      type="text"
                      disabled={!isSuperAdmin}
                      value={draft.signerTitle}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, signerTitle: e.target.value }))
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm disabled:bg-slate-50"
                    />
                  </div>
                  <div className="sm:col-span-3">
                    <label className="block text-xs font-semibold text-[#141416] mb-1">
                      Nama Penanggung Jawab
                    </label>
                    <input
                      type="text"
                      disabled={!isSuperAdmin}
                      value={draft.signerName}
                      onChange={(e) =>
                        setDraft((prev) => ({ ...prev, signerName: e.target.value }))
                      }
                      className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm disabled:bg-slate-50"
                    />
                  </div>
                </div>
              </div>

              {isSuperAdmin && (
                <div className="flex flex-wrap items-center justify-between gap-2 pt-2">
                  <button
                    type="button"
                    onClick={onResetKop}
                    className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg border border-[#141416]/15 bg-[#FFFFFF] text-xs font-semibold hover:bg-[#FFF3EB] cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Default Kop</span>
                  </button>

                  <div className="flex items-center gap-2">
                    {savedNotice && (
                      <span className="text-xs font-semibold text-[#FF6B1A]">Tersimpan!</span>
                    )}
                    <button
                      type="submit"
                      className="inline-flex items-center gap-1.5 px-5 py-2 rounded-lg bg-[#FF6B1A] text-[#FFFFFF] text-xs font-semibold hover:bg-[#EA580C] cursor-pointer"
                    >
                      <Save className="w-4 h-4" />
                      <span>Simpan Kop Laporan</span>
                    </button>
                  </div>
                </div>
              )}
            </form>
          </WindowFrame>
        </div>

        {/* Live Preview Window */}
        <div className="lg:col-span-6">
          <WindowFrame
            title="Live Preview Kop Surat"
            subtitle="Pratinjau Dokumen Resmi"
            headerRight={
              <div className="flex items-center gap-1.5">
                <button
                  type="button"
                  onClick={onExportExcel}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FFF3EB] text-[#FF6B1A] text-xs font-semibold hover:bg-[#FF6B1A] hover:text-white transition-colors cursor-pointer"
                >
                  <FileSpreadsheet className="w-3.5 h-3.5" />
                  <span>Excel</span>
                </button>
                <button
                  type="button"
                  onClick={onExportPDF}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-[#FF6B1A] text-[#FFFFFF] text-xs font-semibold hover:bg-[#EA580C] transition-colors cursor-pointer"
                >
                  <FileText className="w-3.5 h-3.5" />
                  <span>PDF</span>
                </button>
              </div>
            }
          >
            <div className="rounded-xl border border-[#141416]/12 bg-[#FFFFFF] p-6 shadow-xs space-y-6">
              <div>
                <div className="flex items-start gap-4">
                  {draft.logoBase64 ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={draft.logoBase64}
                      alt="Preview Logo"
                      className="w-16 h-16 object-contain border border-slate-200 rounded-lg shrink-0"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-xl bg-[#FF6B1A] flex flex-col items-center justify-center shrink-0">
                      <div className="w-10 h-3 bg-[#FFF3EB] rounded-xs mb-1" />
                      <span className="font-mono text-[10px] font-bold text-[#FFFFFF]">
                        LVAR
                      </span>
                    </div>
                  )}

                  <div className="min-w-0 flex-1 space-y-0.5">
                    <div className="text-base sm:text-lg font-bold tracking-tight text-[#141416] uppercase">
                      {draft.companyName || 'NAMA PERUSAHAAN'}
                    </div>
                    <div className="text-xs font-bold text-[#FF6B1A]">
                      {draft.tagline || 'Bidang Usaha / Tagline'}
                    </div>
                    <div className="text-[11px] text-[#5C5F66] leading-snug">
                      {draft.address || 'Alamat lengkap perusahaan'}
                    </div>
                    <div className="text-[11px] text-[#5C5F66] font-mono">
                      {[
                        draft.phone && `Telp: ${draft.phone}`,
                        draft.email && `Email: ${draft.email}`,
                        draft.website && `Web: ${draft.website}`,
                        draft.npwp && `NPWP: ${draft.npwp}`,
                      ]
                        .filter(Boolean)
                        .join(' | ')}
                    </div>
                  </div>
                </div>

                <div className="mt-3 space-y-0.5">
                  <div className="h-[2.5px] bg-[#2B1408]" />
                  <div className="h-[1px] bg-[#FF6B1A]" />
                </div>
              </div>

              <div className="space-y-2">
                <div className="font-bold text-xs uppercase text-[#141416]">
                  LAPORAN RESMI MANAJEMEN RANTAI PASOK (LvarScm ERP)
                </div>
                <div className="text-[11px] text-[#5C5F66] font-mono">
                  Dicetak: {formattedToday} | Oleh: {currentUser.name} (
                  {currentUser.role === 'super_admin' ? 'SUPER ADMIN' : 'ADMIN'})
                </div>
                <div className="rounded-lg border border-[#141416]/15 overflow-hidden mt-2">
                  <div className="bg-[#FF6B1A] text-[#FFFFFF] px-3 py-1.5 font-mono text-[10px] font-bold grid grid-cols-4 gap-2">
                    <span>NO. PO</span>
                    <span>PEMASOK</span>
                    <span>STATUS</span>
                    <span className="text-right">NILAI</span>
                  </div>
                  <div className="px-3 py-2 font-mono text-[10px] grid grid-cols-4 gap-2 border-t border-[#141416]/10">
                    <span>PO-2026-1041</span>
                    <span className="truncate">PT Krakatau Baja</span>
                    <span>Diterima</span>
                    <span className="text-right">Rp 250.000.000</span>
                  </div>
                </div>
              </div>

              <div className="flex justify-end pt-4">
                <div className="w-56 text-xs text-[#141416]">
                  <div>
                    {draft.city || 'Jakarta'}, {formattedToday}
                  </div>
                  <div className="font-bold mt-0.5">
                    {draft.signerTitle || 'Head of Supply Chain & Logistics'}
                  </div>
                  <div className="h-12" />
                  <div className="border-t border-[#141416] pt-1 font-bold">
                    {draft.signerName || 'Penanggung Jawab'}
                  </div>
                </div>
              </div>
            </div>
          </WindowFrame>
        </div>
      </div>
    </div>
  );
}
