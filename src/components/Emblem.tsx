import React from 'react';

export function WoodsideTreeMark({ className = 'w-10 h-10' }: { className?: string }) {
  return (
    <svg viewBox="0 0 120 120" fill="none" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="whGold" x1="0" y1="0" x2="120" y2="120" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8C6A2F" />
          <stop offset="45%" stopColor="#E8CF8F" />
          <stop offset="100%" stopColor="#C9A24B" />
        </linearGradient>
      </defs>
      {/* Botanical Canopy Tree */}
      <path
        d="M60 90V48M60 66L45 52M60 58L74 45M60 50L52 36"
        stroke="url(#whGold)"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <path
        d="M32 54C26 49 26 39 34 35C35 26 44 21 52 24C57 17 68 17 73 24C81 22 89 28 89 37C96 42 95 52 87 56"
        stroke="url(#whGold)"
        strokeWidth="2.1"
        strokeLinecap="round"
      />
      <path
        d="M39 46C43 40 50 40 54 44M66 43C71 39 78 40 82 46"
        stroke="url(#whGold)"
        strokeWidth="1.5"
        strokeLinecap="round"
        opacity="0.75"
      />
      {/* Architectural Houses Sheltered Beneath */}
      <path
        d="M28 88V72L38 64L48 72V88M72 88V72L82 64L92 72V88"
        stroke="url(#whGold)"
        strokeWidth="1.8"
        strokeLinejoin="round"
      />
      <path d="M51 88V76L60 69L69 76V88" stroke="url(#whGold)" strokeWidth="1.8" strokeLinejoin="round" />
      <path d="M20 88H100" stroke="url(#whGold)" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

export function WoodsideArchCrest() {
  return (
    <div className="relative mx-auto w-[238px] sm:w-[264px] select-none">
      {/* Outer Architectural Double Arch Hairline */}
      <div className="rounded-t-[136px] rounded-b-md border border-[#C9A24B]/25 p-2 bg-[#1C060C]/45 backdrop-blur-sm shadow-[0_24px_80px_rgba(0,0,0,0.65)]">
        <div
          className="rounded-t-[124px] rounded-b-sm border border-[#C9A24B]/45 px-5 pt-7 pb-5 text-center relative overflow-hidden"
          style={{
            background:
              'radial-gradient(95% 75% at 50% 18%, rgba(165, 28, 48, 0.72) 0%, rgba(74, 14, 24, 0.92) 55%, rgba(20, 4, 9, 0.98) 100%)',
          }}
        >
          <div className="mx-auto w-14 h-14 rounded-full border border-[#C9A24B]/40 flex items-center justify-center bg-[#140409]/45 mb-3 shadow-[0_0_24px_rgba(201,162,75,0.2)]">
            <WoodsideTreeMark className="w-10 h-10" />
          </div>

          <p className="text-[9px] tracking-[0.42em] uppercase text-[#E8CF8F]/80 mb-1">Atelier · Gurugram</p>
          <p className="font-display text-lg tracking-[0.16em] uppercase gold-text font-semibold leading-tight">
            Woodside
          </p>
          <p className="font-display text-xs tracking-[0.34em] uppercase text-[#F3EAD8]/90 mt-0.5">
            Habitat
          </p>

          <div className="my-2.5 flex items-center justify-center gap-3">
            <span className="h-px w-8 bg-[#C9A24B]/45" />
            <span className="text-[10px] tracking-[0.34em] text-[#E8CF8F]">EST. 2010</span>
            <span className="h-px w-8 bg-[#C9A24B]/45" />
          </div>

          <p className="text-[9.5px] leading-relaxed text-[#F3EAD8]/75 tracking-wide">
            Bespoke Furniture, Modular Kitchens &amp; Interiors
          </p>

          <div className="mt-3.5 pt-2.5 border-t border-[#C9A24B]/25 grid grid-cols-7 gap-1 text-[8px] tracking-wider uppercase text-[#C9A24B]/75">
            <span title="Modular Kitchens">KTC</span>
            <span title="Wardrobes">WRD</span>
            <span title="Sofas">SOF</span>
            <span title="Beds">BED</span>
            <span title="Dining">DIN</span>
            <span title="Chairs">CHR</span>
            <span title="Curtains">DRP</span>
          </div>
        </div>
      </div>
    </div>
  );
}
