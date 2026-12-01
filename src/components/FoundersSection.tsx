import React from 'react';
import { Award, Calendar, Lock, PenSquare, Upload } from 'lucide-react';
import type { BrandProfile, OwnerUpdate } from '../types';

interface FoundersSectionProps {
  brand: BrandProfile;
  updates: OwnerUpdate[];
  onOpenOwnerStudio: () => void;
  onBookMeet: () => void;
}

export function FoundersSection({ brand, updates, onOpenOwnerStudio, onBookMeet }: FoundersSectionProps) {
  return (
    <section id="founders" className="scroll-mt-28 py-24 md:py-32 relative overflow-hidden bg-[#1C060C]/65 border-y hairline noise">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Main Owner Showcase */}
        <div className="grid lg:grid-cols-[0.95fr_1.15fr] gap-12 items-center">
          {/* Founder Studio Image + Owner Quick-Edit Banner */}
          <div className="card-luxe p-3 sm:p-4">
            <div className="relative aspect-[4/3] overflow-hidden border hairline bg-[#100206]">
              <img
                src={brand.foundersPhotoUrl || './media/interior-heritage-arch.jpg'}
                alt="Woodside Habitat Founders Studio — Priyansh Dhawan & Deepali Madhwani"
                className="w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#140409] via-[#140409]/25 to-transparent" />
              <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                <span className="px-3 py-1 bg-[#140409]/85 border hairline text-[10px] tracking-[0.26em] uppercase text-[#E8CF8F]">
                  Est. {brand.foundedYear} · Leadership
                </span>
                <button
                  type="button"
                  onClick={onOpenOwnerStudio}
                  className="px-3 py-1.5 bg-[#5C101C]/85 hover:bg-[#5C101C] border border-[#C9A24B]/45 text-[10px] tracking-[0.2em] uppercase text-[#F3EAD8] inline-flex items-center gap-1.5 transition-colors"
                >
                  <Upload className="w-3 h-3 text-[#C9A24B]" /> Update Photo
                </button>
              </div>
              <div className="absolute bottom-4 left-4 right-4">
                <p className="text-[10px] tracking-[0.3em] uppercase text-[#C9A24B]">Founders &amp; Principal Directors</p>
                <h3 className="font-display text-2xl sm:text-3xl text-[#F3EAD8] mt-1">{brand.foundersHeading}</h3>
              </div>
            </div>

            <div className="mt-4 grid sm:grid-cols-2 gap-3">
              <div className="p-4 bg-[#140409]/75 border hairline-soft">
                <p className="font-display text-lg text-[#E8CF8F]">Priyansh Dhawan</p>
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#C9A24B] mt-0.5">
                  Co-Founder &amp; Managing Director
                </p>
                <p className="text-xs text-[#B3A493] mt-2 leading-relaxed">{brand.priyanshBio}</p>
              </div>
              <div className="p-4 bg-[#140409]/75 border hairline-soft">
                <p className="font-display text-lg text-[#E8CF8F]">Deepali Madhwani</p>
                <p className="text-[10px] tracking-[0.22em] uppercase text-[#C9A24B] mt-0.5">
                  Co-Founder &amp; Creative Director
                </p>
                <p className="text-xs text-[#B3A493] mt-2 leading-relaxed">{brand.deepaliBio}</p>
              </div>
            </div>
          </div>

          {/* Right Founders Manifesto & Actions */}
          <div>
            <div className="eyebrow mb-3">
              <span>06 · From the Owners&apos; Desk</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F3EAD8] leading-[1.12]">
              Crafted Personally by <span className="gold-text italic">Priyansh &amp; Deepali</span>
            </h2>
            <p className="mt-5 text-sm sm:text-base text-[#F3EAD8]/85 leading-relaxed">{brand.foundersNote}</p>

            <div className="mt-6 p-5 border hairline bg-[#140409]/70 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-[10px] tracking-[0.28em] uppercase text-[#C9A24B]">Owner Studio Access</p>
                <p className="text-xs sm:text-sm text-[#B3A493] mt-1">
                  Upload showroom photos, post Instagram Reels, add furniture pieces &amp; update brand announcements anytime.
                </p>
              </div>
              <button type="button" onClick={onOpenOwnerStudio} className="btn btn-gold !py-3 !px-5">
                <Lock className="w-3.5 h-3.5" /> Owner Portal
              </button>
            </div>

            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={onBookMeet} className="btn btn-outline">
                <Calendar className="w-3.5 h-3.5" /> Book a Private Founder Meet
              </button>
              <a
                href={`mailto:${brand.emails[1] || brand.emails[0]}`}
                className="btn btn-dark"
              >
                <Award className="w-3.5 h-3.5 text-[#C9A24B]" /> Email Deepali Directly
              </a>
            </div>
          </div>
        </div>

        {/* Owner Dispatches & Studio Updates Grid */}
        <div className="mt-16 pt-12 border-t hairline">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
            <div>
              <p className="text-[10px] tracking-[0.32em] uppercase text-[#C9A24B]">Live Studio Dispatches</p>
              <h3 className="font-display text-2xl sm:text-3xl text-[#F3EAD8] mt-1">
                Owner Notes, Factory Updates &amp; Material Briefs
              </h3>
            </div>
            <button
              type="button"
              onClick={onOpenOwnerStudio}
              className="px-4 py-2 border hairline text-[10px] tracking-[0.22em] uppercase text-[#E8CF8F] hover:border-[#E8CF8F] inline-flex items-center gap-2"
            >
              <PenSquare className="w-3.5 h-3.5 text-[#C9A24B]" /> Publish Owner Dispatch
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {updates.map((upd) => (
              <article key={upd.id} className="card-luxe flex flex-col justify-between">
                <div className="card-glow" />
                <div>
                  {upd.image_url && (
                    <div className="aspect-[16/9] overflow-hidden border-b hairline-soft bg-[#100206]">
                      <img src={upd.image_url} alt={upd.headline} loading="lazy" className="w-full h-full object-cover" />
                    </div>
                  )}
                  <div className="p-6">
                    <span className="text-[9px] tracking-[0.26em] uppercase text-[#C9A24B] border hairline px-2 py-0.5">
                      {upd.tag}
                    </span>
                    <h4 className="font-display text-xl text-[#F3EAD8] mt-3 leading-snug">{upd.headline}</h4>
                    <p className="mt-3 text-xs sm:text-sm text-[#B3A493] leading-relaxed">{upd.story}</p>
                  </div>
                </div>
                <div className="px-6 pb-5 pt-3 border-t hairline-soft flex items-center justify-between text-[11px] text-[#E8CF8F]/80">
                  <span>{upd.author_name}</span>
                  <span className="text-[#B3A493]">{upd.author_role}</span>
                </div>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
