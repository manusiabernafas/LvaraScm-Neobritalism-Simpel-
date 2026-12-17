'use client';

import React, { useState } from 'react';
import { ArrowUpRight, Minimize2, X } from 'lucide-react';

interface WindowFrameProps {
  title: string;
  subtitle?: string;
  variant?: 'white' | 'dark' | 'yellow' | 'cyan';
  children: React.ReactNode;
  className?: string;
  bodyClassName?: string;
  headerRight?: React.ReactNode;
  allowExpand?: boolean;
}

export function WindowFrame({
  title,
  subtitle,
  variant = 'white',
  children,
  className = '',
  bodyClassName = '',
  headerRight,
  allowExpand = true,
}: WindowFrameProps) {
  const [isExpandedModal, setIsExpandedModal] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  const surfaceStyles: Record<NonNullable<WindowFrameProps['variant']>, string> = {
    white: 'bg-[#FFFFFF] text-[#0A0A0A]',
    dark: 'bg-[#0A0A0A] text-[#FFFFFF]',
    yellow: 'bg-[#FACC15] text-[#0A0A0A]',
    cyan: 'bg-[#22D3EE] text-[#0A0A0A]',
  };

  const titleBarStyles: Record<NonNullable<WindowFrameProps['variant']>, string> = {
    white: 'bg-[#FFFFFF] border-b-2 border-[#0A0A0A] text-[#0A0A0A]',
    dark: 'bg-[#141414] border-b-2 border-[#22D3EE] text-[#FFFFFF]',
    yellow: 'bg-[#FACC15] border-b-2 border-[#0A0A0A] text-[#0A0A0A]',
    cyan: 'bg-[#22D3EE] border-b-2 border-[#0A0A0A] text-[#0A0A0A]',
  };

  const iconBorder = variant === 'dark' ? 'border-[#FFFFFF]/60' : 'border-[#0A0A0A]';

  const renderTitleBar = (inModal: boolean) => (
    <div
      className={`flex items-center justify-between gap-3 px-3.5 py-2.5 select-none ${titleBarStyles[variant]}`}
    >
      <div className="flex items-center gap-3 min-w-0">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <button
            type="button"
            onClick={() => (inModal ? setIsExpandedModal(false) : setIsMinimized((prev) => !prev))}
            title={inModal ? 'Tutup jendela' : 'Minimize/Restore jendela'}
            className={`w-3.5 h-3.5 rounded-full border-2 ${iconBorder} flex items-center justify-center hover:bg-[#FACC15] transition-colors`}
          />
          <button
            type="button"
            onClick={() => (inModal ? setIsExpandedModal(false) : setIsExpandedModal(true))}
            title="Perbesar jendela"
            className={`w-3.5 h-3.5 border-2 ${iconBorder} flex items-center justify-center hover:bg-[#22D3EE] transition-colors`}
          />
          <button
            type="button"
            onClick={() => (inModal ? setIsExpandedModal(false) : setIsMinimized(false))}
            title={inModal ? 'Tutup' : 'Reset tampilan'}
            className={`w-3.5 h-3.5 border-2 ${iconBorder} flex items-center justify-center text-[9px] leading-none font-mono font-bold hover:bg-[#EF4444] hover:text-white transition-colors`}
          >
            ×
          </button>
        </div>

        <div className="flex items-center gap-2 min-w-0">
          <h2 className="font-mono text-xs sm:text-sm font-bold uppercase tracking-wider truncate">
            {title}
          </h2>
          {subtitle && (
            <span
              className={`hidden sm:inline font-mono text-[11px] truncate ${
                variant === 'dark' ? 'text-[#22D3EE]' : 'text-[#0B4F6C]'
              }`}
            >
              · {subtitle}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-2 shrink-0">
        {headerRight}
        {allowExpand && (
          <button
            type="button"
            onClick={() => setIsExpandedModal(!inModal)}
            aria-label={inModal ? `Perkecil ${title}` : `Perbesar ${title}`}
            className={`w-7 h-7 border-2 ${
              variant === 'dark'
                ? 'border-[#22D3EE] text-[#22D3EE] hover:bg-[#22D3EE] hover:text-[#0A0A0A]'
                : 'border-[#0A0A0A] bg-[#FFFFFF] text-[#0A0A0A] hover:bg-[#FACC15]'
            } flex items-center justify-center transition-colors cursor-pointer`}
          >
            {inModal ? <Minimize2 className="w-3.5 h-3.5" /> : <ArrowUpRight className="w-3.5 h-3.5" />}
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      <section
        className={`border-brutal shadow-brutal rounded-[2px] overflow-hidden ${surfaceStyles[variant]} ${className}`}
      >
        {renderTitleBar(false)}
        {!isMinimized && <div className={`p-4 sm:p-5 ${bodyClassName}`}>{children}</div>}
      </section>

      {isExpandedModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#0A0A0A]/80 p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <div
            className={`w-full max-w-6xl max-h-[90vh] flex flex-col border-brutal shadow-brutal rounded-[2px] overflow-hidden ${surfaceStyles[variant]}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">{renderTitleBar(true)}</div>
              <button
                type="button"
                onClick={() => setIsExpandedModal(false)}
                className="sr-only"
                aria-label="Tutup dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className={`p-4 sm:p-6 overflow-y-auto ${bodyClassName}`}>{children}</div>
          </div>
        </div>
      )}
    </>
  );
}
