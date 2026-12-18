'use client';

import React, { useState } from 'react';
import { Maximize2, Minimize2, X } from 'lucide-react';

interface WindowFrameProps {
  title: string;
  subtitle?: string;
  variant?: 'white' | 'dark' | 'peach' | 'orange';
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

  const surfaceStyles: Record<NonNullable<WindowFrameProps['variant']>, string> = {
    white: 'bg-[#FFFFFF] text-[#141416] border border-[#141416]/10 shadow-soft-card',
    dark: 'bg-[#141416] text-[#FFFFFF] border border-[#2B1408] shadow-soft-card',
    peach: 'bg-[#FFF3EB] text-[#141416] border border-[#FF6B1A]/25 shadow-soft-card',
    orange: 'bg-[#FF6B1A] text-[#FFFFFF] border border-[#FF6B1A] shadow-soft-card',
  };

  const headerDivider =
    variant === 'dark'
      ? 'border-b border-white/10'
      : variant === 'orange'
        ? 'border-b border-white/20'
        : 'border-b border-[#141416]/8';

  const renderHeader = (inModal: boolean) => (
    <div className={`flex items-center justify-between gap-3 px-5 py-3.5 ${headerDivider}`}>
      <div className="flex items-center gap-2.5 min-w-0">
        <span
          className={`w-2.5 h-2.5 rounded-[2px] shrink-0 ${
            variant === 'orange' ? 'bg-[#FFFFFF]' : 'bg-[#FF6B1A]'
          }`}
          aria-hidden="true"
        />
        <div className="min-w-0 flex items-baseline gap-2">
          <h2 className="font-sans text-sm sm:text-base font-bold tracking-tight truncate">
            {title}
          </h2>
          {subtitle && (
            <span
              className={`hidden sm:inline text-xs truncate ${
                variant === 'dark'
                  ? 'text-[#FFA970]'
                  : variant === 'orange'
                    ? 'text-white/85'
                    : 'text-[#5C5F66]'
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
            className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors cursor-pointer ${
              variant === 'dark'
                ? 'bg-white/10 text-[#FFA970] hover:bg-[#FF6B1A] hover:text-white'
                : variant === 'orange'
                  ? 'bg-white/15 text-white hover:bg-white hover:text-[#FF6B1A]'
                  : 'bg-[#FFF3EB] text-[#FF6B1A] hover:bg-[#FF6B1A] hover:text-white'
            }`}
          >
            {inModal ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        )}
      </div>
    </div>
  );

  return (
    <>
      <section className={`rounded-2xl overflow-hidden ${surfaceStyles[variant]} ${className}`}>
        {renderHeader(false)}
        <div className={`p-5 ${bodyClassName}`}>{children}</div>
      </section>

      {isExpandedModal && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141416]/70 backdrop-blur-xs p-3 sm:p-6"
          role="dialog"
          aria-modal="true"
          aria-label={title}
        >
          <div
            className={`w-full max-w-6xl max-h-[90vh] flex flex-col rounded-2xl overflow-hidden ${surfaceStyles[variant]}`}
          >
            <div className="flex items-center justify-between">
              <div className="flex-1">{renderHeader(true)}</div>
              <button
                type="button"
                onClick={() => setIsExpandedModal(false)}
                className="sr-only"
                aria-label="Tutup dialog"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className={`p-5 sm:p-6 overflow-y-auto ${bodyClassName}`}>{children}</div>
          </div>
        </div>
      )}
    </>
  );
}
