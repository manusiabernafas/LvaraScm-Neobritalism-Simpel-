'use client';

import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { CheckCircle2, X } from 'lucide-react';
import {
  AppTab,
  AuditLogEntry,
  KopSuratConfig,
  POStatus,
  PurchaseOrder,
  Supplier,
  UserAccount,
  UserRole,
} from '@/lib/types';
import {
  INITIAL_AUDIT_LOG,
  INITIAL_KOP_SURAT,
  INITIAL_PURCHASE_ORDERS,
  INITIAL_SUPPLIERS,
  INITIAL_USERS,
  computeSCMMetrics,
} from '@/lib/seed-data';
import { exportToExcel, exportToPDF } from '@/lib/export-reports';
import { usePWA } from '@/hooks/use-pwa';
import { NavbarAndTicker } from './NavbarAndTicker';
import { AuthModal } from './AuthModal';
import { DashboardAndAnalytics } from './DashboardAndAnalytics';
import { PurchaseOrderModule } from './PurchaseOrderModule';
import { SupplierModule } from './SupplierModule';
import { KopSuratModule } from './KopSuratModule';
import { AdminAndAuditModule } from './AdminAndAuditModule';

const STORAGE_KEYS = {
  po: 'lvarscm_purchase_orders_v1',
  suppliers: 'lvarscm_suppliers_v1',
  kop: 'lvarscm_kop_laporan_v1',
  audit: 'lvarscm_audit_log_v1',
  users: 'lvarscm_users_v1',
  currentUserId: 'lvarscm_current_user_id_v1',
};

