'use client';

import React, { useState } from 'react';
import {
  ArrowRight,
  Database,
  FileSpreadsheet,
  FileText,
  LogIn,
  ShieldCheck,
  Smartphone,
  X,
} from 'lucide-react';
import { AppTab, SCMMetrics, UserAccount, UserRole } from '@/lib/types';
import { PixelMascotMini } from './PixelArtAssets';

interface NavbarAndTickerProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  currentUser: UserAccount;
  onQuickSwitchRole: (role: UserRole) => void;
  onOpenLogin: () => void;
  onExportExcel: () => void;
  onExportPDF: () => void;
  metrics: SCMMetrics;
  dbConnected: boolean;
  pwa: {
    canNativeInstall: boolean;
    isInstalled: boolean;
    isIOS: boolean;
    isOnline: boolean;
    installPWA: () => Promise<'accepted' | 'dismissed' | 'unavailable'>;
  };
}

const NAV_ITEMS: { id: AppTab; label: string; superOnly?: boolean }[] = [
  { id: 'dashboard', label: 'Dashboard' },
  { id: 'analitik', label: 'Analitik' },
  { id: 'po', label: 'Purchase Order' },
  { id: 'vendor', label: 'Pemasok' },
  { id: 'kop', label: 'Kop & Logo' },
  { id: 'admin', label: 'Admin & Log', superOnly: true },
];

