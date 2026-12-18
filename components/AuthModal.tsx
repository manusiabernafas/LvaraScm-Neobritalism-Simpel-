'use client';

import React, { useState } from 'react';
import { KeyRound, ShieldCheck, UserCheck, X } from 'lucide-react';
import { UserAccount } from '@/lib/types';

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  users: UserAccount[];
  currentUser: UserAccount;
  onLogin: (user: UserAccount) => void;
}

export function AuthModal({
  isOpen,
  onClose,
  users,
  currentUser,
  onLogin,
}: AuthModalProps) {
  const [email, setEmail] = useState(currentUser.email);
  const [pin, setPin] = useState('');
  const [error, setError] = useState('');

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    const matched = users.find(
      (u) => u.email.toLowerCase() === email.trim().toLowerCase() && u.pin === pin.trim()
    );
    if (!matched) {
      setError('Email atau PIN tidak cocok. Silakan periksa kembali kredensial demo.');
      return;
    }
    if (!matched.active) {
      setError('Akun ini sedang dinonaktifkan oleh Super Admin.');
      return;
    }
    onLogin(matched);
    setPin('');
    onClose();
  };

  const quickFill = (targetEmail: string, targetPin: string) => {
    setEmail(targetEmail);
    setPin(targetPin);
    setError('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#141416]/60 backdrop-blur-xs p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Login Sistem LvarScm"
    >
      <div className="w-full max-w-md bg-[#FFFFFF] rounded-2xl border border-[#141416]/12 shadow-xl overflow-hidden">
        <div className="flex items-center justify-between px-5 py-4 bg-[#FFF3EB] border-b border-[#FF6B1A]/20">
          <div className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-[#FF6B1A]" />
            <h2 className="font-pixel text-base font-bold text-[#141416]">
              Masuk Akun LvarScm
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal login"
            className="w-8 h-8 rounded-lg bg-[#FFFFFF] border border-[#141416]/12 flex items-center justify-center hover:bg-[#FF6B1A] hover:text-white transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="p-3.5 rounded-xl bg-[#FFF3EB] border border-[#FF6B1A]/25">
            <p className="text-xs font-bold uppercase tracking-wider text-[#FF6B1A] mb-2">
              Kredensial Demo Cepat
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => quickFill('admin@lvarscm.id', '1111')}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#141416]/10 hover:border-[#FF6B1A] transition-colors text-left cursor-pointer"
              >
                <div>
                  <div className="text-xs font-bold text-[#141416]">Admin SCM</div>
                  <div className="text-[11px] font-mono text-[#5C5F66]">PIN: 1111</div>
                </div>
                <UserCheck className="w-4 h-4 text-[#FF6B1A] shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => quickFill('superadmin@lvarscm.id', '9999')}
                className="flex items-center justify-between px-3 py-2.5 rounded-xl bg-[#FFFFFF] border border-[#141416]/10 hover:border-[#FF6B1A] transition-colors text-left cursor-pointer"
              >
                <div>
                  <div className="text-xs font-bold text-[#141416]">Super Admin</div>
                  <div className="text-[11px] font-mono text-[#5C5F66]">PIN: 9999</div>
                </div>
                <ShieldCheck className="w-4 h-4 text-[#FF6B1A] shrink-0" />
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block text-xs font-semibold text-[#141416] mb-1">
                Email Perusahaan
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@lvarscm.id"
                className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 text-sm focus:outline-none focus:border-[#FF6B1A]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#141416] mb-1">
                PIN Akses (4 Digit)
              </label>
              <input
                type="password"
                required
                maxLength={8}
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="••••"
                className="w-full px-3.5 py-2 rounded-xl border border-[#141416]/15 font-mono text-sm tracking-widest focus:outline-none focus:border-[#FF6B1A]"
              />
            </div>

            {error && (
              <div className="p-3 rounded-xl bg-red-50 border border-red-200 text-xs font-medium text-red-700">
                {error}
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 rounded-lg border border-[#141416]/15 bg-[#FFFFFF] text-xs font-semibold text-[#5C5F66] hover:text-[#141416] cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-lg bg-[#FF6B1A] text-[#FFFFFF] text-xs font-semibold hover:bg-[#EA580C] transition-colors cursor-pointer"
              >
                Masuk Sistem
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
