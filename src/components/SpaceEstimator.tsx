import React, { useMemo, useState } from 'react';
import { ArrowRight, Calculator, Check, Sparkles } from 'lucide-react';
import type { EstimatorSummary } from '../types';

interface SpaceEstimatorProps {
  onApplyEstimate: (summary: EstimatorSummary) => void;
}

const SPACE_TYPES = [
  { id: 'Modular Kitchen', baseRate: 2650, defaultSqft: 140, unit: 'sq. ft.', timeline: '35–45 Days' },
  { id: 'Walk-In & Wardrobes', baseRate: 2150, defaultSqft: 160, unit: 'sq. ft.', timeline: '25–35 Days' },
  { id: 'Full 3BHK / 4BHK Turnkey', baseRate: 2450, defaultSqft: 1450, unit: 'sq. ft.', timeline: '60–75 Days' },
  { id: 'Living & Dining Furniture Suite', baseRate: 1850, defaultSqft: 240, unit: 'sq. ft.', timeline: '21–28 Days' },
];

const CORE_GRADES = [
  { name: 'Action Tesa HDHMR Moisture-Shield', mult: 1.0 },
  { name: 'CenturyPly Club Prime BWP Marine Ply', mult: 1.16 },
];

const FINISH_TIERS = [
  { name: 'Merino / Royale Touche Designer Laminate', mult: 1.0 },
  { name: 'Sirca / ICA Italian Satin PU Lacquer', mult: 1.24 },
  { name: 'Fenix NTM Nanotech + Fluted Walnut Veneer', mult: 1.42 },
];

const HARDWARE_TIERS = [
  { name: 'Hettich Germany Soft-Close Suite', mult: 1.0 },
  { name: 'Grass Austria Concealed Luxury Motion', mult: 1.12 },
];