export function NavbarAndTicker({
  activeTab,
  onSelectTab,
  currentUser,
  onQuickSwitchRole,
  onOpenLogin,
  onExportExcel,
  onExportPDF,
  dbConnected,
  pwa,
}: NavbarAndTickerProps) {
  const [showPWAHelp, setShowPWAHelp] = useState(false);

  const handleInstallClick = async () => {
    if (pwa.canNativeInstall) {
      await pwa.installPWA();
    } else {
      setShowPWAHelp(true);
    }
  };

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#FAFAFC]/95 backdrop-blur-md border-b border-[#141416]/8">
        <div className="max-w-[1320px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-6">
          {/* Left: Pixel Mascot Mini + Pixelify Sans Wordmark */}
          <div className="flex items-center gap-3 shrink-0">
            <button
              type="button"
              onClick={() => onSelectTab('dashboard')}
              className="flex items-center gap-2.5 text-left cursor-pointer group"
            >
              <PixelMascotMini className="w-7 h-7 transition-transform group-hover:-translate-y-0.5" />
              <span className="font-pixel text-2xl font-bold tracking-tight text-[#141416] whitespace-nowrap">
                Lvar<span className="text-[#FF6B1A]">Scm</span>
              </span>
            </button>

            <span className="hidden xl:inline-flex items-center gap-1.5 text-xs font-medium text-[#5C5F66] whitespace-nowrap shrink-0 pl-2 border-l border-[#141416]/12">
              <Database className="w-3.5 h-3.5 text-[#FF6B1A]" />
              <span>{dbConnected ? 'SQLite Aktif' : 'Cache Lokal'}</span>
              <span aria-hidden="true">·</span>
              <span>{pwa.isOnline ? 'Online' : 'Offline Ready'}</span>
            </span>
          </div>

          {/* Center: Clean Minimalist Text Nav Links */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden lg:flex items-center gap-7"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              const isLocked = item.superOnly && currentUser.role !== 'super_admin';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`relative py-1 text-[13px] font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                    isActive
                      ? 'text-[#FF6B1A]'
                      : isLocked
                        ? 'text-[#5C5F66]/65 hover:text-[#141416]'
                        : 'text-[#5C5F66] hover:text-[#141416]'
                  }`}
                >
                  {item.label}
                  {isActive && (
                    <span className="absolute left-0 right-0 -bottom-0.5 h-[2px] bg-[#FF6B1A] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right: Compact Role Switcher, Export, Login, & Primary Orange CTA */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              className="hidden sm:flex items-center p-0.5 bg-[#FFF3EB] rounded-lg border border-[#FF6B1A]/20"
              role="group"
              aria-label="Role Switcher Cepat"
            >
              <button
                type="button"
                onClick={() => onQuickSwitchRole('admin')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  currentUser.role === 'admin'
                    ? 'bg-[#FFFFFF] text-[#141416] shadow-xs'
                    : 'text-[#5C5F66] hover:text-[#141416]'
                }`}
              >
                Admin
              </button>
              <button
                type="button"
                onClick={() => onQuickSwitchRole('super_admin')}
                className={`px-2.5 py-1 rounded-md text-xs font-semibold whitespace-nowrap shrink-0 flex items-center gap-1 transition-colors cursor-pointer ${
                  currentUser.role === 'super_admin'
                    ? 'bg-[#FF6B1A] text-[#FFFFFF] shadow-xs'
                    : 'text-[#5C5F66] hover:text-[#141416]'
                }`}
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Super Admin</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onExportExcel}
              title="Export Laporan Excel (.xlsx)"
              className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#141416]/12 bg-[#FFFFFF] text-[#141416] hover:border-[#FF6B1A] hover:text-[#FF6B1A] text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Excel</span>
            </button>

            <button
              type="button"
              onClick={onExportPDF}
              title="Export Laporan PDF (.pdf)"
              className="hidden md:inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg border border-[#141416]/12 bg-[#FFFFFF] text-[#141416] hover:border-[#FF6B1A] hover:text-[#FF6B1A] text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>PDF</span>
            </button>

            <button
              type="button"
              onClick={onOpenLogin}
              title={`Masuk sebagai ${currentUser.name}`}
              className="px-2.5 py-1.5 rounded-lg border border-[#141416]/12 bg-[#FFFFFF] text-[#141416] hover:bg-[#FFF3EB] hover:border-[#FF6B1A]/40 text-xs font-semibold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5 text-[#FF6B1A]" />
              <span className="hidden sm:inline">Login</span>
            </button>

            {!pwa.isInstalled && (
              <button
                type="button"
                onClick={handleInstallClick}
                className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-[#FF6B1A] text-[#FFFFFF] hover:bg-[#EA580C] text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer shadow-xs"
              >
                <span>Install PWA</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Mobile / Tablet Compact Nav Strip */}
        <div className="lg:hidden border-t border-[#141416]/8 px-3 py-2 flex items-center gap-1.5 overflow-x-auto bg-[#FAFAFC]">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#FF6B1A] text-[#FFFFFF]'
                    : 'bg-[#FFFFFF] text-[#5C5F66] border border-[#141416]/10'
                }`}
              >
                {item.label}
              </button>
            );
          })}
          <button
            type="button"
            onClick={() =>
              onQuickSwitchRole(currentUser.role === 'admin' ? 'super_admin' : 'admin')
            }
            className="sm:hidden px-3 py-1 rounded-lg text-xs font-semibold whitespace-nowrap shrink-0 bg-[#FFF3EB] text-[#FF6B1A] border border-[#FF6B1A]/30"
          >
            {currentUser.role === 'super_admin' ? 'Super Admin' : 'Admin'}
          </button>
        </div>
      </header>

      {/* PWA Install Guidance Modal */}
      {showPWAHelp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141416]/60 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Panduan Instalasi PWA LvarScm"
        >
          <div className="w-full max-w-md bg-[#FFFFFF] rounded-2xl border border-[#141416]/12 shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 bg-[#FFF3EB] border-b border-[#FF6B1A]/20">
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-[#FF6B1A]" />
                <h3 className="font-pixel text-base font-bold text-[#141416]">
                  Instalasi PWA LvarScm
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowPWAHelp(false)}
                className="w-8 h-8 rounded-lg bg-[#FFFFFF] border border-[#141416]/12 flex items-center justify-center hover:bg-[#FF6B1A] hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-sm text-[#141416]">
              {pwa.isIOS ? (
                <div className="space-y-2">
                  <p className="font-semibold">
                    Untuk menginstal LvarScm di iPhone / iPad (Safari):
                  </p>
                  <ol className="list-decimal pl-5 space-y-1 text-[#5C5F66]">
                    <li>Ketuk ikon <strong>Bagikan (Share)</strong> pada bilah Safari.</li>
                    <li>Gulir ke bawah dan pilih <strong>Tambah ke Layar Utama (Add to Home Screen)</strong>.</li>
                    <li>Ketuk <strong>Tambah</strong> untuk menjalankan mode aplikasi penuh.</li>
                  </ol>
                </div>
              ) : (
                <div className="space-y-2">
                  <p className="font-semibold">
                    LvarScm sudah terdaftar sebagai Progressive Web App (Offline-Ready).
                  </p>
                  <p className="text-[#5C5F66]">
                    Pada browser Chrome/Edge desktop maupun Android, klik ikon{' '}
                    <strong>Install App</strong> di bilah alamat browser atau buka menu browser →{' '}
                    <strong>Install LvarScm</strong>.
                  </p>
                </div>
              )}
              <div className="p-3 rounded-xl bg-[#FFF3EB] border border-[#FF6B1A]/25 text-xs font-medium text-[#141416]">
                Penyimpanan Aktif: <strong>SQLite (data/lvarscm.db) + Cache Offline PWA</strong>
              </div>
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowPWAHelp(false)}
                  className="px-4 py-2 rounded-lg bg-[#FF6B1A] text-[#FFFFFF] text-xs font-semibold hover:bg-[#EA580C] cursor-pointer"
                >
                  Mengerti
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
