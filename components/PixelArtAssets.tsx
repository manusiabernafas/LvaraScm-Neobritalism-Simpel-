'use client';

import React from 'react';

export function PixelMascotMini({ className = 'w-7 h-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`pixelated shrink-0 ${className}`}
      aria-hidden="true"
    >
      {/* Outline */}
      <rect x="4" y="1" width="8" height="1" fill="#2B1408" />
      <rect x="3" y="2" width="1" height="1" fill="#2B1408" />
      <rect x="12" y="2" width="1" height="1" fill="#2B1408" />
      <rect x="2" y="3" width="1" height="9" fill="#2B1408" />
      <rect x="13" y="3" width="1" height="9" fill="#2B1408" />
      <rect x="3" y="12" width="1" height="2" fill="#2B1408" />
      <rect x="12" y="12" width="1" height="2" fill="#2B1408" />
      <rect x="4" y="14" width="2" height="1" fill="#2B1408" />
      <rect x="10" y="14" width="2" height="1" fill="#2B1408" />
      <rect x="6" y="13" width="4" height="1" fill="#2B1408" />
      {/* Body */}
      <rect x="4" y="2" width="8" height="1" fill="#FFFFFF" />
      <rect x="3" y="3" width="10" height="9" fill="#FFFFFF" />
      <rect x="4" y="12" width="2" height="2" fill="#FFFFFF" />
      <rect x="10" y="12" width="2" height="2" fill="#FFFFFF" />
      {/* Orange Cap / Crest */}
      <rect x="4" y="2" width="8" height="2" fill="#FF6B1A" />
      <rect x="5" y="4" width="6" height="1" fill="#FFA970" />
      {/* Eyes */}
      <rect x="4" y="6" width="2" height="3" fill="#2B1408" />
      <rect x="10" y="6" width="2" height="3" fill="#2B1408" />
      <rect x="4" y="6" width="1" height="1" fill="#FFFFFF" />
      <rect x="10" y="6" width="1" height="1" fill="#FFFFFF" />
      {/* Blush */}
      <rect x="3" y="9" width="2" height="1" fill="#FFA970" />
      <rect x="11" y="9" width="2" height="1" fill="#FFA970" />
      {/* Smile */}
      <rect x="6" y="10" width="4" height="1" fill="#FF6B1A" />
    </svg>
  );
}

export function PixelSparkleIcon({ className = 'w-5 h-5' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      shapeRendering="crispEdges"
      className={`pixelated shrink-0 ${className}`}
      aria-hidden="true"
    >
      <rect x="7" y="1" width="2" height="14" fill="#FF6B1A" />
      <rect x="1" y="7" width="14" height="2" fill="#FF6B1A" />
      <rect x="5" y="5" width="6" height="6" fill="#FFA970" />
      <rect x="6" y="6" width="4" height="4" fill="#FF6B1A" />
      <rect x="7" y="7" width="2" height="2" fill="#FFFFFF" />
      <rect x="12" y="2" width="2" height="2" fill="#FFA970" />
      <rect x="2" y="12" width="2" height="2" fill="#FFA970" />
    </svg>
  );
}

