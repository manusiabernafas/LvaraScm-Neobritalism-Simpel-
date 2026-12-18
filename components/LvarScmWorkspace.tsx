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
import { PixelMascotMini } from './PixelArtAssets';

const STORAGE_KEYS = {
  po: 'lvarscm_purchase_orders_v2',
  suppliers: 'lvarscm_suppliers_v2',
  kop: 'lvarscm_kop_laporan_v2',
  audit: 'lvarscm_audit_log_v2',
  users: 'lvarscm_users_v2',
  currentUserId: 'lvarscm_current_user_id_v2',
};

async function syncApi(url: string, method: string, body?: unknown) {
  try {
    await fetch(url, {
      method,
      headers: { 'Content-Type': 'application/json' },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    // Offline fallback: localStorage remains up-to-date
  }
}

export function LvarScmWorkspace() {
  const [activeTab, setActiveTab] = useState<AppTab>('dashboard');
  const [poStageJump, setPoStageJump] = useState<POStatus | 'ALL'>('ALL');
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [dbConnected, setDbConnected] = useState(false);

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

  // Load offline localStorage cache + live SQLite database asynchronously after mount
  useEffect(() => {
    let active = true;

    async function hydrate() {
      try {
        const savedUserId = localStorage.getItem(STORAGE_KEYS.currentUserId);
        if (savedUserId && active) setCurrentUserId(savedUserId);

        const res = await fetch('/api/scm/bootstrap', { cache: 'no-store' });
        if (res.ok) {
          const data = (await res.json()) as {
            users: UserAccount[];
            suppliers: Supplier[];
            purchaseOrders: PurchaseOrder[];
            kopLaporan: KopSuratConfig;
            auditLog: AuditLogEntry[];
          };
          if (!active) return;
          if (data.purchaseOrders) setPurchaseOrders(data.purchaseOrders);
          if (data.suppliers) setSuppliers(data.suppliers);
          if (data.kopLaporan) {
            setKopLaporan(data.kopLaporan);
            setKopVersion((v) => v + 1);
          }
          if (data.auditLog) setAuditLog(data.auditLog);
          if (data.users) setUsers(data.users);
          setDbConnected(true);
          hasLoadedStorage.current = true;
          return;
        }
      } catch {
        // Fallback to offline localStorage snapshot
      }

      if (!active) return;
      try {
        const savedPO = localStorage.getItem(STORAGE_KEYS.po);
        const savedSup = localStorage.getItem(STORAGE_KEYS.suppliers);
        const savedKop = localStorage.getItem(STORAGE_KEYS.kop);
        const savedAudit = localStorage.getItem(STORAGE_KEYS.audit);
        const savedUsers = localStorage.getItem(STORAGE_KEYS.users);

        if (savedPO) setPurchaseOrders(JSON.parse(savedPO));
        if (savedSup) setSuppliers(JSON.parse(savedSup));
        if (savedKop) {
          setKopLaporan(JSON.parse(savedKop));
          setKopVersion((v) => v + 1);
        }
        if (savedAudit) setAuditLog(JSON.parse(savedAudit));
        if (savedUsers) setUsers(JSON.parse(savedUsers));
      } catch {
        // Keep initial seed data
      } finally {
        hasLoadedStorage.current = true;
      }
    }

    hydrate();
    return () => {
      active = false;
    };
  }, []);

  // Persist local offline snapshots whenever slices change post-hydration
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

  const buildAuditEntry = useCallback(
    (action: string, target: string, detail: string, actorOverride?: UserAccount): AuditLogEntry => {
      const actor = actorOverride || currentUser;
      return {
        id: `aud-${Date.now()}-${Math.floor(Math.random() * 1000)}`,
        timestamp: new Date().toISOString(),
        actorName: actor.name,
        actorRole: actor.role,
        actorEmail: actor.email,
        action,
        target,
        detail,
      };
    },
    [currentUser]
  );

  const appendAuditOnly = useCallback(
    (action: string, target: string, detail: string, actorOverride?: UserAccount) => {
      const entry = buildAuditEntry(action, target, detail, actorOverride);
      setAuditLog((prev) => [entry, ...prev]);
      syncApi('/api/scm/audit', 'POST', entry);
    },
    [buildAuditEntry]
  );

  const handleQuickSwitchRole = (targetRole: UserRole) => {
    const matched = users.find((u) => u.role === targetRole && u.active);
    if (!matched) {
      notify('Tidak ada akun aktif untuk role tersebut.');
      return;
    }
    setCurrentUserId(matched.id);
    appendAuditOnly(
      'Switch Role',
      matched.email,
      `Beralih sesi cepat ke ${matched.role === 'super_admin' ? 'Super Admin' : 'Admin SCM'}.`,
      matched
    );
    notify(
      `Berhasil beralih ke ${matched.name} (${
        matched.role === 'super_admin' ? 'Super Admin' : 'Admin'
      })`
    );
  };

  const handleLogin = (user: UserAccount) => {
    setCurrentUserId(user.id);
    appendAuditOnly(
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

  // PO Handlers (SQLite + local state)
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
    const audit = buildAuditEntry(
      'Buat PO Baru',
      newPO.poNumber,
      `PO ke ${newPO.supplierName} senilai Rp ${newPO.totalAmount.toLocaleString('id-ID')} (${newPO.approvalStatus}).`
    );
    setPurchaseOrders((prev) => [newPO, ...prev]);
    setAuditLog((prev) => [audit, ...prev]);
    syncApi('/api/scm/po', 'POST', { po: newPO, audit });
    notify(`PO ${newPO.poNumber} tersimpan ke SQLite.`);
  };

  const handleUpdatePOStatus = (poId: string, status: POStatus) => {
    const target = purchaseOrders.find((p) => p.id === poId);
    if (!target) return;
    const updatedPO: PurchaseOrder = {
      ...target,
      status,
      isDelayed: status === 'Diterima di Gudang' ? false : target.isDelayed,
    };
    const audit = buildAuditEntry(
      'Update Status PO',
      target.poNumber,
      `Status pengiriman diubah dari "${target.status}" menjadi "${status}".`
    );
    setPurchaseOrders((prev) => prev.map((p) => (p.id === poId ? updatedPO : p)));
    setAuditLog((prev) => [audit, ...prev]);
    syncApi(`/api/scm/po/${poId}`, 'PATCH', { po: updatedPO, audit });
    notify(`${target.poNumber} diperbarui ke ${status}.`);
  };

  const handleRecordGoodsReceipt = (
    poId: string,
    receivedMap: Record<string, number>
  ) => {
    const target = purchaseOrders.find((p) => p.id === poId);
    if (!target) return;
    const updatedPO: PurchaseOrder = {
      ...target,
      status: 'Diterima di Gudang',
      isDelayed: false,
      items: target.items.map((it) => ({
        ...it,
        receivedQty: receivedMap[it.id] ?? it.qty,
      })),
    };
    const audit = buildAuditEntry(
      'Goods Receipt',
      target.poNumber,
      `Penerimaan barang dicatat lengkap di gudang untuk ${target.supplierName}.`
    );
    setPurchaseOrders((prev) => prev.map((p) => (p.id === poId ? updatedPO : p)));
    setAuditLog((prev) => [audit, ...prev]);
    syncApi(`/api/scm/po/${poId}`, 'PATCH', { po: updatedPO, audit });
    notify(`Goods Receipt ${target.poNumber} tersimpan ke SQLite.`);
  };

  const handleApprovePO = (poId: string) => {
    if (currentUser.role !== 'super_admin') return;
    const target = purchaseOrders.find((p) => p.id === poId);
    if (!target) return;
    const updatedPO: PurchaseOrder = {
      ...target,
      approvalStatus: 'Disetujui',
      approvedBy: currentUser.name,
      status: target.status === 'PO Terbit' ? 'Diproses Supplier' : target.status,
    };
    const audit = buildAuditEntry(
      'Approve PO Besar',
      target.poNumber,
      `Menyetujui PO senilai Rp ${target.totalAmount.toLocaleString('id-ID')}.`
    );
    setPurchaseOrders((prev) => prev.map((p) => (p.id === poId ? updatedPO : p)));
    setAuditLog((prev) => [audit, ...prev]);
    syncApi(`/api/scm/po/${poId}`, 'PATCH', { po: updatedPO, audit });
    notify(`${target.poNumber} telah disetujui.`);
  };

  const handleRejectPO = (poId: string) => {
    if (currentUser.role !== 'super_admin') return;
    const target = purchaseOrders.find((p) => p.id === poId);
    if (!target) return;
    const updatedPO: PurchaseOrder = {
      ...target,
      approvalStatus: 'Ditolak',
      approvedBy: currentUser.name,
    };
    const audit = buildAuditEntry(
      'Tolak PO',
      target.poNumber,
      `Menolak PO ${target.poNumber} dari ${target.supplierName}.`
    );
    setPurchaseOrders((prev) => prev.map((p) => (p.id === poId ? updatedPO : p)));
    setAuditLog((prev) => [audit, ...prev]);
    syncApi(`/api/scm/po/${poId}`, 'PATCH', { po: updatedPO, audit });
    notify(`${target.poNumber} ditolak.`);
  };

  const handleToggleDelay = (poId: string, isDelayed: boolean, reason: string) => {
    const target = purchaseOrders.find((p) => p.id === poId);
    if (!target) return;
    const updatedPO: PurchaseOrder = { ...target, isDelayed, delayReason: reason };
    const audit = buildAuditEntry(
      isDelayed ? 'Lapor Bottleneck' : 'Selesaikan Bottleneck',
      target.poNumber,
      isDelayed ? reason : 'Kendala pengiriman ditandai selesai.'
    );
    setPurchaseOrders((prev) => prev.map((p) => (p.id === poId ? updatedPO : p)));
    setAuditLog((prev) => [audit, ...prev]);
    syncApi(`/api/scm/po/${poId}`, 'PATCH', { po: updatedPO, audit });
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
    const audit = buildAuditEntry(
      'Hapus PO',
      target.poNumber,
      `Menghapus permanen PO ${target.poNumber} (${target.supplierName}).`
    );
    setPurchaseOrders((prev) => prev.filter((p) => p.id !== poId));
    setAuditLog((prev) => [audit, ...prev]);
    syncApi(`/api/scm/po/${poId}`, 'DELETE', { audit });
    notify(`${target.poNumber} dihapus dari SQLite.`);
  };

  // Supplier Handlers
  const handleSaveSupplier = (
    data: Omit<Supplier, 'id'>,
    existingId?: string
  ) => {
    if (existingId) {
      const updated: Supplier = { ...data, id: existingId };
      const audit = buildAuditEntry(
        'Update Pemasok',
        data.code,
        `Memperbarui data vendor ${data.name} (SLA: ${data.slaScore}).`
      );
      setSuppliers((prev) => prev.map((s) => (s.id === existingId ? updated : s)));
      setAuditLog((prev) => [audit, ...prev]);
      syncApi(`/api/scm/suppliers/${existingId}`, 'PATCH', { supplier: updated, audit });
      notify(`Data pemasok ${data.name} diperbarui.`);
    } else {
      const created: Supplier = { ...data, id: `sup-${Date.now()}` };
      const audit = buildAuditEntry(
        'Tambah Pemasok',
        created.code,
        `Menambahkan pemasok baru ${created.name} (${created.category}).`
      );
      setSuppliers((prev) => [created, ...prev]);
      setAuditLog((prev) => [audit, ...prev]);
      syncApi('/api/scm/suppliers', 'POST', { supplier: created, audit });
      notify(`Pemasok baru ${created.name} tersimpan ke SQLite.`);
    }
  };

  const handleDeleteSupplier = (id: string) => {
    if (currentUser.role !== 'super_admin') return;
    const target = suppliers.find((s) => s.id === id);
    if (!target) return;
    const audit = buildAuditEntry(
      'Hapus Pemasok',
      target.code,
      `Menghapus vendor ${target.name} dari direktori master.`
    );
    setSuppliers((prev) => prev.filter((s) => s.id !== id));
    setAuditLog((prev) => [audit, ...prev]);
    syncApi(`/api/scm/suppliers/${id}`, 'DELETE', { audit });
    notify(`Pemasok ${target.name} dihapus.`);
  };

  // Kop Surat Handlers
  const handleSaveKop = (nextKop: KopSuratConfig) => {
    if (currentUser.role !== 'super_admin') return;
    const audit = buildAuditEntry(
      'Update Kop & Logo',
      'KopSuratConfig',
      `Memperbarui kop laporan "${nextKop.companyName}" & penandatangan ${nextKop.signerName}.`
    );
    setKopLaporan(nextKop);
    setAuditLog((prev) => [audit, ...prev]);
    syncApi('/api/scm/kop', 'PUT', { kop: nextKop, audit });
    notify('Custom Kop & Logo tersimpan ke SQLite.');
  };

  const handleResetKop = () => {
    if (currentUser.role !== 'super_admin') return;
    const audit = buildAuditEntry(
      'Reset Kop Laporan',
      'KopSuratConfig',
      'Mengembalikan Kop & Logo ke konfigurasi bawaan.'
    );
    setKopLaporan(INITIAL_KOP_SURAT);
    setKopVersion((v) => v + 1);
    setAuditLog((prev) => [audit, ...prev]);
    syncApi('/api/scm/kop', 'PUT', { kop: INITIAL_KOP_SURAT, audit });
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
    const audit = buildAuditEntry(
      'Tambah Akun User',
      newUser.email,
      `Membuat akun ${newUser.role === 'super_admin' ? 'Super Admin' : 'Admin'} untuk ${newUser.name}.`
    );
    setUsers((prev) => [...prev, newUser]);
    setAuditLog((prev) => [audit, ...prev]);
    syncApi('/api/scm/users', 'POST', { user: newUser, audit });
    notify(`Akun ${newUser.name} tersimpan ke SQLite.`);
  };

  const handleToggleUserActive = (userId: string) => {
    if (currentUser.role !== 'super_admin') return;
    const target = users.find((u) => u.id === userId);
    if (!target || target.id === currentUser.id) return;
    const nextActive = !target.active;
    const audit = buildAuditEntry(
      target.active ? 'Nonaktifkan User' : 'Aktifkan User',
      target.email,
      `Status akun ${target.name} diubah menjadi ${nextActive ? 'Aktif' : 'Nonaktif'}.`
    );
    setUsers((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, active: nextActive } : u))
    );
    setAuditLog((prev) => [audit, ...prev]);
    syncApi(`/api/scm/users/${userId}`, 'PATCH', { active: nextActive, audit });
    notify(`Status akun ${target.name} diperbarui.`);
  };

  const handleDeleteUser = (userId: string) => {
    if (currentUser.role !== 'super_admin') return;
    const target = users.find((u) => u.id === userId);
    if (!target || target.id === currentUser.id) return;
    const audit = buildAuditEntry(
      'Hapus Akun User',
      target.email,
      `Menghapus akun ${target.name}.`
    );
    setUsers((prev) => prev.filter((u) => u.id !== userId));
    setAuditLog((prev) => [audit, ...prev]);
    syncApi(`/api/scm/users/${userId}`, 'DELETE', { audit });
    notify(`Akun ${target.name} dihapus.`);
  };

  const handleResetDemoData = () => {
    if (currentUser.role !== 'super_admin') return;
    const resetEntry = buildAuditEntry(
      'Reset Data Demo',
      'Seluruh Sistem',
      'Seluruh master data SQLite, PO, Kop Surat, dan akun dikembalikan ke data awal.'
    );
    setPurchaseOrders(INITIAL_PURCHASE_ORDERS);
    setSuppliers(INITIAL_SUPPLIERS);
    setKopLaporan(INITIAL_KOP_SURAT);
    setKopVersion((v) => v + 1);
    setUsers(INITIAL_USERS);
    setCurrentUserId(INITIAL_USERS[1].id);
    setAuditLog([resetEntry, ...INITIAL_AUDIT_LOG]);
    syncApi('/api/scm/reset', 'POST', { audit: resetEntry });
    notify('Database SQLite dan data demo berhasil direset.');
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
    appendAuditOnly(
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
    appendAuditOnly(
      'Export PDF (.pdf)',
      file,
      `Mengunduh laporan PDF berkop "${kopLaporan.companyName}".`
    );
    notify(`Berhasil export ${file}`);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FAFAFC]">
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
        dbConnected={dbConnected}
        pwa={pwa}
      />

      <main className="flex-1 w-full">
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

      {/* Clean Minimalist Footer */}
      <footer className="bg-[#FFFFFF] border-t border-[#141416]/8 py-6 px-4 sm:px-6 mt-8">
        <div className="max-w-[1320px] mx-auto flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#5C5F66]">
          <div className="flex items-center gap-2.5">
            <PixelMascotMini className="w-6 h-6" />
            <span className="font-pixel text-base font-bold text-[#141416]">
              Lvar<span className="text-[#FF6B1A]">Scm</span>
            </span>
            <span>·</span>
            <span>© 2026 {kopLaporan.companyName}</span>
          </div>
          <div className="flex flex-wrap items-center gap-4">
            <span>Database: SQLite (data/lvarscm.db)</span>
            <a
              href="/tampilan-asset"
              className="font-semibold text-[#141416] hover:text-[#FF6B1A] underline"
            >
              Tampilan Asset
            </a>
            <button
              type="button"
              onClick={handleExportExcel}
              className="font-semibold text-[#FF6B1A] hover:underline cursor-pointer"
            >
              Unduh Excel (.xlsx)
            </button>
            <button
              type="button"
              onClick={handleExportPDF}
              className="font-semibold text-[#FF6B1A] hover:underline cursor-pointer"
            >
              Unduh PDF (.pdf)
            </button>
          </div>
        </div>
      </footer>

      {/* Soft Orange Toast Notification */}
      {toastMessage && (
        <div
          role="status"
          className="fixed bottom-5 right-5 z-50 max-w-sm bg-[#141416] text-[#FFFFFF] rounded-xl border border-[#FF6B1A] shadow-lg px-4 py-3 flex items-center justify-between gap-3"
        >
          <div className="flex items-center gap-2 text-xs font-medium">
            <CheckCircle2 className="w-4 h-4 text-[#FF6B1A] shrink-0" />
            <span>{toastMessage}</span>
          </div>
          <button
            type="button"
            onClick={() => setToastMessage(null)}
            aria-label="Tutup notifikasi"
            className="p-1 rounded-md hover:bg-white/10 cursor-pointer"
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
