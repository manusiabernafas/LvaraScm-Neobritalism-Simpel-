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
      <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-10">
        <WindowFrame title="Akses Terbatas" variant="dark">
          <div className="p-6 text-center space-y-4 max-w-lg mx-auto">
            <div className="w-14 h-14 mx-auto rounded-2xl bg-[#FF6B1A] text-[#FFFFFF] flex items-center justify-center">
              <Lock className="w-7 h-7" />
            </div>
            <h2 className="font-pixel text-2xl text-[#FFFFFF]">
              Akses Khusus Super Admin
            </h2>
            <p className="text-sm text-slate-300">
              Modul Manajemen Akun, Audit Log sistem, dan Reset Data Demo SQLite hanya tersedia
              untuk akun <strong className="text-[#FFA970]">Super Admin</strong>.
            </p>
            <button
              type="button"
              onClick={() => onQuickSwitchRole('super_admin')}
              className="px-5 py-2.5 rounded-lg bg-[#FF6B1A] text-[#FFFFFF] text-xs font-semibold hover:bg-[#EA580C] cursor-pointer"
            >
              Beralih ke Super Admin (Demo)
            </button>
          </div>
        </WindowFrame>
      </div>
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
    <div className="max-w-[1320px] mx-auto px-4 sm:px-6 py-8 space-y-6">
      {/* Super Admin Header Banner */}
      <div className="rounded-2xl bg-[#141416] text-[#FFFFFF] p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-start gap-3">
          <div className="p-2.5 rounded-xl bg-[#FF6B1A] text-[#FFFFFF] shrink-0">
            <ShieldCheck className="w-5 h-5" />
          </div>
          <div>
            <div className="text-xs font-bold uppercase tracking-wider text-[#FFA970]">
              Panel Kontrol Super Admin · SQLite Database
            </div>
            <h1 className="font-pixel text-2xl text-[#FFFFFF] mt-0.5">
              Manajemen User, Audit Log &amp; Reset Demo
            </h1>
          </div>
        </div>
        <button
          type="button"
          onClick={() => setShowResetConfirm(true)}
          className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-red-600 text-[#FFFFFF] text-xs font-semibold hover:bg-red-700 transition-colors shrink-0 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" />
          <span>Reset Data Demo</span>
        </button>
      </div>

      {/* Manajemen Akun User */}
      <WindowFrame
        title="Daftar Akun Pengguna"
        subtitle={`${users.length} Akun Terdaftar di SQLite`}
        headerRight={
          <button
            type="button"
            onClick={() => setShowAddUser(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#FF6B1A] text-[#FFFFFF] text-xs font-semibold hover:bg-[#EA580C] cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            <span>Tambah Akun</span>
          </button>
        }
      >
        <div className="overflow-x-auto rounded-xl border border-[#141416]/10">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-[#FFF3EB] text-[#141416] text-xs font-bold border-b border-[#FF6B1A]/20">
                <th className="p-3.5">Nama &amp; Departemen</th>
                <th className="p-3.5">Email</th>
                <th className="p-3.5">PIN</th>
                <th className="p-3.5">Role</th>
                <th className="p-3.5">Status</th>
                <th className="p-3.5 text-right">Aksi</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#141416]/8 text-sm">
              {users.map((u) => {
                const isSelf = u.id === currentUser.id;
                return (
                  <tr key={u.id} className="bg-[#FFFFFF] hover:bg-[#FFF3EB]/45">
                    <td className="p-3.5">
                      <div className="font-semibold text-[#141416]">{u.name}</div>
                      <div className="text-xs text-[#5C5F66]">{u.department}</div>
                    </td>
                    <td className="p-3.5 font-mono text-xs">{u.email}</td>
                    <td className="p-3.5 font-mono text-xs font-bold">{u.pin}</td>
                    <td className="p-3.5 text-xs font-bold">
                      <span
                        className={
                          u.role === 'super_admin' ? 'text-[#FF6B1A]' : 'text-[#141416]'
                        }
                      >
                        {u.role === 'super_admin' ? 'Super Admin' : 'Admin SCM'}
                      </span>
                    </td>
                    <td className="p-3.5 text-xs font-bold">
                      <span className={u.active ? 'text-[#FF6B1A]' : 'text-red-600'}>
                        {u.active ? 'Aktif' : 'Nonaktif'}
                      </span>
                    </td>
                    <td className="p-3.5 text-right whitespace-nowrap">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          type="button"
                          disabled={isSelf}
                          onClick={() => onToggleUserActive(u.id)}
                          className="px-3 py-1 rounded-lg border border-[#141416]/15 bg-[#FFFFFF] text-xs font-semibold hover:border-[#FF6B1A] hover:text-[#FF6B1A] disabled:opacity-40 cursor-pointer"
                        >
                          {u.active ? 'Nonaktifkan' : 'Aktifkan'}
                        </button>
                        {!isSelf && (
                          <button
                            type="button"
                            onClick={() => onDeleteUser(u.id)}
                            aria-label={`Hapus ${u.name}`}
                            className="p-1.5 rounded-lg border border-[#141416]/15 text-red-600 hover:bg-red-600 hover:text-[#FFFFFF] cursor-pointer"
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
        title="Audit Log Aktivitas Sistem"
        subtitle={`${filteredLogs.length} Catatan Aktivitas`}
        headerRight={
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#FF6B1A]">
            <History className="w-4 h-4" />
            <span>Tersimpan di SQLite</span>
          </div>
        }
      >
        <div className="mb-4">
          <input
            type="text"
            value={logSearch}
            onChange={(e) => setLogSearch(e.target.value)}
            placeholder="Filter audit log berdasarkan aktor, aksi, atau kode target..."
            className="w-full max-w-md px-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm focus:outline-none focus:border-[#FF6B1A]"
          />
        </div>

        <div className="overflow-x-auto rounded-xl border border-[#141416]/10 max-h-96 overflow-y-auto">
          <table className="w-full text-left border-collapse">
            <thead className="sticky top-0 bg-[#FFF3EB] text-[#141416] text-xs font-bold border-b border-[#FF6B1A]/20">
              <tr>
                <th className="p-3 whitespace-nowrap">Waktu</th>
                <th className="p-3 whitespace-nowrap">Aktor</th>
                <th className="p-3 whitespace-nowrap">Aktivitas</th>
                <th className="p-3 whitespace-nowrap">Target</th>
                <th className="p-3">Detail Perubahan</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[#141416]/8 text-xs">
              {filteredLogs.map((log) => (
                <tr key={log.id} className="bg-[#FFFFFF] hover:bg-[#FFF3EB]/35">
                  <td className="p-3 font-mono whitespace-nowrap text-[#5C5F66]">
                    {formatDateTimeID(log.timestamp)}
                  </td>
                  <td className="p-3 whitespace-nowrap">
                    <div className="font-semibold text-[#141416]">{log.actorName}</div>
                    <div className="text-[10px] font-semibold text-[#FF6B1A]">
                      {log.actorRole === 'super_admin' ? 'Super Admin' : 'Admin'}
                    </div>
                  </td>
                  <td className="p-3 font-semibold whitespace-nowrap">{log.action}</td>
                  <td className="p-3 font-mono text-[#FF6B1A] whitespace-nowrap">{log.target}</td>
                  <td className="p-3 text-[#5C5F66]">{log.detail}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </WindowFrame>

      {/* Modal Tambah User */}
      {showAddUser && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141416]/65 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Tambah Akun User Baru"
        >
          <div className="w-full max-w-md bg-[#FFFFFF] rounded-2xl border border-[#141416]/12 shadow-xl overflow-hidden">
            <div className="flex items-center justify-between px-5 py-4 bg-[#FFF3EB] border-b border-[#FF6B1A]/20">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-[#FF6B1A]" />
                <h3 className="font-pixel text-base font-bold text-[#141416]">
                  Tambah Akun Admin / Super Admin
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setShowAddUser(false)}
                className="w-8 h-8 rounded-lg bg-[#FFFFFF] border border-[#141416]/12 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleCreateUser} className="p-5 space-y-3">
              <div>
                <label className="block text-xs font-semibold text-[#141416] mb-1">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  required
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#141416] mb-1">
                  Email Login
                </label>
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="nama@lvarscm.id"
                  className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm"
                />
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
                    PIN (4 Digit)
                  </label>
                  <input
                    type="text"
                    required
                    maxLength={8}
                    value={pin}
                    onChange={(e) => setPin(e.target.value)}
                    placeholder="3333"
                    className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 font-mono text-sm"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#141416] mb-1">
                    Role Akses
                  </label>
                  <select
                    value={role}
                    onChange={(e) => setRole(e.target.value as UserRole)}
                    className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm bg-[#FFFFFF]"
                  >
                    <option value="admin">Admin SCM</option>
                    <option value="super_admin">Super Admin</option>
                  </select>
                </div>
              </div>
              <div>
                <label className="block text-xs font-semibold text-[#141416] mb-1">
                  Departemen
                </label>
                <input
                  type="text"
                  value={department}
                  onChange={(e) => setDepartment(e.target.value)}
                  className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm"
                />
              </div>

              <div className="flex justify-end gap-2 pt-2">
                <button
                  type="button"
                  onClick={() => setShowAddUser(false)}
                  className="px-4 py-2 rounded-lg border border-[#141416]/15 text-xs font-semibold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 rounded-lg bg-[#FF6B1A] text-[#FFFFFF] text-xs font-semibold hover:bg-[#EA580C] cursor-pointer"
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
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141416]/65 backdrop-blur-xs p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Konfirmasi Reset Data Demo"
        >
          <div className="w-full max-w-md bg-[#FFFFFF] rounded-2xl border border-[#141416]/12 shadow-xl overflow-hidden">
            <div className="px-5 py-4 bg-red-600 text-[#FFFFFF] font-pixel text-base font-bold">
              Konfirmasi Reset Database SQLite
            </div>
            <div className="p-5 space-y-4">
              <p className="text-sm text-[#5C5F66]">
                Seluruh Purchase Order, Pemasok, Kop &amp; Logo, User tambahan, dan Audit Log di
                database SQLite (<code className="font-mono text-xs">data/lvarscm.db</code>) akan
                dikembalikan ke data contoh awal.
              </p>
              <div className="flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowResetConfirm(false)}
                  className="px-4 py-2 rounded-lg border border-[#141416]/15 text-xs font-semibold cursor-pointer"
                >
                  Batal
                </button>
                <button
                  type="button"
                  onClick={() => {
                    onResetDemoData();
                    setShowResetConfirm(false);
                  }}
                  className="px-4 py-2 rounded-lg bg-red-600 text-[#FFFFFF] text-xs font-semibold hover:bg-red-700 cursor-pointer"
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
