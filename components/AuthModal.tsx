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
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/80 p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Login Sistem LvarScm"
    >
      <div className="w-full max-w-md bg-[#FFFFFF] border-brutal shadow-brutal rounded-[2px] overflow-hidden">
        <div className="flex items-center justify-between px-4 py-3 bg-[#FACC15] border-b-2 border-[#0A0A0A]">
          <div className="flex items-center gap-2">
            <KeyRound className="w-4 h-4 text-[#0A0A0A]" />
            <h2 className="font-mono text-sm font-bold uppercase tracking-wider text-[#0A0A0A]">
              OTENTIKASI USER LVARSCM
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal login"
            className="w-7 h-7 border-2 border-[#0A0A0A] bg-[#FFFFFF] flex items-center justify-center hover:bg-[#0A0A0A] hover:text-[#FFFFFF] transition-colors cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="p-3 bg-[#0B4F6C]/10 border-2 border-[#0A0A0A]">
            <p className="font-mono text-xs font-bold uppercase text-[#0B4F6C] mb-2">
              Kredensial Demo Cepat
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <button
                type="button"
                onClick={() => quickFill('admin@lvarscm.id', '1111')}
                className="flex items-center justify-between px-3 py-2 bg-[#FFFFFF] border-2 border-[#0A0A0A] hover:bg-[#22D3EE] transition-colors text-left cursor-pointer"
              >
                <div>
                  <div className="font-mono text-xs font-bold">ADMIN SCM</div>
                  <div className="text-[11px] text-slate-600">PIN: 1111</div>
                </div>
                <UserCheck className="w-4 h-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => quickFill('superadmin@lvarscm.id', '9999')}
                className="flex items-center justify-between px-3 py-2 bg-[#FFFFFF] border-2 border-[#0A0A0A] hover:bg-[#FACC15] transition-colors text-left cursor-pointer"
              >
                <div>
                  <div className="font-mono text-xs font-bold">SUPER ADMIN</div>
                  <div className="text-[11px] text-slate-600">PIN: 9999</div>
                </div>
                <ShieldCheck className="w-4 h-4 shrink-0" />
              </button>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="space-y-3">
            <div>
              <label className="block font-mono text-xs font-bold uppercase mb-1">
                Email Perusahaan
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="admin@lvarscm.id"
                className="w-full px-3 py-2 border-2 border-[#0A0A0A] font-sans text-sm focus:outline-none focus:bg-[#22D3EE]/15"
              />
            </div>

            <div>
              <label className="block font-mono text-xs font-bold uppercase mb-1">
                PIN Akses (4 Digit)
              </label>
              <input
                type="password"
                required
                maxLength={8}
                value={pin}
                onChange={(e) => setPin(e.target.value)}
                placeholder="••••"
                className="w-full px-3 py-2 border-2 border-[#0A0A0A] font-mono text-sm tracking-widest focus:outline-none focus:bg-[#22D3EE]/15"
              />
            </div>

            {error && (
              <div className="p-2.5 bg-[#EF4444]/15 border-2 border-[#0A0A0A] text-xs font-semibold text-[#991B1B]">
                {error}
              </div>
            )}

            <div className="flex items-center justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2 border-2 border-[#0A0A0A] bg-[#FFFFFF] font-mono text-xs font-bold uppercase hover:bg-slate-100 cursor-pointer"
              >
                Batal
              </button>
              <button
                type="submit"
                className="px-5 py-2 border-2 border-[#0A0A0A] bg-[#FACC15] shadow-brutal-sm font-mono text-xs font-bold uppercase hover:bg-[#22D3EE] transition-colors cursor-pointer"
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
