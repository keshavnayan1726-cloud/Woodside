import React, { useState } from 'react';
import { CheckCircle2, Factory, Shield, Sparkles } from 'lucide-react';
import type { BrandProfile, MaterialPartner } from '../types';

interface FactoryMaterialsProps {
  brand: BrandProfile;
  partners: MaterialPartner[];
  onScrollTo: (id: string) => void;
}

const ADVANTAGE_ROWS = [
  {
    criterion: 'Manufacturing Ownership',
    woodside: '50,000 sq. ft. In-House Gurugram Factory (200+ Staff)',
    others: 'Outsourced to fragmented local contractors & workshops',
  },
  {
    criterion: 'Core Board & Timber Grade',
    woodside: 'Certified CenturyPly BWP Marine Ply, Action Tesa HDHMR & Kiln-Dried Teak',
    others: 'Unverified commercial ply or low-density particle board',
  },
  {
    criterion: 'Hardware & Motion Precision',
    woodside: 'Genuine German Hettich & Austrian Grass Soft-Close Systems',
    others: 'Generic unbranded channels that loosen within 18 months',
  },
  {
    criterion: 'Surface Finishes & Coatings',
    woodside: 'Fenix NTM, ICA & Sirca Italian PU, Merino & Royale Touche',
    others: 'Manual hand-pasted edges with visible peel seams',
  },
  {
    criterion: 'Pricing & Margin Stack',
    woodside: 'Factory-Direct Pricing + Easy EMI Financing',
    others: '25–40% Broker & Aggregator Commission Markups',
  },
  {
    criterion: 'Warranty & After-Sales',
    woodside: 'Up to 10+ Years Structural Warranty with Dedicated Studio Support',
    others: 'Contractor disappears post-handover',
  },
];

