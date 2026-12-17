'use client';

import React, { useState } from 'react';
import {
  History,
  Lock,
  RotateCcw,
  ShieldCheck,
  Trash2,
  UserPlus,
  Users,
  X,
} from 'lucide-react';
import { WindowFrame } from './WindowFrame';
import { AuditLogEntry, UserAccount, UserRole } from '@/lib/types';
import { formatDateTimeID } from '@/lib/formatters';

interface AdminAndAuditModuleProps {
  currentUser: UserAccount;
  users: UserAccount[];
  auditLog: AuditLogEntry[];
  onAddUser: (user: Omit<UserAccount, 'id' | 'createdAt'>) => void;
  onToggleUserActive: (userId: string) => void;
  onDeleteUser: (userId: string) => void;
  onResetDemoData: () => void;
  onQuickSwitchRole: (role: UserRole) => void;
}

export function AdminAndAuditModule({
  currentUser,
  users,
  auditLog,
  onAddUser,
  onToggleUserActive,
  onDeleteUser,
  onResetDemoData,
  onQuickSwitchRole,
}: AdminAndAuditModuleProps) {
  const [showAddUser, setShowAddUser] = useState(false);
  const [showResetConfirm, setShowResetConfirm] = useState(false);
  const [logSearch, setLogSearch] = useState('');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [pin, setPin] = useState('');
  const [department, setDepartment] = useState('Operasional Supply Chain');
  const [role, setRole] = useState<UserRole>('admin');

  if (currentUser.role !== 'super_admin') {
    return (
      <WindowFrame title="ACCESS_RESTRICTED.SYS" variant="dark">
        <div className="p-6 text-center space-y-4 max-w-lg mx-auto">
          <div className="w-14 h-14 mx-auto border-2 border-[#FACC15] bg-[#FACC15] text-[#0A0A0A] flex items-center justify-center">
            <Lock className="w-7 h-7" />
          </div>
          <h2 className="font-display text-xl text-[#FFFFFF]">
            AKSES KHUSUS SUPER ADMIN
          </h2>
          <p className="text-sm text-slate-300">
            Modul Manajemen Akun, Audit Log sistem, dan Reset Data Demo hanya tersedia untuk akun{' '}
            <strong className="text-[#FACC15]">Super Admin</strong>.
          </p>
          <button
            type="button"
            onClick={() => onQuickSwitchRole('super_admin')}
            className="px-5 py-2.5 bg-[#FACC15] text-[#0A0A0A] border-2 border-[#FFFFFF] font-mono text-xs font-bold uppercase hover:bg-[#22D3EE] cursor-pointer"
          >
            Beralih ke Super Admin (Demo)
          </button>
        </div>
      </WindowFrame>
    );
  }

  const handleCreateUser = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !pin.trim()) return;
    onAddUser({
      name: name.trim(),
      email: email.trim(),
      pin: pin.trim(),
      department: department.trim() || 'Supply Chain',
      role,
      active: true,
    });
    setName('');
    setEmail('');
    setPin('');
    setShowAddUser(false);
  };

  const filteredLogs = auditLog.filter((l) => {
    const q = logSearch.trim().toLowerCase();
    if (!q) return true;
    return (
      l.actorName.toLowerCase().includes(q) ||
      l.action.toLowerCase().includes(q) ||
      l.target.toLowerCase().includes(q) ||
      l.detail.toLowerCase().includes(q)
    );
  });

  return (
    <div className="space-y-6">
      {/* Super Admin Control Bar */}
      <div className="bg-[#0A0A0A] text-[#FFFFFF] border-brutal shadow-brutal p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <ShieldCheck className="w-6 h-6 text-[#FACC15] shrink-0 mt-0.5" />
          <div>
            <div className="font-mono text-xs font-bold uppercase text-[#22D3EE]">
              PANEL KONTROL SUPER ADMIN
            </div>
            <h2 className="font-display text-lg">
              MANAJEMEN USER, AUDIT LOG & PEMULIHAN DATA
            </h2>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowResetConfirm(true)}
          className="inline-flex items-center gap-2 px-4 py-2 bg-[#EF4444] text-[#FFFFFF] border-2 border-[#FFFFFF] font-mono text-xs font-bold uppercase hover:bg-[#FACC15] hover:text-[#0A0A0A] transition-colors shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset Data Demo</span>
        </button>
      </div>

      {/* Manajemen Akun User */}
      <WindowFrame
        title="USER_ACCESS_CONTROL.SYS"
        subtitle={`${users.length} Akun Terdaftar`}
        headerRight={
          <button
            type="button"
            onClick={() => setShowAddUser(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1 bg-[#FACC15] border-2 border-[#0A0A0A] font-mono text-xs font-bold uppercase hover:bg-[#22D3EE] cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Tambah Akun</span>
          </button>
        }
      >
        <div className="overflow-x-auto border-2 border-[#0A0A0A]">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#0B4F6C] text-[#FFFFFF] font-mono text-xs uppercase border-b-2 border-[#0A0A0A]">
                <th className="p-3">Nama & Departemen</th>
                <th className="p-3">Email</th>
                <th className="p-3">PIN</th>
                <th className="p-3">Role</th>
                <th className="p-3">Status</th>
                <th className="p-3 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-[#0A0A0A] text-sm">
              {users.map((u) => {
                const isSelf = u.id === currentUser.id;
                return (
                  <tr key={u.id} className="bg-[#FFFFFF] hover:bg-slate-50">
                    <td className="p-3">
                      <div className="font-semibold text-[#0A0A0A]">{u.name}</div>
                      <div className="text-xs text-slate-600">{u.department}</div>
                    </td>
                    <td className="p-3 font-mono text-xs">{u.email}</td>
                    <td className="p-3 font-mono text-xs font-bold">{u.pin}</td>
                    <td className="p-3 font-mono text-xs font-bold">
                      <span
                        className={
                          u.role === 'super_admin' ? 'text-[#0B4F6C]' : 'text-[#0A0A0A]'
                        }
                      >
                        {u.role === 'super_admin' ? 'SUPER ADMIN' : 'ADMIN SCM'}
                      </span>
                    </td>
                    <td className="p-3 font-mono text-xs font-bold">
                      <span className={u.active ? 'text-[#0B4F6C]' : 'text-[#DC2626]'}>
                        {u.active ? 'AKTIF' : 'NONAKTIF'}
                      </span>
                    </td>
                    <td className="p-3 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={isSelf}
                          onClick={() => onToggleUserActive(u.id)}
                          className="px-2.5 py-1 border-2 border-[#0A0A0A] bg-[#FFFFFF] font-mono text-[11px] font-bold uppercase hover:bg-[#FACC15] disabled:opacity-40 cursor-pointer"
                        >
                          {u.active ? 'Nonaktifkan' : 'Aktifkan'}
                        </button>
                        {!isSelf && (
                          <button
                            type="button"
                            onClick={() => onDeleteUser(u.id)}
                            aria-label={`Hapus ${u.name}`}
                            className="p-1.5 border-2 border-[#0A0A0A] text-[#DC2626] hover:bg-[#DC2626] hover:text-[#FFFFFF] cursor-pointer"
                          >
                            <Trash2 className="w-3.5 h-3.5" />
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </WindowFrame>

      {/* Audit Log */}
      <WindowFrame
        title="AUDIT_LOG_TRAIL.LOG"
        subtitle={`${filteredLogs.length} Catatan Aktivitas`}
        headerRight={
          <div className="flex items-center gap-2 font-mono text-xs text-[#0B4F6C]">
            <History className="w-4 h-4" />
            <span>Terekam Real-Time</span>
          </div>
        }
      >
        <div className="mb-4">
          <input
            type="text"
            value={logSearch}
            onChange={(e) => setLogSearch(e.target.value)}
            placeholder="Filter audit log berdasarkan aktor, aksi, atau kode target..."
            className="w-full max-w-md px-3 py-2 border-2 border-[#0A0A0A] text-sm"
          />
        </div>

        <div className="overflow-x-auto border-2 border-[#0A0A0A] max-h-96 overflow-y-auto">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-[#0A0A0A] text-[#FACC15] font-mono text-xs uppercase">
              <tr>
                <th className="p-3 whitespace-nowrap">Waktu</th>
                <th className="p-3 whitespace-nowrap">Aktor</th>
                <th className="p-3 whitespace-nowrap">Aktivitas</th>
                <th className="p-3 whitespace-nowrap">Target</th>
                <th className="p-3">Detail Perubahan</th>
              </tr>
            </thead>
            <tbody className="divide-y border-[#0A0A0A] text-xs">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="bg-[#FFFFFF] hover:bg-slate-50">
                  <td className="p-3 font-mono whitespace-nowrap text-slate-600">
                    {formatDateTimeID(log.timestamp)}
                  </td>
                  <td className="p-3 whitespace-nowrap">
                    <div className="font-semibold text-[#0A0A0A]">{log.actorName}</div>
                    <div className="font-mono text-[10px] text-[#0B4F6C]">
                      {log.actorRole === 'super_admin' ? 'SUPER ADMIN' : 'ADMIN'}
                    </div>
                  </td>
                  <td className="p-3 font-mono font-bold whitespace-nowrap">{log.action}</td>
                  <td className="p-3 font-mono text-[#0B4F6C] whitespace-nowrap">{log.target}</td>
                  <td className="p-3 text-slate-700">{log.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </WindowFrame>

      {/* Modal Tambah User */}
      {showAddUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Tambah Akun User Baru"
        >
          <div className="w-full max-w-md bg-[#FFFFFF] border-brutal shadow-brutal rounded-[2px] overflow-hidden">
            <div className="flex items-center justify-between px-4 py-3 bg-[#FACC15] border-b-2 border-[#0A0A0A]">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4" />
                <h3 className="font-mono text-sm font-bold uppercase">
                  TAMBAH AKUN ADMIN / SUPER ADMIN
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddUser(false)}
                className="w-7 h-7 border-2 border-[#0A0A0A] bg-[#FFFFFF] flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="p-5 space-y-3">
              <div>
                <label className="block font-mono text-xs font-bold uppercase mb-1">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3 py-2 border-2 border-[#0A0A0A] text-sm"
                />
              </div>
              <div>
                <label className="block font-mono text-xs font-bold uppercase mb-1">
                  Email Login
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@lvarscm.id"
                  className="w-full px-3 py-2 border-2 border-[#0A0A0A] text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block font-mono text-xs font-bold uppercase mb-1">
                    PIN (4 Digit)
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={8}
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    placeholder="3333"
                    className="w-full px-3 py-2 border-2 border-[#0A0A0A] font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="block font-mono text-xs font-bold uppercase mb-1">
                    Role Akses
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as UserRole)}
                    className="w-full px-3 py-2 border-2 border-[#0A0A0A] text-sm bg-[#FFFFFF]"
                  >
                    <option value="admin">Admin SCM</option>
                    <option value="super_admin">Super Admin</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block font-mono text-xs font-bold uppercase mb-1">
                  Departemen
                </label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full px-3 py-2 border-2 border-[#0A0A0A] text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddUser(false)}
                  className="px-4 py-2 border-2 border-[#0A0A0A] font-mono text-xs font-bold uppercase cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 border-2 border-[#0A0A0A] bg-[#FACC15] font-mono text-xs font-bold uppercase cursor-pointer"
                >
                  Simpan Akun
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Modal Konfirmasi Reset Data Demo */}
      {showResetConfirm && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/80 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Konfirmasi Reset Data Demo"
        >
          <div className="w-full max-w-md bg-[#FFFFFF] border-brutal shadow-brutal rounded-[2px] overflow-hidden">
            <div className="px-4 py-3 bg-[#EF4444] text-[#FFFFFF] border-b-2 border-[#0A0A0A] font-mono text-sm font-bold uppercase">
              KONFIRMASI RESET DATA DEMO
            </div>
            <div className="p-5 space-y-4">
              <p className="text-sm text-slate-800">
                Seluruh Purchase Order, Pemasok, Kop & Logo, User tambahan, dan Audit Log akan
                dikembalikan ke data contoh awal. Tindakan ini tidak dapat dibatalkan.
              </p>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowResetConfirm(false)}
                  className="px-4 py-2 border-2 border-[#0A0A0A] font-mono text-xs font-bold uppercase cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResetDemoData();
                    setShowResetConfirm(false);
                  }}
                  className="px-4 py-2 border-2 border-[#0A0A0A] bg-[#EF4444] text-[#FFFFFF] font-mono text-xs font-bold uppercase cursor-pointer"
                >
                  Ya, Reset Semua Data
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
