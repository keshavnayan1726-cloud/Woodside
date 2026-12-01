import React, { useMemo, useState } from 'react';
import { Compass, Hammer, MapPin, PenTool, X } from 'lucide-react';
import type { Project } from '../types';

interface PortfolioProcessProps {
  projects: Project[];
  onBookConsult: () => void;
}

const WORKFLOW_STEPS = [
  {
    step: '01',
    icon: Compass,
    title: 'Discuss & Floor-Plan Audit',
    desc: 'Meet Priyansh, Deepali & our senior interior architects at our MG Road studio (or on-site across Delhi NCR) to review spatial measurements, storage habits, and fabric palettes.',
  },
  {
    step: '02',
    icon: PenTool,
    title: 'Bespoke 2D & 3D Visualization',
    desc: 'Receive photorealistic 3D renders, CenturyPly / Fenix material boards, Hettich hardware layouts, and line-item factory-direct transparent budgets.',
  },
  {
    step: '03',
    icon: Hammer,
    title: 'In-House Build & White-Glove Install',
    desc: 'Your kitchen, wardrobes, furniture, and layered curtains are precision-milled inside our 50,000 sq. ft. factory and installed cleanly on schedule with 10+ years warranty.',
  },
];

export function PortfolioProcess({ projects, onBookConsult }: PortfolioProcessProps) {
  const [segment, setSegment] = useState('All');
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const segments = ['All', 'Residential', 'Commercial'];
  const filtered = useMemo(() => {
    if (segment === 'All') return projects;
    return projects.filter((p) => p.segment.toLowerCase() === segment.toLowerCase());
  }, [projects, segment]);

  return (
    <section id="portfolio" className="scroll-mt-28 py-24 md:py-32 relative overflow-hidden bg-[#140409] noise">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Portfolio Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div>
            <div className="eyebrow mb-3">
              <span>07 · Architectural Portfolio &amp; Process</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F3EAD8]">
              Inspiring <span className="gold-text italic">Residences &amp; Spaces</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#B3A493]">
              Turnkey residential villas, penthouses, executive offices, and boutique hospitality commissions across Gurugram, New Delhi &amp; Pan-India.
            </p>
          </div>

          <div className="flex gap-2">
            {segments.map((seg) => (
              <button
                key={seg}
                type="button"
                onClick={() => setSegment(seg)}
                className={`px-4 py-2 text-[11px] tracking-[0.22em] uppercase border transition-all ${
                  segment === seg
                    ? 'bg-[#C9A24B] text-[#140409] border-[#C9A24B] font-semibold'
                    : 'bg-[#1C060C]/70 text-[#F3EAD8]/80 hairline hover:border-[#C9A24B]/60'
                }`}
              >
                {seg}
              </button>
            ))}
          </div>
        </div>

        {/* Portfolio Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((proj) => (
            <article
              key={proj.id}
              onClick={() => setActiveProject(proj)}
              className="card-luxe cursor-pointer group flex flex-col justify-between"
            >
              <div className="card-glow" />
              <div>
                <div className="relative aspect-[16/10] overflow-hidden border-b hairline-soft bg-[#100206]">
                  <img
                    src={proj.image_url}
                    alt={proj.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#140409] via-transparent to-black/25" />
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-2.5 py-1 bg-[#140409]/85 border hairline text-[9px] tracking-[0.24em] uppercase text-[#E8CF8F]">
                      {proj.segment}
                    </span>
                    <span className="px-2.5 py-1 bg-[#140409]/85 border hairline-soft text-[9px] tracking-[0.2em] uppercase text-[#B3A493]">
                      {proj.area_sqft}
                    </span>
                  </div>
                </div>
                <div className="p-6">
                  <p className="text-[10px] tracking-[0.24em] uppercase text-[#C9A24B] flex items-center gap-1.5">
                    <MapPin className="w-3 h-3" /> {proj.location}
                  </p>
                  <h3 className="font-display text-xl text-[#F3EAD8] mt-1.5 group-hover:text-[#E8CF8F] transition-colors">
                    {proj.title}
                  </h3>
                  <p className="mt-2.5 text-xs sm:text-sm text-[#B3A493] line-clamp-2 leading-relaxed">
                    {proj.description}
                  </p>
                </div>
              </div>
              <div className="px-6 pb-5 pt-3 border-t hairline-soft text-[10px] tracking-[0.22em] uppercase text-[#E8CF8F]/85">
                {proj.scope}
              </div>
            </article>
          ))}
        </div>

        {/* 3-Step Delivery Process */}
        <div className="mt-20 pt-16 border-t hairline">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
            <div>
              <p className="text-[10px] tracking-[0.32em] uppercase text-[#C9A24B]">How We Deliver Projects</p>
              <h3 className="font-display text-2xl sm:text-4xl text-[#F3EAD8] mt-1">
                From Studio Sketch to Final Installation
              </h3>
            </div>
            <button type="button" onClick={onBookConsult} className="btn btn-gold">
              Start Step 01 — Discuss Project
            </button>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {WORKFLOW_STEPS.map((st) => {
              const Icon = st.icon;
              return (
                <div key={st.step} className="card-luxe p-7 sm:p-8">
                  <div className="flex items-center justify-between mb-5">
                    <span className="font-display text-4xl gold-text font-medium">{st.step}</span>
                    <div className="w-10 h-10 border hairline bg-[#140409] flex items-center justify-center text-[#C9A24B]">
                      <Icon className="w-5 h-5" />
                    </div>
                  </div>
                  <h4 className="font-display text-xl text-[#F3EAD8] mb-2.5">{st.title}</h4>
                  <p className="text-sm text-[#B3A493] leading-relaxed">{st.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Lightbox Project Viewer */}
      {activeProject && (
        <div
          className="fixed inset-0 z-50 bg-[#0d0104]/92 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setActiveProject(null)}
        >
          <div
            className="card-luxe max-w-3xl w-full overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative aspect-[16/10] bg-[#100206]">
              <img src={activeProject.image_url} alt={activeProject.title} className="w-full h-full object-cover" />
              <button
                type="button"
                onClick={() => setActiveProject(null)}
                className="absolute top-4 right-4 p-2 bg-[#140409]/85 border hairline text-[#E8CF8F]"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <div className="p-6 sm:p-8">
              <p className="text-[10px] tracking-[0.28em] uppercase text-[#C9A24B]">
                {activeProject.segment} · {activeProject.location} · {activeProject.area_sqft}
              </p>
              <h3 className="font-display text-2xl sm:text-3xl text-[#F3EAD8] mt-1">{activeProject.title}</h3>
              <p className="mt-3 text-sm text-[#B3A493] leading-relaxed">{activeProject.description}</p>
              <p className="mt-4 pt-4 border-t hairline-soft text-xs text-[#E8CF8F]">
                Deliverables: {activeProject.scope}
              </p>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