export function LvarScmWorkspace() {
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');
  const [poStageJump, setPoStageJump] = useState<POStatus | 'ALL'>('ALL');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const [purchaseOrders, setPurchaseOrders] = useState<PurchaseOrder[]>(
    INITIAL_PURCHASE_ORDERS
  );
  const [suppliers, setSuppliers] = useState<Supplier[]>(INITIAL_SUPPLIERS);
  const [kopLaporan, setKopLaporan] = useState<KopSuratConfig>(INITIAL_KOP_SURAT);
  const [auditLog, setAuditLog] = useState<AuditLogEntry[]>(INITIAL_AUDIT_LOG);
  const [users, setUsers] = useState<UserAccount[]>(INITIAL_USERS);
  const [currentUserId, setCurrentUserId] = useState<string>(INITIAL_USERS[0].id);
  const [kopVersion, setKopVersion] = useState(0);

  const hasLoadedStorage = useRef(false);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const pwa = usePWA();

  const notify = useCallback((msg: string) => {
    setToastMessage(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => {
      setToastMessage(null);
    }, 3600);
  }, []);

  // Hydrate state from localStorage safely after mount
  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      try {
        const savedPO = localStorage.getItem(STORAGE_KEYS.po);
        const savedSup = localStorage.getItem(STORAGE_KEYS.suppliers);
        const savedKop = localStorage.getItem(STORAGE_KEYS.kop);
        const savedAudit = localStorage.getItem(STORAGE_KEYS.audit);
        const savedUsers = localStorage.getItem(STORAGE_KEYS.users);
        const savedUserId = localStorage.getItem(STORAGE_KEYS.currentUserId);

        if (savedPO) setPurchaseOrders(JSON.parse(savedPO));
        if (savedSup) setSuppliers(JSON.parse(savedSup));
        if (savedKop) {
          setKopLaporan(JSON.parse(savedKop));
          setKopVersion((v) => v + 1);
        }
        if (savedAudit) setAuditLog(JSON.parse(savedAudit));
        if (savedUsers) setUsers(JSON.parse(savedUsers));
        if (savedUserId) setCurrentUserId(savedUserId);
      } catch {
        // Keep initial seed data if localStorage is unavailable or corrupted
      } finally {
        hasLoadedStorage.current = true;
      }
    });
    return () => {
      active = false;
    };
  }, []);

  // Persist slices whenever they change post-hydration
  useEffect(() => {
    if (!hasLoadedStorage.current) return;
    try {
      localStorage.setItem(STORAGE_KEYS.po, JSON.stringify(purchaseOrders));
    } catch {
      // Ignore quota errors
    }
  }, [purchaseOrders]);

  useEffect(() => {
    if (!hasLoadedStorage.current) return;
    try {
      localStorage.setItem(STORAGE_KEYS.suppliers, JSON.stringify(suppliers));
    } catch {
      // Ignore quota errors
    }
  }, [suppliers]);

  useEffect(() => {
    if (!hasLoadedStorage.current) return;
    try {
      localStorage.setItem(STORAGE_KEYS.kop, JSON.stringify(kopLaporan));
    } catch {
      // Ignore quota errors
    }
  }, [kopLaporan]);

  useEffect(() => {
    if (!hasLoadedStorage.current) return;
    try {
      localStorage.setItem(STORAGE_KEYS.audit, JSON.stringify(auditLog));
    } catch {
      // Ignore quota errors
    }
  }, [auditLog]);

  useEffect(() => {
    if (!hasLoadedStorage.current) return;
    try {
      localStorage.setItem(STORAGE_KEYS.users, JSON.stringify(users));
    } catch {
      // Ignore quota errors
    }
  }, [users]);

  useEffect(() => {
    if (!hasLoadedStorage.current) return;
    try {
      localStorage.setItem(STORAGE_KEYS.currentUserId, currentUserId);
    } catch {
      // Ignore quota errors
    }
  }, [currentUserId]);

  const currentUser = useMemo(() => {
    return (
      users.find((u) => u.id === currentUserId && u.active) ||
      users.find((u) => u.active) ||
      INITIAL_USERS[0]
    );
  }, [users, currentUserId]);

  const metrics = useMemo(
    () => computeSCMMetrics(purchaseOrders, suppliers),
    [purchaseOrders, suppliers]
  );

  const appendAudit = useCallback(
    (action: string, target: string, detail: string, actorOverride?: UserAccount) => {
      const actor = actorOverride || currentUser;
      const entry: AuditLogEntry = {
        id: `aud-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        timestamp: new Date().toISOString(),
        actorName: actor.name,
        actorRole: actor.role,
        actorEmail: actor.email,
        action,
        target,
        detail,
      };
      setAuditLog((prev) => [entry, ...prev]);
    },
    [currentUser]
  );

  const handleQuickSwitchRole = (targetRole: UserRole) => {
    const matched = users.find((u) => u.role === targetRole && u.active);
    if (!matched) {
      notify('Tidak ada akun aktif untuk role tersebut.');
      return;
    }
    setCurrentUserId(matched.id);
    appendAudit(
      'Switch Role',
      matched.email,
      `Beralih sesi cepat ke ${matched.role === 'super_admin' ? 'Super Admin' : 'Admin SCM'}.`,
      matched
    );
    notify(
      `Berhasil beralih ke ${matched.name} (${
        matched.role === 'super_admin' ? 'SUPER ADMIN' : 'ADMIN'
      })`
    );
  };

  const handleLogin = (user: UserAccount) => {
    setCurrentUserId(user.id);
    appendAudit(
      'Login Sistem',
      user.email,
      `Masuk ke sistem sebagai ${user.role === 'super_admin' ? 'Super Admin' : 'Admin SCM'}.`,
      user
    );
    notify(`Selamat datang, ${user.name}`);
  };

  const handleNavigate = (tab: AppTab, stageFilter?: POStatus | 'ALL') => {
    if (stageFilter) setPoStageJump(stageFilter);
    setActiveTab(tab);
  };

  // PO Handlers
  const handleCreatePO = (
    draft: Omit<PurchaseOrder, 'id' | 'poNumber' | 'createdAt'>
  ) => {
    const nextNum = 1051 + purchaseOrders.length;
    const newPO: PurchaseOrder = {
      ...draft,
      id: `po-${Date.now()}`,
      poNumber: `PO-2026-${nextNum}`,
      createdAt: new Date().toISOString(),
    };
    setPurchaseOrders((prev) => [newPO, ...prev]);
    appendAudit(
      'Buat PO Baru',
      newPO.poNumber,
      `PO ke ${newPO.supplierName} senilai Rp ${newPO.totalAmount.toLocaleString('id-ID')} (${newPO.approvalStatus}).`
    );
    notify(`PO ${newPO.poNumber} berhasil diterbitkan.`);
  };

  const handleUpdatePOStatus = (poId: string, status: POStatus) => {
    const target = purchaseOrders.find((p) => p.id === poId);
    if (!target) return;
    setPurchaseOrders((prev) =>
      prev.map((p) =>
        p.id === poId
          ? {
              ...p,
              status,
              isDelayed: status === 'Diterima di Gudang' ? false : p.isDelayed,
            }
          : p
      )
    );
    appendAudit(
      'Update Status PO',
      target.poNumber,
      `Status pengiriman diubah dari "${target.status}" menjadi "${status}".`
    );
    notify(`${target.poNumber} diperbarui ke ${status}.`);
  };

  const handleRecordGoodsReceipt = (
    poId: string,
    receivedMap: Record<string, number>
  ) => {
    const target = purchaseOrders.find((p) => p.id === poId);
    if (!target) return;
    setPurchaseOrders((prev) =>
      prev.map((p) =>
        p.id === poId
          ? {
              ...p,
              status: 'Diterima di Gudang',
              isDelayed: false,
              items: p.items.map((it) => ({
                ...it,
                receivedQty: receivedMap[it.id] ?? it.qty,
              })),
            }
          : p
      )
    );
    appendAudit(
      'Goods Receipt',
      target.poNumber,
      `Penerimaan barang dicatat lengkap di gudang untuk ${target.supplierName}.`
    );
    notify(`Goods Receipt ${target.poNumber} berhasil disimpan.`);
  };

  const handleApprovePO = (poId: string) => {
    if (currentUser.role !== 'super_admin') return;
    const target = purchaseOrders.find((p) => p.id === poId);
    if (!target) return;
    setPurchaseOrders((prev) =>
      prev.map((p) =>
        p.id === poId
          ? {
              ...p,
              approvalStatus: 'Disetujui',
              approvedBy: currentUser.name,
              status: p.status === 'PO Terbit' ? 'Diproses Supplier' : p.status,
            }
          : p
      )
    );
    appendAudit(
      'Approve PO Besar',
      target.poNumber,
      `Menyetujui PO senilai Rp ${target.totalAmount.toLocaleString('id-ID')}.`
    );
    notify(`${target.poNumber} telah disetujui.`);
  };

  const handleRejectPO = (poId: string) => {
    if (currentUser.role !== 'super_admin') return;
    const target = purchaseOrders.find((p) => p.id === poId);
    if (!target) return;
    setPurchaseOrders((prev) =>
      prev.map((p) =>
        p.id === poId
          ? { ...p, approvalStatus: 'Ditolak', approvedBy: currentUser.name }
          : p
      )
    );
    appendAudit(
      'Tolak PO',
      target.poNumber,
      `Menolak PO ${target.poNumber} dari ${target.supplierName}.`
    );
    notify(`${target.poNumber} ditolak.`);
  };

  const handleToggleDelay = (poId: string, isDelayed: boolean, reason: string) => {
    const target = purchaseOrders.find((p) => p.id === poId);
    if (!target) return;
    setPurchaseOrders((prev) =>
      prev.map((p) =>
        p.id === poId ? { ...p, isDelayed, delayReason: reason } : p
      )
    );
    appendAudit(
      isDelayed ? 'Lapor Bottleneck' : 'Selesaikan Bottleneck',
      target.poNumber,
      isDelayed ? reason : 'Kendala pengiriman ditandai selesai.'
    );
    notify(
      isDelayed
        ? `Kendala ${target.poNumber} masuk ke Bottleneck Alert.`
        : `Kendala ${target.poNumber} diselesaikan.`
    );
  };

  const handleDeletePO = (poId: string) => {
    if (currentUser.role !== 'super_admin') return;
    const target = purchaseOrders.find((p) => p.id === poId);
    if (!target) return;
    setPurchaseOrders((prev) => prev.filter((p) => p.id !== poId));
    appendAudit(
      'Hapus PO',
      target.poNumber,
      `Menghapus permanen PO ${target.poNumber} (${target.supplierName}).`
    );
    notify(`${target.poNumber} dihapus.`);
  };

  // Supplier Handlers
  const handleSaveSupplier = (
    data: Omit<Supplier, 'id'>,
    existingId?: string
  ) => {
    if (existingId) {
      setSuppliers((prev) =>
        prev.map((s) => (s.id === existingId ? { ...data, id: existingId } : s))
      );
      appendAudit(
        'Update Pemasok',
        data.code,
        `Memperbarui data vendor ${data.name} (SLA: ${data.slaScore}).`
      );
      notify(`Data pemasok ${data.name} diperbarui.`);
    } else {
      const created: Supplier = { ...data, id: `sup-${Date.now()}` };
      setSuppliers((prev) => [created, ...prev]);
      appendAudit(
        'Tambah Pemasok',
        created.code,
        `Menambahkan pemasok baru ${created.name} (${created.category}).`
      );
      notify(`Pemasok baru ${created.name} ditambahkan.`);
    }
  };

  const handleDeleteSupplier = (id: string) => {
    if (currentUser.role !== 'super_admin') return;
    const target = suppliers.find((s) => s.id === id);
    if (!target) return;
    setSuppliers((prev) => prev.filter((s) => s.id !== id));
    appendAudit(
      'Hapus Pemasok',
      target.code,
      `Menghapus vendor ${target.name} dari direktori master.`
    );
    notify(`Pemasok ${target.name} dihapus.`);
  };

  // Kop Surat Handlers
  const handleSaveKop = (nextKop: KopSuratConfig) => {
    if (currentUser.role !== 'super_admin') return;
    setKopLaporan(nextKop);
    appendAudit(
      'Update Kop & Logo',
      'KopSuratConfig',
      `Memperbarui kop laporan "${nextKop.companyName}" & penandatangan ${nextKop.signerName}.`
    );
    notify('Custom Kop & Logo laporan berhasil disimpan.');
  };

  const handleResetKop = () => {
    if (currentUser.role !== 'super_admin') return;
    setKopLaporan(INITIAL_KOP_SURAT);
    setKopVersion((v) => v + 1);
    appendAudit(
      'Reset Kop Laporan',
      'KopSuratConfig',
      'Mengembalikan Kop & Logo ke konfigurasi bawaan.'
    );
    notify('Kop laporan dikembalikan ke bawaan.');
  };

  // Admin User Handlers
  const handleAddUser = (data: Omit<UserAccount, 'id' | 'createdAt'>) => {
    if (currentUser.role !== 'super_admin') return;
    const newUser: UserAccount = {
      ...data,
      id: `usr-${Date.now()}`,
      createdAt: new Date().toISOString(),
    };
    setUsers((prev) => [...prev, newUser]);
    appendAudit(
      'Tambah Akun User',
      newUser.email,
      `Membuat akun ${newUser.role === 'super_admin' ? 'Super Admin' : 'Admin'} untuk ${newUser.name}.`
    );
    notify(`Akun ${newUser.name} berhasil ditambahkan.`);
  };

  const handleToggleUserActive = (userId: string) => {
    if (currentUser.role !== 'super_admin') return;
    const target = users.find((u) => u.id === userId);
    if (!target || target.id === currentUser.id) return;
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, active: !u.active } : u))
    );
    appendAudit(
      target.active ? 'Nonaktifkan User' : 'Aktifkan User',
      target.email,
      `Status akun ${target.name} diubah menjadi ${target.active ? 'Nonaktif' : 'Aktif'}.`
    );
    notify(`Status akun ${target.name} diperbarui.`);
  };

  const handleDeleteUser = (userId: string) => {
    if (currentUser.role !== 'super_admin') return;
    const target = users.find((u) => u.id === userId);
    if (!target || target.id === currentUser.id) return;
    setUsers((prev) => prev.filter((u) => u.id !== userId));
    appendAudit(
      'Hapus Akun User',
      target.email,
      `Menghapus akun ${target.name}.`
    );
    notify(`Akun ${target.name} dihapus.`);
  };

  const handleResetDemoData = () => {
    if (currentUser.role !== 'super_admin') return;
    setPurchaseOrders(INITIAL_PURCHASE_ORDERS);
    setSuppliers(INITIAL_SUPPLIERS);
    setKopLaporan(INITIAL_KOP_SURAT);
    setKopVersion((v) => v + 1);
    setUsers(INITIAL_USERS);
    setCurrentUserId(INITIAL_USERS[1].id);
    const resetEntry: AuditLogEntry = {
      id: `aud-reset-${Date.now()}`,
      timestamp: new Date().toISOString(),
      actorName: currentUser.name,
      actorRole: currentUser.role,
      actorEmail: currentUser.email,
      action: 'Reset Data Demo',
      target: 'Seluruh Sistem',
      detail: 'Seluruh master data, PO, Kop Surat, dan akun dikembalikan ke data awal.',
    };
    setAuditLog([resetEntry, ...INITIAL_AUDIT_LOG]);
    notify('Seluruh data demo berhasil direset.');
  };

  // Export Handlers
  const handleExportExcel = () => {
    const file = exportToExcel({
      purchaseOrders,
      suppliers,
      metrics,
      kop: kopLaporan,
      auditLog,
      currentUser,
    });
    appendAudit(
      'Export Excel (.xlsx)',
      file,
      `Mengunduh laporan Excel dengan Kop "${kopLaporan.companyName}".`
    );
    notify(`Berhasil export ${file}`);
  };

  const handleExportPDF = () => {
    const file = exportToPDF({
      purchaseOrders,
      suppliers,
      metrics,
      kop: kopLaporan,
      currentUser,
    });
    appendAudit(
      'Export PDF (.pdf)',
      file,
      `Mengunduh laporan PDF berkop "${kopLaporan.companyName}".`
    );
    notify(`Berhasil export ${file}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#0B4F6C]">
      <NavbarAndTicker
        activeTab={activeTab}
        onSelectTab={(tab) => {
          if (tab === 'po') setPoStageJump('ALL');
          setActiveTab(tab);
        }}
        currentUser={currentUser}
        onQuickSwitchRole={handleQuickSwitchRole}
        onOpenLogin={() => setShowAuthModal(true)}
        onExportExcel={handleExportExcel}
        onExportPDF={handleExportPDF}
        metrics={metrics}
        pwa={pwa}
      />

      <main className="flex-1 w-full max-w-[1440px] mx-auto px-4 sm:px-6 py-6 sm:py-8">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
        >
          {(activeTab === 'dashboard' || activeTab === 'analitik') && (
            <DashboardAndAnalytics
              mode={activeTab}
              metrics={metrics}
              purchaseOrders={purchaseOrders}
              suppliers={suppliers}
              currentUser={currentUser}
              onNavigate={handleNavigate}
              onApprovePO={handleApprovePO}
              onExportExcel={handleExportExcel}
              onExportPDF={handleExportPDF}
            />
          )}

          {activeTab === 'po' && (
            <PurchaseOrderModule
              key={poStageJump}
              purchaseOrders={purchaseOrders}
              suppliers={suppliers}
              currentUser={currentUser}
              initialStageFilter={poStageJump}
              onCreatePO={handleCreatePO}
              onUpdatePOStatus={handleUpdatePOStatus}
              onRecordGoodsReceipt={handleRecordGoodsReceipt}
              onApprovePO={handleApprovePO}
              onRejectPO={handleRejectPO}
              onToggleDelay={handleToggleDelay}
              onDeletePO={handleDeletePO}
            />
          )}

          {activeTab === 'vendor' && (
            <SupplierModule
              suppliers={suppliers}
              currentUser={currentUser}
              onSaveSupplier={handleSaveSupplier}
              onDeleteSupplier={handleDeleteSupplier}
            />
          )}

          {activeTab === 'kop' && (
            <KopSuratModule
              key={kopVersion}
              kop={kopLaporan}
              currentUser={currentUser}
              onSaveKop={handleSaveKop}
              onResetKop={handleResetKop}
              onExportPDF={handleExportPDF}
              onExportExcel={handleExportExcel}
              onQuickSwitchRole={handleQuickSwitchRole}
            />
          )}

          {activeTab === 'admin' && (
            <AdminAndAuditModule
              currentUser={currentUser}
              users={users}
              auditLog={auditLog}
              onAddUser={handleAddUser}
              onToggleUserActive={handleToggleUserActive}
              onDeleteUser={handleDeleteUser}
              onResetDemoData={handleResetDemoData}
              onQuickSwitchRole={handleQuickSwitchRole}
            />
          )}
        </motion.div>
      </main>

      {/* Footer in Obsidian Black */}
      <footer className="bg-[#0A0A0A] text-[#FFFFFF] border-t-[3px] border-[#0A0A0A] py-5 px-4 sm:px-6">
        <div className="max-w-[1440px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs font-mono">
          <div className="flex flex-wrap items-center gap-3">
            <span className="font-display text-sm text-[#FACC15]">LvarScm</span>
            <span className="text-slate-400">
              © 2026 {kopLaporan.companyName} · ERP Supply Chain Management
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-4 text-slate-300">
            <span>Penyimpanan Lokal: Aktif</span>
            <button
              type="button"
              onClick={handleExportExcel}
              className="hover:text-[#22D3EE] underline cursor-pointer"
            >
              Unduh Excel (.xlsx)
            </button>
            <button
              type="button"
              onClick={handleExportPDF}
              className="hover:text-[#FACC15] underline cursor-pointer"
            >
              Unduh PDF (.pdf)
            </button>
          </div>
        </div>
      </footer>

      {/* Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#FACC15] text-[#0A0A0A] border-brutal shadow-brutal px-4 py-3 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2 font-mono text-xs font-bold">
            <CheckCircle2 className="w-4 h-4 shrink-0" />
            <span>{toastMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Tutup notifikasi"
            className="p-0.5 border border-[#0A0A0A] bg-[#FFFFFF] cursor-pointer"
          >
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      <AuthModal
        isOpen={showAuthModal}
        onClose={() => setShowAuthModal(false)}
        users={users}
        currentUser={currentUser}
        onLogin={handleLogin}
      />
    </div>
  );
}