export function FactoryMaterials({ brand, partners, onScrollTo }: FactoryMaterialsProps) {
  const [selectedPartner, setSelectedPartner] = useState<MaterialPartner>(partners[0] || {
    name: 'Hettich',
    specialty: 'German Soft-Close Hardware & Channels',
    origin: 'Germany',
  });

  return (
    <section id="factory" className="scroll-mt-28 py-24 md:py-32 relative overflow-hidden bg-[#140409] noise">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        <div className="grid lg:grid-cols-[1.05fr_1fr] gap-12 items-center">
          {/* Left Narrative & Factory Visual */}
          <div>
            <div className="eyebrow mb-3">
              <span>03 · In-House Manufactory &amp; Raw Materials</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F3EAD8] leading-[1.12]">
              Built Inside Our <span className="gold-text italic">50,000 Sq. Ft.</span> Gurgaon Factory
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#B3A493] leading-relaxed">
              Unlike online interior aggregators who outsource your home to third-party carpenters, Woodside Habitat owns every precision CNC router, hot-air PUR edge-bander, Italian PU spray booth, and upholstery bench inside our Gurugram manufacturing complex.
            </p>

            <div className="mt-7 grid sm:grid-cols-2 gap-4">
              <div className="card-luxe p-5">
                <Factory className="w-5 h-5 text-[#C9A24B] mb-2.5" />
                <h3 className="font-display text-lg text-[#F3EAD8]">Zero Middleman Markup</h3>
                <p className="text-xs text-[#B3A493] mt-1 leading-relaxed">
                  Direct factory-to-residence fabrication means superior CenturyPly &amp; Hettich specs at transparent budgets.
                </p>
              </div>
              <div className="card-luxe p-5">
                <Shield className="w-5 h-5 text-[#C9A24B] mb-2.5" />
                <h3 className="font-display text-lg text-[#F3EAD8]">Eco-Safe &amp; Moisture-Sealed</h3>
                <p className="text-xs text-[#B3A493] mt-1 leading-relaxed">
                  Laser-sealed edges, zero-emission E1 boards, and termite-resistant BWP carcasses engineered for Indian climates.
                </p>
              </div>
            </div>

            <div className="mt-7 flex flex-wrap gap-3">
              <button type="button" onClick={() => onScrollTo('visit')} className="btn btn-gold">
                Schedule Factory &amp; Studio Tour
              </button>
              <button type="button" onClick={() => onScrollTo('estimator')} className="btn btn-outline">
                Calculate Material Tier
              </button>
            </div>
          </div>

          {/* Right CNC / Factory Showcase Card */}
          <div className="card-luxe p-3 sm:p-4">
            <div className="relative aspect-[16/10] overflow-hidden border hairline">
              <img
                src={brand.factoryPhotoUrl || './media/factory-cnc-milling.jpg'}
                alt="Woodside Habitat 50,000 sq. ft. CNC woodworking manufactory in Gurugram"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#140409] via-[#140409]/25 to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex flex-wrap items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] tracking-[0.3em] uppercase text-[#C9A24B]">Gurugram Precision Floor</p>
                  <p className="font-display text-xl text-[#F3EAD8]">{brand.factoryAddress}</p>
                </div>
                <span className="px-3 py-1 bg-[#140409]/85 border hairline text-[10px] tracking-[0.24em] uppercase text-[#E8CF8F]">
                  200+ Craftsmen
                </span>
              </div>
            </div>

            {/* Active Partner Spotlight */}
            <div className="mt-4 p-5 bg-[#1C060C]/90 border hairline-soft flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-[10px] tracking-[0.28em] uppercase text-[#C9A24B]">
                  Certified Raw Material Partner · {selectedPartner.origin}
                </p>
                <p className="font-display text-2xl text-[#F3EAD8] mt-0.5">{selectedPartner.name}</p>
                <p className="text-xs text-[#B3A493] mt-1">{selectedPartner.specialty}</p>
              </div>
              <Sparkles className="w-6 h-6 text-[#C9A24B] shrink-0 hidden sm:block" />
            </div>
          </div>
        </div>

        {/* 16 Official Raw Material & Hardware Brand Collaborations */}
        <div className="mt-16">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <p className="text-[11px] tracking-[0.32em] uppercase text-[#E8CF8F]">
              Our 16 Verified Material, Laminate &amp; Hardware Collaborations (Click to Inspect)
            </p>
            <span className="text-xs text-[#B3A493]">100% Authentic Batch-Verified Sourcing</span>
          </div>
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-2.5">
            {partners.map((pt) => {
              const isSelected = selectedPartner.name === pt.name;
              return (
                <button
                  key={pt.name}
                  type="button"
                  onClick={() => setSelectedPartner(pt)}
                  className={`p-3 border text-left transition-all ${
                    isSelected
                      ? 'bg-[#5C101C]/75 border-[#E8CF8F] shadow-[0_0_24px_rgba(201,162,75,0.2)]'
                      : 'bg-[#1C060C]/65 hairline-soft hover:border-[#C9A24B]/50'
                  }`}
                >
                  <p className="font-display text-sm text-[#F3EAD8] truncate">{pt.name}</p>
                  <p className="text-[9px] tracking-[0.2em] uppercase text-[#C9A24B]/80 mt-0.5 truncate">
                    {pt.origin}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        {/* Woodside Advantage Matrix */}
        <div className="mt-16 card-luxe p-6 sm:p-9">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 mb-6 border-b hairline">
            <div>
              <p className="text-[10px] tracking-[0.32em] uppercase text-[#C9A24B]">Why Discerning Homeowners Switch</p>
              <h3 className="font-display text-2xl sm:text-3xl text-[#F3EAD8] mt-1">
                The Woodside Habitat Factory-Direct Advantage
              </h3>
            </div>
            <span className="px-3.5 py-1.5 border hairline bg-[#5C101C]/40 text-[10px] tracking-[0.24em] uppercase text-[#E8CF8F]">
              Quality Audited Since 2010
            </span>
          </div>

          <div className="divide-y divide-[#C9A24B]/15">
            {ADVANTAGE_ROWS.map((row) => (
              <div key={row.criterion} className="py-4 grid md:grid-cols-[0.9fr_1.3fr_1.1fr] gap-4 items-center">
                <p className="text-xs tracking-[0.2em] uppercase text-[#C9A24B] font-medium">{row.criterion}</p>
                <p className="text-sm text-[#F3EAD8] flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-[#E8CF8F] shrink-0 mt-0.5" />
                  <span>{row.woodside}</span>
                </p>
                <p className="text-xs text-[#B3A493]/75">{row.others}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
