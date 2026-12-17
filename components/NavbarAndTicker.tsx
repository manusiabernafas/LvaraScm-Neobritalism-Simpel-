'use client';

import React, { useState } from 'react';
import {
  Download,
  FileSpreadsheet,
  FileText,
  LogIn,
  ShieldCheck,
  Smartphone,
  UserCog,
  X,
} from 'lucide-react';
import { AppTab, SCMMetrics, UserAccount, UserRole } from '@/lib/types';

interface NavbarAndTickerProps {
  activeTab: AppTab;
  onSelectTab: (tab: AppTab) => void;
  currentUser: UserAccount;
  onQuickSwitchRole: (role: UserRole) => void;
  onOpenLogin: () => void;
  onExportExcel: () => void;
  onExportPDF: () => void;
  metrics: SCMMetrics;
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
  { id: 'kop', label: 'KOP & LOGO' },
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
  metrics,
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

  const tickerText = `• ON-TIME DELIVERY ${metrics.otifRate}% • ${metrics.inTransitCount} SHIPMENT IN TRANSIT • ${metrics.pendingApprovalCount} PO PERLU APPROVAL • SUPPLIER SLA AKTIF (${metrics.avgSlaScore}/100) • OFFLINE-READY PWA •`;

  return (
    <>
      <header className="sticky top-0 z-40 w-full bg-[#0A0A0A] text-[#FFFFFF] border-b-[3px] border-[#0A0A0A]">
        <div className="max-w-[1440px] mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          {/* Brand Wordmark */}
          <div className="flex items-center gap-4 shrink-0">
            <button
              type="button"
              onClick={() => onSelectTab('dashboard')}
              className="flex items-center gap-2.5 text-left cursor-pointer group"
            >
              <span className="w-8 h-8 bg-[#FACC15] border-2 border-[#FFFFFF] flex items-center justify-center font-display text-sm text-[#0A0A0A] shadow-[2px_2px_0px_#22D3EE]">
                L
              </span>
              <span className="font-display text-xl tracking-tight text-[#FFFFFF] whitespace-nowrap">
                Lvar<span className="text-[#FACC15]">Scm</span>
              </span>
            </button>

            <span
              className={`hidden xl:inline-flex items-center gap-1.5 font-mono text-[11px] font-bold px-2 py-0.5 border ${
                pwa.isOnline
                  ? 'border-[#22D3EE] text-[#22D3EE]'
                  : 'border-[#FACC15] text-[#FACC15]'
              } whitespace-nowrap shrink-0`}
            >
              <span>●</span>
              <span>{pwa.isOnline ? 'ONLINE' : 'OFFLINE READY'}</span>
            </span>
          </div>

          {/* Primary Navigation Links */}
          <nav
            aria-label="Navigasi Utama"
            className="hidden lg:flex items-center gap-1 overflow-x-auto"
          >
            {NAV_ITEMS.map((item) => {
              const isActive = activeTab === item.id;
              const isLocked = item.superOnly && currentUser.role !== 'super_admin';
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`px-3 py-1.5 font-mono text-xs font-bold uppercase tracking-wide whitespace-nowrap shrink-0 border-2 transition-colors cursor-pointer ${
                    isActive
                      ? 'bg-[#FACC15] text-[#0A0A0A] border-[#FACC15]'
                      : isLocked
                        ? 'border-transparent text-slate-400 hover:text-[#FFFFFF] hover:border-slate-600'
                        : 'border-transparent text-[#FFFFFF] hover:border-[#22D3EE] hover:text-[#22D3EE]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Actions: Role Switcher, Login, Export, Install PWA */}
          <div className="flex items-center gap-2 shrink-0">
            <div
              className="hidden sm:flex items-center border-2 border-[#FFFFFF]/30 bg-[#141414]"
              role="group"
              aria-label="Role Switcher Cepat"
            >
              <button
                type="button"
                onClick={() => onQuickSwitchRole('admin')}
                className={`px-2.5 py-1 font-mono text-[11px] font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer ${
                  currentUser.role === 'admin'
                    ? 'bg-[#22D3EE] text-[#0A0A0A]'
                    : 'text-slate-300 hover:text-[#FFFFFF]'
                }`}
              >
                ADMIN
              </button>
              <button
                type="button"
                onClick={() => onQuickSwitchRole('super_admin')}
                className={`px-2.5 py-1 font-mono text-[11px] font-bold whitespace-nowrap shrink-0 flex items-center gap-1 transition-colors cursor-pointer ${
                  currentUser.role === 'super_admin'
                    ? 'bg-[#FACC15] text-[#0A0A0A]'
                    : 'text-slate-300 hover:text-[#FFFFFF]'
                }`}
              >
                <ShieldCheck className="w-3 h-3" />
                <span>SUPER ADMIN</span>
              </button>
            </div>

            <button
              type="button"
              onClick={onOpenLogin}
              title={`Masuk sebagai ${currentUser.name}`}
              className="px-2.5 py-1.5 border-2 border-[#FFFFFF] text-[#FFFFFF] hover:bg-[#FFFFFF] hover:text-[#0A0A0A] font-mono text-xs font-bold whitespace-nowrap shrink-0 flex items-center gap-1.5 transition-colors cursor-pointer"
            >
              <LogIn className="w-3.5 h-3.5" />
              <span className="hidden md:inline">LOGIN</span>
            </button>

            <button
              type="button"
              onClick={onExportExcel}
              title="Export Laporan Excel (.xlsx)"
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 border-2 border-[#22D3EE] text-[#22D3EE] hover:bg-[#22D3EE] hover:text-[#0A0A0A] font-mono text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>.XLSX</span>
            </button>

            <button
              type="button"
              onClick={onExportPDF}
              title="Export Laporan PDF (.pdf)"
              className="hidden md:inline-flex items-center gap-1.5 px-2.5 py-1.5 border-2 border-[#FFFFFF] bg-[#FFFFFF] text-[#0A0A0A] hover:bg-[#FACC15] font-mono text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>.PDF</span>
            </button>

            {!pwa.isInstalled && (
              <button
                type="button"
                onClick={handleInstallClick}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 border-2 border-[#FACC15] bg-[#FACC15] text-[#0A0A0A] hover:bg-[#22D3EE] hover:border-[#22D3EE] font-mono text-xs font-bold whitespace-nowrap shrink-0 transition-colors cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>INSTALL PWA</span>
              </button>
            )}
          </div>
        </div>

        {/* Mobile / Tablet Navigation Bar */}
        <div className="lg:hidden border-t border-[#FFFFFF]/20 px-3 py-2 flex items-center gap-1.5 overflow-x-auto bg-[#0A0A0A]">
          {NAV_ITEMS.map((item) => {
            const isActive = activeTab === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onSelectTab(item.id)}
                className={`px-2.5 py-1 font-mono text-[11px] font-bold uppercase whitespace-nowrap shrink-0 border transition-colors cursor-pointer ${
                  isActive
                    ? 'bg-[#FACC15] text-[#0A0A0A] border-[#FACC15]'
                    : 'border-[#FFFFFF]/25 text-[#FFFFFF]'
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
            className="sm:hidden px-2.5 py-1 font-mono text-[11px] font-bold whitespace-nowrap shrink-0 border border-[#22D3EE] text-[#22D3EE] flex items-center gap-1"
          >
            <UserCog className="w-3 h-3" />
            <span>{currentUser.role === 'super_admin' ? 'SUPER ADMIN' : 'ADMIN'}</span>
          </button>
        </div>

        {/* Running Marquee Ticker */}
        <div className="bg-[#FACC15] text-[#0A0A0A] border-y-[3px] border-[#0A0A0A] overflow-hidden py-1.5">
          <div className="animate-lvar-marquee font-mono text-xs font-bold tracking-wider uppercase whitespace-nowrap">
            <span className="px-4">{tickerText}</span>
            <span className="px-4" aria-hidden="true">
              {tickerText}
            </span>
          </div>
        </div>
      </header>

      {/* PWA Install Guidance Modal */}
      {showPWAHelp && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Panduan Instalasi PWA LvarScm"
        >
          <div className="w-full max-w-md bg-[#FFFFFF] border-brutal shadow-brutal rounded-[2px] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 bg-[#22D3EE] border-b-2 border-[#0A0A0A]">
              <div className="flex items-center gap-2">
                <Smartphone className="w-4 h-4 text-[#0A0A0A]" />
                <h3 className="font-mono text-sm font-bold uppercase text-[#0A0A0A]">
                  INSTALASI PWA LVARSCM
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowPWAHelp(false)}
                className="w-7 h-7 border-2 border-[#0A0A0A] bg-[#FFFFFF] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-5 space-y-3 text-sm text-[#0A0A0A]">
              {pwa.isIOS ? (
                <div className="space-y-2">
                  <p className="font-semibold">
                    Untuk menginstal LvarScm di iPhone / iPad (Safari):
                  </p>
                  <ol className="list-decimal pl-5 space-y-1 text-slate-700">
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
                  <p className="text-slate-700">
                    Pada browser Chrome/Edge desktop maupun Android, klik ikon{' '}
                    <strong>Install App</strong> di bilah alamat browser atau buka menu browser →{' '}
                    <strong>Install LvarScm</strong>.
                  </p>
                </div>
              )}
              <div className="p-3 bg-[#FACC15]/30 border-2 border-[#0A0A0A] font-mono text-xs">
                Status Cache Offline: <strong>AKTIF (localStorage + Service Worker)</strong>
              </div>
              <div className="flex justify-end pt-2">
                <button
                  type="button"
                  onClick={() => setShowPWAHelp(false)}
                  className="px-4 py-2 border-2 border-[#0A0A0A] bg-[#FACC15] font-mono text-xs font-bold uppercase cursor-pointer"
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
