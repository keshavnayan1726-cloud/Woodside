import React, { useMemo, useState } from 'react';
import { Bookmark, Check, Eye, Layers, Search, ShieldCheck, Sparkles, X } from 'lucide-react';
import type { Product } from '../types';

export const SEVEN_CATEGORIES = [
  'All',
  'Modular Kitchens',
  'Modular Wardrobes',
  'Sofas & Living',
  'Beds & Suites',
  'Dining & Center Tables',
  'Chairs, Consoles & Office',
  'Bespoke Curtains',
];

interface CollectionsProps {
  products: Product[];
  moodboardIds: number[];
  selectedProductModal: Product | null;
  onSelectProductModal: (product: Product | null) => void;
  onToggleMoodboard: (product: Product) => void;
  onRequestQuoteForProduct: (product: Product) => void;
}

export function Collections({
  products,
  moodboardIds,
  selectedProductModal,
  onSelectProductModal,
  onToggleMoodboard,
  onRequestQuoteForProduct,
}: CollectionsProps) {
  const [activeCat, setActiveCat] = useState('All');
  const [query, setQuery] = useState('');
  const [activeGalleryImg, setActiveGalleryImg] = useState<string>('');
  const [selectedFinish, setSelectedFinish] = useState<string>('');

  const filtered = useMemo(() => {
    return products.filter((p) => {
      const catMatch = activeCat === 'All' || p.category === activeCat;
      const q = query.trim().toLowerCase();
      const qMatch =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.subcategory.toLowerCase().includes(q) ||
        p.core_material.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [products, activeCat, query]);

  const openModal = (p: Product) => {
    setActiveGalleryImg(p.image_url);
    setSelectedFinish(p.finish_options?.[0] || 'Signature Custom');
    onSelectProductModal(p);
  };

  return (
    <section id="collections" className="scroll-mt-28 py-24 md:py-32 relative overflow-hidden bg-[#1C060C]/65 border-y hairline noise">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <div className="eyebrow mb-3">
              <span>02 · Seven Signature Collections</span>
            </div>
            <h2 className="font-display text-3xl sm:text-5xl font-medium text-[#F3EAD8]">
              Bespoke Furniture &amp; <span className="gold-text italic">Modular Living</span>
            </h2>
            <p className="mt-3 max-w-2xl text-sm sm:text-base text-[#B3A493]">
              Crafted to exact architectural dimensions across seven signature disciplines — from German-engineered modular kitchens and walk-in wardrobes to hand-carved Maharaja armchairs and motorized Belgian drapery.
            </p>
          </div>

          <div className="relative w-full lg:w-80">
            <Search className="w-4 h-4 text-[#C9A24B] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Filter by piece, timber, or hardware..."
              className="w-full bg-[#140409] border hairline pl-10 pr-4 py-2.5 text-sm text-[#F3EAD8] placeholder-[#B3A493]/55 focus:outline-none focus:border-[#C9A24B]"
            />
          </div>
        </div>

        {/* Category Filter Tabs */}
        <div className="flex flex-wrap gap-2 pb-8 mb-8 border-b hairline-soft">
          {SEVEN_CATEGORIES.map((cat) => {
            const count = cat === 'All' ? products.length : products.filter((p) => p.category === cat).length;
            const active = activeCat === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCat(cat)}
                className={`px-4 py-2 text-[11px] tracking-[0.2em] uppercase border transition-all ${
                  active
                    ? 'bg-gradient-to-r from-[#8C6A2F] via-[#C9A24B] to-[#E8CF8F] text-[#241006] font-semibold border-transparent'
                    : 'bg-[#140409]/70 text-[#F3EAD8]/80 hairline hover:border-[#C9A24B]/60 hover:text-[#E8CF8F]'
                }`}
              >
                {cat} <span className="opacity-70 ml-1">({count})</span>
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((product) => {
            const inMoodboard = moodboardIds.includes(product.id);
            return (
              <article key={product.id} className="card-luxe flex flex-col justify-between group">
                <div className="card-glow" />
                <div>
                  <div className="relative aspect-[16/11] overflow-hidden border-b hairline-soft bg-[#100206]">
                    <img
                      src={product.image_url}
                      alt={product.title}
                      loading="lazy"
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#140409] via-transparent to-black/25 opacity-75" />

                    <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
                      {product.badge && (
                        <span className="px-2.5 py-1 bg-[#140409]/85 border border-[#C9A24B]/40 text-[9px] tracking-[0.24em] uppercase text-[#E8CF8F] backdrop-blur-md">
                          {product.badge}
                        </span>
                      )}
                      <button
                        type="button"
                        onClick={() => onToggleMoodboard(product)}
                        aria-label={`Save ${product.title} to shortlist`}
                        className={`ml-auto w-8 h-8 flex items-center justify-center border backdrop-blur-md transition-colors ${
                          inMoodboard
                            ? 'bg-[#C9A24B] border-[#C9A24B] text-[#140409]'
                            : 'bg-[#140409]/80 border-[#C9A24B]/35 text-[#E8CF8F] hover:bg-[#5C101C]'
                        }`}
                      >
                        {inMoodboard ? <Check className="w-4 h-4" /> : <Bookmark className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    <div className="absolute bottom-3 left-3 right-3 flex items-end justify-between gap-2">
                      <span className="text-[10px] tracking-[0.26em] uppercase text-[#E8CF8F]">{product.category}</span>
                      <span className="font-display text-sm text-[#F3EAD8] bg-[#140409]/85 px-2.5 py-1 border border-[#C9A24B]/30">
                        {product.price_label}
                      </span>
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="font-display text-xl text-[#F3EAD8] leading-snug group-hover:text-[#E8CF8F] transition-colors">
                      {product.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-[#B3A493] line-clamp-2 leading-relaxed">
                      {product.description}
                    </p>

                    <div className="mt-4 pt-4 border-t hairline-soft space-y-1.5 text-[11px] text-[#F3EAD8]/75">
                      <p className="flex items-center gap-2">
                        <Layers className="w-3.5 h-3.5 text-[#C9A24B] shrink-0" />
                        <span className="truncate">{product.core_material}</span>
                      </p>
                      <p className="flex items-center gap-2">
                        <ShieldCheck className="w-3.5 h-3.5 text-[#C9A24B] shrink-0" />
                        <span>
                          {product.warranty_years}-Year Warranty · {product.lead_time}
                        </span>
                      </p>
                    </div>
                  </div>
                </div>

                <div className="px-6 pb-6 flex items-center gap-2.5">
                  <button
                    type="button"
                    onClick={() => openModal(product)}
                    className="flex-1 py-2.5 px-3 border hairline bg-[#140409]/70 hover:border-[#E8CF8F]/60 text-[10px] tracking-[0.22em] uppercase text-[#E8CF8F] inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Eye className="w-3.5 h-3.5" /> Specs &amp; Finishes
                  </button>
                  <button
                    type="button"
                    onClick={() => onRequestQuoteForProduct(product)}
                    className="flex-1 py-2.5 px-3 bg-[#5C101C]/70 hover:bg-[#5C101C] border border-[#C9A24B]/35 text-[10px] tracking-[0.22em] uppercase text-[#F3EAD8] inline-flex items-center justify-center gap-1.5 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5 text-[#C9A24B]" /> Custom Quote
                  </button>
                </div>
              </article>
            );
          })}
        </div>

        {filtered.length === 0 && (
          <div className="card-luxe p-12 text-center mt-6">
            <p className="font-display text-2xl text-[#E8CF8F] mb-2">No Standard Listing Matches &ldquo;{query}&rdquo;</p>
            <p className="text-sm text-[#B3A493] mb-6">
              Because we manufacture in-house at our 50,000 sq. ft. Gurugram facility, our team can fabricate any silhouette or material custom to your brief.
            </p>
            <button
              type="button"
              onClick={() => {
                setQuery('');
                setActiveCat('All');
              }}
              className="btn btn-outline"
            >
              Reset Catalog Filters
            </button>
          </div>
        )}
      </div>

      {/* Product Specification & Finishes Quick-View Modal */}
      {selectedProductModal && (
        <div
          className="fixed inset-0 z-50 bg-[#0d0104]/90 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => onSelectProductModal(null)}
        >
          <div
            className="card-luxe max-w-4xl w-full p-0 overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="grid md:grid-cols-2">
              <div className="bg-[#100206] p-5 flex flex-col justify-between border-b md:border-b-0 md:border-r hairline">
                <div className="aspect-[4/3] overflow-hidden border hairline">
                  <img
                    src={activeGalleryImg || selectedProductModal.image_url}
                    alt={selectedProductModal.title}
                    className="w-full h-full object-cover"
                  />
                </div>
                {selectedProductModal.gallery_urls.length > 1 && (
                  <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                    {selectedProductModal.gallery_urls.map((imgUrl) => (
                      <button
                        key={imgUrl}
                        type="button"
                        onClick={() => setActiveGalleryImg(imgUrl)}
                        className={`w-16 h-12 border overflow-hidden shrink-0 ${
                          (activeGalleryImg || selectedProductModal.image_url) === imgUrl
                            ? 'border-[#E8CF8F]'
                            : 'border-[#C9A24B]/20 opacity-65 hover:opacity-100'
                        }`}
                      >
                        <img src={imgUrl} alt="" className="w-full h-full object-cover" />
                      </button>
                    ))}
                  </div>
                )}
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-[10px] tracking-[0.3em] uppercase text-[#C9A24B]">
                        {selectedProductModal.category} · {selectedProductModal.subcategory}
                      </p>
                      <h3 className="font-display text-2xl sm:text-3xl text-[#F3EAD8] mt-1">
                        {selectedProductModal.title}
                      </h3>
                    </div>
                    <button
                      type="button"
                      onClick={() => onSelectProductModal(null)}
                      className="p-2 border hairline text-[#E8CF8F] hover:bg-[#5C101C]/40"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <p className="mt-3 font-display text-xl gold-text">{selectedProductModal.price_label}</p>
                  {selectedProductModal.price_min > 0 && (
                    <p className="text-[11px] text-[#B3A493] mt-0.5">
                      Easy EMI from ₹{Math.round(selectedProductModal.price_min / 12).toLocaleString('en-IN')}/mo ·{' '}
                      {selectedProductModal.warranty_years}-Year Factory Warranty
                    </p>
                  )}

                  <p className="mt-4 text-sm text-[#F3EAD8]/85 leading-relaxed">
                    {selectedProductModal.description}
                  </p>

                  <div className="mt-5 space-y-2.5 text-xs border-y hairline-soft py-4">
                    <div className="flex justify-between gap-4">
                      <span className="text-[#B3A493] uppercase tracking-wider">Dimensions</span>
                      <span className="text-[#F3EAD8] text-right">{selectedProductModal.dimensions}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#B3A493] uppercase tracking-wider">Core Material</span>
                      <span className="text-[#F3EAD8] text-right">{selectedProductModal.core_material}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#B3A493] uppercase tracking-wider">Hardware</span>
                      <span className="text-[#F3EAD8] text-right">{selectedProductModal.hardware_brand}</span>
                    </div>
                    <div className="flex justify-between gap-4">
                      <span className="text-[#B3A493] uppercase tracking-wider">Turnaround</span>
                      <span className="text-[#E8CF8F] text-right">{selectedProductModal.lead_time}</span>
                    </div>
                  </div>

                  <div className="mt-4">
                    <p className="text-[10px] tracking-[0.26em] uppercase text-[#C9A24B] mb-2">
                      Select Preferred Finish
                    </p>
                    <div className="flex flex-wrap gap-2">
                      {selectedProductModal.finish_options.map((fin) => (
                        <button
                          key={fin}
                          type="button"
                          onClick={() => setSelectedFinish(fin)}
                          className={`px-3 py-1.5 text-xs border transition-colors ${
                            selectedFinish === fin
                              ? 'border-[#E8CF8F] bg-[#5C101C]/70 text-[#F3EAD8]'
                              : 'hairline text-[#B3A493] hover:text-[#F3EAD8]'
                          }`}
                        >
                          {fin}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>

                <div className="mt-7 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={() => {
                      onRequestQuoteForProduct(selectedProductModal);
                      onSelectProductModal(null);
                    }}
                    className="btn btn-gold flex-1 min-w-[185px] !px-5 !py-3 !text-[10px] !tracking-[0.18em]"
                  >
                    Request Bespoke Quote
                  </button>
                  <button
                    type="button"
                    onClick={() => onToggleMoodboard(selectedProductModal)}
                    className="btn btn-outline !px-4 !py-3 !text-[10px] !tracking-[0.18em]"
                  >
                    {moodboardIds.includes(selectedProductModal.id) ? 'Saved in Shortlist ✓' : 'Save to Shortlist'}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