export function PixelCardIcon({
  kind,
  className = 'w-10 h-10',
}: {
  kind: 'idea' | 'calendar' | 'layers';
  className?: string;
}) {
  if (kind === 'idea') {
    return (
      <svg
        viewBox="0 0 20 20"
        shapeRendering="crispEdges"
        className={`pixelated shrink-0 ${className}`}
        aria-hidden="true"
      >
        <rect x="7" y="2" width="6" height="1" fill="#2B1408" />
        <rect x="5" y="3" width="2" height="1" fill="#2B1408" />
        <rect x="13" y="3" width="2" height="1" fill="#2B1408" />
        <rect x="4" y="4" width="1" height="5" fill="#2B1408" />
        <rect x="15" y="4" width="1" height="5" fill="#2B1408" />
        <rect x="5" y="9" width="2" height="2" fill="#2B1408" />
        <rect x="13" y="9" width="2" height="2" fill="#2B1408" />
        <rect x="7" y="11" width="1" height="3" fill="#2B1408" />
        <rect x="12" y="11" width="1" height="3" fill="#2B1408" />
        <rect x="8" y="14" width="4" height="1" fill="#2B1408" />
        <rect x="8" y="16" width="4" height="1" fill="#2B1408" />
        <rect x="7" y="3" width="6" height="8" fill="#FF6B1A" />
        <rect x="5" y="4" width="2" height="5" fill="#FF6B1A" />
        <rect x="13" y="4" width="2" height="5" fill="#FF6B1A" />
        <rect x="6" y="4" width="4" height="3" fill="#FFA970" />
        <rect x="7" y="5" width="2" height="2" fill="#FFFFFF" />
        <rect x="8" y="11" width="4" height="3" fill="#FFA970" />
        <rect x="2" y="6" width="1" height="2" fill="#FF6B1A" />
        <rect x="17" y="6" width="1" height="2" fill="#FF6B1A" />
      </svg>
    );
  }

  if (kind === 'calendar') {
    return (
      <svg
        viewBox="0 0 20 20"
        shapeRendering="crispEdges"
        className={`pixelated shrink-0 ${className}`}
        aria-hidden="true"
      >
        <rect x="5" y="2" width="2" height="2" fill="#2B1408" />
        <rect x="13" y="2" width="2" height="2" fill="#2B1408" />
        <rect x="3" y="4" width="14" height="1" fill="#2B1408" />
        <rect x="2" y="5" width="1" height="12" fill="#2B1408" />
        <rect x="17" y="5" width="1" height="12" fill="#2B1408" />
        <rect x="3" y="17" width="14" height="1" fill="#2B1408" />
        <rect x="3" y="5" width="14" height="4" fill="#FF6B1A" />
        <rect x="3" y="9" width="14" height="8" fill="#FFFFFF" />
        <rect x="3" y="8" width="14" height="1" fill="#2B1408" />
        <rect x="5" y="11" width="2" height="2" fill="#FFA970" />
        <rect x="9" y="11" width="2" height="2" fill="#FF6B1A" />
        <rect x="13" y="11" width="2" height="2" fill="#FFA970" />
        <rect x="5" y="14" width="2" height="2" fill="#FF6B1A" />
        <rect x="9" y="14" width="2" height="2" fill="#FFA970" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 20 20"
      shapeRendering="crispEdges"
      className={`pixelated shrink-0 ${className}`}
      aria-hidden="true"
    >
      <rect x="4" y="3" width="12" height="1" fill="#2B1408" />
      <rect x="3" y="4" width="1" height="4" fill="#2B1408" />
      <rect x="16" y="4" width="1" height="4" fill="#2B1408" />
      <rect x="4" y="4" width="12" height="4" fill="#FF6B1A" />
      <rect x="5" y="5" width="6" height="1" fill="#FFA970" />
      <rect x="3" y="8" width="14" height="1" fill="#2B1408" />
      <rect x="2" y="9" width="1" height="4" fill="#2B1408" />
      <rect x="17" y="9" width="1" height="4" fill="#2B1408" />
      <rect x="3" y="9" width="14" height="4" fill="#FFA970" />
      <rect x="3" y="13" width="14" height="1" fill="#2B1408" />
      <rect x="4" y="14" width="12" height="3" fill="#FFFFFF" />
      <rect x="3" y="14" width="1" height="3" fill="#2B1408" />
      <rect x="16" y="14" width="1" height="3" fill="#2B1408" />
      <rect x="4" y="17" width="12" height="1" fill="#2B1408" />
      <rect x="6" y="15" width="8" height="1" fill="#FF6B1A" />
    </svg>
  );
}

export function PixelHeroStage() {
  return (
    <div
      className="relative w-full max-w-2xl mx-auto h-36 sm:h-40 flex items-center justify-center select-none pointer-events-none"
      aria-hidden="true"
    >
      {/* Left Floating Pixel Island */}
      <svg
        viewBox="0 0 64 40"
        shapeRendering="crispEdges"
        className="pixelated hidden sm:block w-28 h-20 absolute left-2 top-6 opacity-95"
      >
        {/* Tiny pixel cloud */}
        <rect x="8" y="4" width="14" height="4" fill="#FFA970" opacity="0.45" />
        <rect x="12" y="2" width="6" height="2" fill="#FFA970" opacity="0.45" />
        {/* Island platform */}
        <rect x="6" y="24" width="40" height="4" fill="#2B1408" />
        <rect x="8" y="22" width="36" height="4" fill="#FF6B1A" />
        <rect x="10" y="26" width="32" height="6" fill="#FFA970" />
        <rect x="14" y="32" width="24" height="4" fill="#2B1408" />
        {/* Tiny pixel crate on island */}
        <rect x="16" y="12" width="10" height="10" fill="#2B1408" />
        <rect x="17" y="13" width="8" height="8" fill="#FFF3EB" />
        <rect x="19" y="15" width="4" height="4" fill="#FF6B1A" />
      </svg>

      {/* Center Mascot with Speech Bubble */}
      <div className="relative flex flex-col items-center animate-pixel-float">
        <svg
          viewBox="0 0 64 52"
          shapeRendering="crispEdges"
          className="pixelated w-36 h-28 sm:w-44 sm:h-36"
        >
          {/* Distant soft pixel sparkles */}
          <rect x="6" y="14" width="3" height="3" fill="#FFA970" />
          <rect x="54" y="26" width="3" height="3" fill="#FF6B1A" />
          <rect x="10" y="38" width="2" height="2" fill="#FF6B1A" />

          {/* Speech Bubble with Orange Heart / Box */}
          <rect x="42" y="3" width="16" height="12" fill="#2B1408" />
          <rect x="43" y="4" width="14" height="10" fill="#FFFFFF" />
          <rect x="40" y="13" width="3" height="3" fill="#2B1408" />
          <rect x="41" y="13" width="2" height="2" fill="#FFFFFF" />
          <rect x="46" y="7" width="3" height="3" fill="#FF6B1A" />
          <rect x="51" y="7" width="3" height="3" fill="#FF6B1A" />
          <rect x="47" y="9" width="6" height="3" fill="#FF6B1A" />
          <rect x="49" y="11" width="2" height="2" fill="#FF6B1A" />

          {/* Mascot Outline (#2B1408) */}
          <rect x="22" y="8" width="20" height="2" fill="#2B1408" />
          <rect x="18" y="10" width="4" height="2" fill="#2B1408" />
          <rect x="42" y="10" width="4" height="2" fill="#2B1408" />
          <rect x="16" y="12" width="2" height="24" fill="#2B1408" />
          <rect x="46" y="12" width="2" height="24" fill="#2B1408" />
          <rect x="18" y="36" width="4" height="6" fill="#2B1408" />
          <rect x="42" y="36" width="4" height="6" fill="#2B1408" />
          <rect x="22" y="42" width="6" height="2" fill="#2B1408" />
          <rect x="36" y="42" width="6" height="2" fill="#2B1408" />
          <rect x="28" y="39" width="8" height="3" fill="#2B1408" />

          {/* Mascot White Body */}
          <rect x="22" y="10" width="20" height="2" fill="#FFFFFF" />
          <rect x="18" y="12" width="28" height="24" fill="#FFFFFF" />
          <rect x="22" y="36" width="6" height="6" fill="#FFFFFF" />
          <rect x="36" y="36" width="6" height="6" fill="#FFFFFF" />
          <rect x="28" y="36" width="8" height="3" fill="#FFFFFF" />

          {/* Orange Courier Cap / Crown */}
          <rect x="22" y="10" width="20" height="5" fill="#FF6B1A" />
          <rect x="26" y="6" width="12" height="2" fill="#2B1408" />
          <rect x="26" y="8" width="12" height="2" fill="#FFA970" />
          <rect x="24" y="15" width="16" height="2" fill="#FFA970" />

          {/* Big Cute Eyes */}
          <rect x="22" y="21" width="5" height="7" fill="#2B1408" />
          <rect x="37" y="21" width="5" height="7" fill="#2B1408" />
          <rect x="23" y="22" width="2" height="2" fill="#FFFFFF" />
          <rect x="38" y="22" width="2" height="2" fill="#FFFFFF" />

          {/* Peach Cheeks */}
          <rect x="19" y="28" width="4" height="2" fill="#FFA970" />
          <rect x="41" y="28" width="4" height="2" fill="#FFA970" />

          {/* Smile */}
          <rect x="28" y="30" width="8" height="2" fill="#FF6B1A" />

          {/* Ground shadow */}
          <rect x="20" y="47" width="24" height="3" fill="#FFA970" opacity="0.45" />
        </svg>
      </div>

      {/* Right Floating Pixel Island */}
      <svg
        viewBox="0 0 64 40"
        shapeRendering="crispEdges"
        className="pixelated hidden sm:block w-28 h-20 absolute right-2 top-8 opacity-95"
      >
        <rect x="36" y="2" width="16" height="4" fill="#FFA970" opacity="0.45" />
        <rect x="14" y="24" width="40" height="4" fill="#2B1408" />
        <rect x="16" y="22" width="36" height="4" fill="#FF6B1A" />
        <rect x="18" y="26" width="32" height="6" fill="#FFA970" />
        <rect x="22" y="32" width="24" height="4" fill="#2B1408" />
        {/* Tiny pixel flag / beacon */}
        <rect x="38" y="10" width="2" height="12" fill="#2B1408" />
        <rect x="40" y="10" width="8" height="6" fill="#FF6B1A" />
        <rect x="42" y="12" width="3" height="2" fill="#FFFFFF" />
      </svg>
    </div>
  );
}

export function SteppedPixelDivider() {
  return (
    <div className="w-full overflow-hidden bg-[#FAFAFC] leading-none select-none" aria-hidden="true">
      <svg
        viewBox="0 0 1200 64"
        preserveAspectRatio="none"
        shapeRendering="crispEdges"
        className="pixelated w-full h-10 sm:h-14 block"
      >
        {/* Scattered orange pixels on white canvas */}
        <rect x="90" y="10" width="8" height="8" fill="#FF6B1A" />
        <rect x="230" y="6" width="6" height="6" fill="#FFA970" />
        <rect x="460" y="14" width="8" height="8" fill="#FF6B1A" />
        <rect x="740" y="8" width="6" height="6" fill="#FF6B1A" />
        <rect x="960" y="12" width="8" height="8" fill="#FFA970" />
        <rect x="1110" y="6" width="6" height="6" fill="#FF6B1A" />

        {/* Staircase stepped pixel wave */}
        <path
          d="M0 40 H80 V28 H160 V18 H260 V30 H340 V42 H440 V26 H540 V16 H660 V28 H760 V42 H860 V26 H960 V18 H1060 V32 H1140 V42 H1200 V64 H0 Z"
          fill="#FF6B1A"
        />

        {/* Scattered white pixels inside orange wave */}
        <rect x="180" y="42" width="8" height="8" fill="#FFFFFF" opacity="0.85" />
        <rect x="570" y="34" width="6" height="6" fill="#FFF3EB" />
        <rect x="890" y="46" width="8" height="8" fill="#FFFFFF" opacity="0.85" />
        <rect x="1000" y="36" width="6" height="6" fill="#FFF3EB" />
      </svg>
    </div>
  );
}