export function SpaceEstimator({ onApplyEstimate }: SpaceEstimatorProps) {
  const [spaceIdx, setSpaceIdx] = useState(0);
  const [areaSqft, setAreaSqft] = useState(SPACE_TYPES[0].defaultSqft);
  const [coreIdx, setCoreIdx] = useState(1);
  const [finishIdx, setFinishIdx] = useState(1);
  const [hardwareIdx, setHardwareIdx] = useState(0);
  const [includeCurtains, setIncludeCurtains] = useState(true);

  const selectedSpace = SPACE_TYPES[spaceIdx];

  const calc = useMemo<EstimatorSummary>(() => {
    const core = CORE_GRADES[coreIdx];
    const finish = FINISH_TIERS[finishIdx];
    const hw = HARDWARE_TIERS[hardwareIdx];
    const curtainAddon = includeCurtains ? Math.round(areaSqft * 195 + 24000) : 0;
    const base = areaSqft * selectedSpace.baseRate * core.mult * finish.mult * hw.mult + curtainAddon;
    const estimateMin = Math.round((base * 0.93) / 1000) * 1000;
    const estimateMax = Math.round((base * 1.08) / 1000) * 1000;
    const monthlyEmi = Math.round(estimateMin / 12);

    return {
      spaceType: selectedSpace.id,
      areaSqft,
      coreGrade: core.name,
      finishTier: finish.name,
      hardwareTier: hw.name,
      includeCurtains,
      estimateMin,
      estimateMax,
      monthlyEmi,
      timeline: selectedSpace.timeline,
    };
  }, [spaceIdx, areaSqft, coreIdx, finishIdx, hardwareIdx, includeCurtains, selectedSpace]);

  const handleSelectSpace = (i: number) => {
    setSpaceIdx(i);
    setAreaSqft(SPACE_TYPES[i].defaultSqft);
  };

  return (
    <section id="estimator" className="scroll-mt-28 py-24 md:py-32 relative overflow-hidden bg-[#1C060C]/65 border-y hairline noise">
      <div className="max-w-6xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-12">
          <div className="eyebrow justify-center mb-3">
            <span>04 · Interactive Bespoke Configurator</span>
          </div>
          <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F3EAD8]">
            Instant Material &amp; <span className="gold-text italic">Budget Estimator</span>
          </h2>
          <p className="mt-3 text-sm sm:text-base text-[#B3A493]">
            Configure your core board, Italian finish, German hardware, and drapery package to preview factory-direct pricing and Easy EMI installments before booking your studio visit.
          </p>
        </div>

        <div className="grid lg:grid-cols-[1.2fr_0.9fr] gap-8 items-start">
          {/* Controls */}
          <div className="card-luxe p-6 sm:p-8 space-y-7">
            <div>
              <label className="block text-[10px] tracking-[0.28em] uppercase text-[#C9A24B] mb-3">
                1. Choose Architectural Scope
              </label>
              <div className="grid sm:grid-cols-2 gap-2.5">
                {SPACE_TYPES.map((sp, i) => (
                  <button
                    key={sp.id}
                    type="button"
                    onClick={() => handleSelectSpace(i)}
                    className={`p-3.5 text-left border transition-all ${
                      spaceIdx === i
                        ? 'bg-[#5C101C]/75 border-[#E8CF8F] text-[#F3EAD8]'
                        : 'bg-[#140409]/70 hairline-soft text-[#B3A493] hover:text-[#F3EAD8]'
                    }`}
                  >
                    <p className="font-display text-base">{sp.id}</p>
                    <p className="text-[10px] tracking-wider uppercase text-[#C9A24B] mt-0.5">
                      Build Time: {sp.timeline}
                    </p>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <label className="text-[10px] tracking-[0.28em] uppercase text-[#C9A24B]">
                  2. Approximate Area / Footprint
                </label>
                <span className="font-display text-xl text-[#E8CF8F]">
                  {areaSqft.toLocaleString('en-IN')} {selectedSpace.unit}
                </span>
              </div>
              <input
                type="range"
                min={selectedSpace.id.includes('Turnkey') ? 600 : 60}
                max={selectedSpace.id.includes('Turnkey') ? 4500 : 500}
                step={selectedSpace.id.includes('Turnkey') ? 50 : 10}
                value={areaSqft}
                onChange={(e) => setAreaSqft(Number(e.target.value))}
                className="w-full accent-[#C9A24B] cursor-pointer"
              />
            </div>

            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-[10px] tracking-[0.28em] uppercase text-[#C9A24B] mb-2">
                  3. Core Timber / Board
                </label>
                <div className="space-y-2">
                  {CORE_GRADES.map((c, i) => (
                    <button
                      key={c.name}
                      type="button"
                      onClick={() => setCoreIdx(i)}
                      className={`w-full p-3 text-left text-xs border transition-colors ${
                        coreIdx === i
                          ? 'bg-[#5C101C]/70 border-[#E8CF8F] text-[#F3EAD8]'
                          : 'bg-[#140409]/70 hairline-soft text-[#B3A493]'
                      }`}
                    >
                      {c.name}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <label className="block text-[10px] tracking-[0.28em] uppercase text-[#C9A24B] mb-2">
                  4. Hardware System
                </label>
                <div className="space-y-2">
                  {HARDWARE_TIERS.map((h, i) => (
                    <button
                      key={h.name}
                      type="button"
                      onClick={() => setHardwareIdx(i)}
                      className={`w-full p-3 text-left text-xs border transition-colors ${
                        hardwareIdx === i
                          ? 'bg-[#5C101C]/70 border-[#E8CF8F] text-[#F3EAD8]'
                          : 'bg-[#140409]/70 hairline-soft text-[#B3A493]'
                      }`}
                    >
                      {h.name}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div>
              <label className="block text-[10px] tracking-[0.28em] uppercase text-[#C9A24B] mb-2">
                5. Surface Finish Tier
              </label>
              <div className="grid sm:grid-cols-3 gap-2">
                {FINISH_TIERS.map((f, i) => (
                  <button
                    key={f.name}
                    type="button"
                    onClick={() => setFinishIdx(i)}
                    className={`p-3 text-left text-xs border transition-colors ${
                      finishIdx === i
                        ? 'bg-[#5C101C]/70 border-[#E8CF8F] text-[#F3EAD8]'
                        : 'bg-[#140409]/70 hairline-soft text-[#B3A493]'
                    }`}
                  >
                    {f.name}
                  </button>
                ))}
              </div>
            </div>

            <label className="flex items-center gap-3 p-3.5 border hairline-soft bg-[#140409]/70 cursor-pointer">
              <input
                type="checkbox"
                checked={includeCurtains}
                onChange={(e) => setIncludeCurtains(e.target.checked)}
                className="w-4 h-4 accent-[#C9A24B]"
              />
              <span className="text-xs sm:text-sm text-[#F3EAD8]">
                Include Custom Woodside Sheer &amp; Blackout Curtain Drapery Package
              </span>
            </label>
          </div>

          {/* Live Readout Card */}
          <div className="card-luxe p-7 sm:p-9 border-[#C9A24B]/40">
            <div className="flex items-center justify-between pb-4 mb-6 border-b hairline">
              <span className="text-[10px] tracking-[0.3em] uppercase text-[#C9A24B] flex items-center gap-2">
                <Calculator className="w-4 h-4" /> Factory-Direct Estimate
              </span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-[#E8CF8F] bg-[#5C101C]/60 px-2.5 py-1">
                Zero Broker Fee
              </span>
            </div>

            <p className="text-xs uppercase tracking-[0.22em] text-[#B3A493]">Estimated Investment Range</p>
            <p className="font-display text-3xl sm:text-4xl gold-text font-semibold mt-2">
              ₹{(calc.estimateMin / 100000).toFixed(2)}L – ₹{(calc.estimateMax / 100000).toFixed(2)}L
            </p>
            <p className="text-xs text-[#E8CF8F]/90 mt-2">
              Or Easy EMI starting ₹{calc.monthlyEmi.toLocaleString('en-IN')}/month (12-mo split)
            </p>

            <div className="mt-6 space-y-2.5 text-xs border-y hairline-soft py-5">
              <div className="flex justify-between gap-2">
                <span className="text-[#B3A493]">Scope</span>
                <span className="text-[#F3EAD8] text-right">{calc.spaceType}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#B3A493]">Dimensions</span>
                <span className="text-[#F3EAD8] text-right">{calc.areaSqft} sq. ft.</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#B3A493]">Core Board</span>
                <span className="text-[#F3EAD8] text-right">{calc.coreGrade}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#B3A493]">Surface</span>
                <span className="text-[#F3EAD8] text-right">{calc.finishTier}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#B3A493]">Hardware</span>
                <span className="text-[#F3EAD8] text-right">{calc.hardwareTier}</span>
              </div>
              <div className="flex justify-between gap-2">
                <span className="text-[#B3A493]">Handover</span>
                <span className="text-[#E8CF8F] text-right">{calc.timeline}</span>
              </div>
            </div>

            <ul className="mt-5 space-y-2 text-xs text-[#B3A493]">
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#C9A24B]" /> Includes Free 2D/3D Architectural Design Proposal
              </li>
              <li className="flex items-center gap-2">
                <Check className="w-3.5 h-3.5 text-[#C9A24B]" /> Pan-India Delivery &amp; Certified Studio Installation
              </li>
            </ul>

            <button
              type="button"
              onClick={() => onApplyEstimate(calc)}
              className="btn btn-gold w-full mt-7"
            >
              <Sparkles className="w-3.5 h-3.5" /> Lock Specification &amp; Request Quote{' '}
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
