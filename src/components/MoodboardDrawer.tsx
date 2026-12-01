import React from 'react';
import { ArrowRight, Bookmark, Trash2, X } from 'lucide-react';
import type { Product } from '../types';

interface MoodboardDrawerProps {
  open: boolean;
  items: Product[];
  onClose: () => void;
  onRemove: (id: number) => void;
  onProceedToQuote: () => void;
}

export function MoodboardDrawer({ open, items, onClose, onRemove, onProceedToQuote }: MoodboardDrawerProps) {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-md flex justify-end" onClick={onClose}>
      <aside
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md h-full bg-[#140409] border-l hairline flex flex-col justify-between p-6 overflow-y-auto"
      >
        <div>
          <div className="flex items-center justify-between pb-4 border-b hairline">
            <div className="flex items-center gap-2.5">
              <Bookmark className="w-4 h-4 text-[#C9A24B]" />
              <h3 className="font-display text-xl text-[#F3EAD8]">Project Shortlist ({items.length})</h3>
            </div>
            <button type="button" onClick={onClose} className="p-2 border hairline text-[#E8CF8F]">
              <X className="w-4 h-4" />
            </button>
          </div>

          {items.length === 0 ? (
            <div className="py-16 text-center">
              <p className="font-display text-lg text-[#E8CF8F]">Your Moodboard is Empty</p>
              <p className="text-xs text-[#B3A493] mt-2 leading-relaxed">
                Click the bookmark icon on any modular kitchen, wardrobe, sofa, bed, or curtain collection to curate your bespoke residence shortlist.
              </p>
            </div>
          ) : (
            <div className="mt-5 space-y-3">
              {items.map((item) => (
                <div key={item.id} className="p-3 bg-[#1C060C] border hairline-soft flex items-center gap-3">
                  <img src={item.image_url} alt={item.title} className="w-16 h-16 object-cover border hairline shrink-0" />
                  <div className="min-w-0 flex-1">
                    <p className="text-[9px] tracking-[0.22em] uppercase text-[#C9A24B]">{item.category}</p>
                    <p className="font-display text-sm text-[#F3EAD8] truncate">{item.title}</p>
                    <p className="text-xs text-[#B3A493] mt-0.5">{item.price_label}</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemove(item.id)}
                    aria-label="Remove item"
                    className="p-2 text-[#B3A493] hover:text-red-300"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="pt-5 border-t hairline mt-6">
          <button
            type="button"
            disabled={items.length === 0}
            onClick={() => {
              onClose();
              onProceedToQuote();
            }}
            className="btn btn-gold w-full disabled:opacity-40"
          >
            Attach Shortlist &amp; Request Quote <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </aside>
    </div>
  );
}
