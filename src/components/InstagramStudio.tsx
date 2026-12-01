import React, { useMemo, useState } from 'react';
import { ExternalLink, Film, Instagram, Play, Sparkles, X } from 'lucide-react';
import type { BrandProfile, InstagramPost } from '../types';
import { WoodsideTreeMark } from './Emblem';

interface InstagramStudioProps {
  brand: BrandProfile;
  posts: InstagramPost[];
  onOpenOwnerUpload: () => void;
}

export function InstagramStudio({ brand, posts, onOpenOwnerUpload }: InstagramStudioProps) {
  const [filter, setFilter] = useState<'all' | 'reel' | 'photo'>('all');
  const [activePost, setActivePost] = useState<InstagramPost | null>(null);
  const [theaterMode, setTheaterMode] = useState<'studio' | 'embed'>('studio');

  const filtered = useMemo(() => {
    if (filter === 'all') return posts;
    return posts.filter((p) => p.media_type === filter);
  }, [posts, filter]);

  const openPost = (post: InstagramPost) => {
    setActivePost(post);
    setTheaterMode('studio');
  };

  const isVideoUrl = (url: string) => /\.(mp4|webm|mov)(\?|$)/i.test(url || '');

  return (
    <section id="instagram" className="scroll-mt-28 py-24 md:py-32 relative overflow-hidden bg-[#140409] noise">
      <div className="max-w-7xl mx-auto px-4 sm:px-8 relative z-10">
        {/* Direct Instagram Profile Banner */}
        <div className="card-luxe p-6 sm:p-9 mb-10 border-[#C9A24B]/35">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full border-2 border-[#C9A24B] p-1 bg-[#1C060C] shrink-0">
                <div className="w-full h-full rounded-full bg-[#F3EAD8] flex flex-col items-center justify-center text-[#140409]">
                  <WoodsideTreeMark className="w-9 h-9" />
                </div>
              </div>
              <div>
                <div className="eyebrow mb-1.5">
                  <span>05 · Live Instagram &amp; Reels Atelier</span>
                </div>
                <h2 className="font-display text-2xl sm:text-4xl text-[#F3EAD8]">
                  {brand.instagramHandle}
                </h2>
                <p className="text-xs sm:text-sm text-[#B3A493] mt-1">
                  WOODSIDE HABITAT (By Priyansh) · Luxury Modular Kitchens &amp; Premium Furniture · Pan-India Delivery ✨
                </p>
                <div className="mt-3 flex flex-wrap gap-4 text-[11px] tracking-[0.22em] uppercase text-[#E8CF8F]">
                  <span>{brand.instagramFollowers} Followers</span>
                  <span>·</span>
                  <span>{brand.instagramPostsCount} Posts &amp; Reels</span>
                  <span>·</span>
                  <span>Direct Studio Sync</span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <a
                href={brand.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-gold"
              >
                <Instagram className="w-4 h-4" /> Follow on Instagram <ExternalLink className="w-3.5 h-3.5" />
              </a>
              <button type="button" onClick={onOpenOwnerUpload} className="btn btn-outline">
                <Sparkles className="w-3.5 h-3.5" /> Upload Reel / Post
              </button>
            </div>
          </div>
        </div>

        {/* Media Filter Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <div className="flex gap-2">
            {[
              { id: 'all', label: `All Feed (${posts.length})` },
              { id: 'reel', label: `Reels & Walkthroughs (${posts.filter((p) => p.media_type === 'reel').length})` },
              { id: 'photo', label: `Curated Photos (${posts.filter((p) => p.media_type === 'photo').length})` },
            ].map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setFilter(tab.id as 'all' | 'reel' | 'photo')}
                className={`px-4 py-2 text-[11px] tracking-[0.2em] uppercase border transition-all ${
                  filter === tab.id
                    ? 'bg-[#C9A24B] text-[#140409] font-semibold border-[#C9A24B]'
                    : 'bg-[#1C060C]/70 text-[#F3EAD8]/80 hairline hover:border-[#C9A24B]/60'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>
          <p className="text-xs text-[#B3A493]">Click any Reel or Post to play in HD or view live Instagram embed</p>
        </div>

        {/* Reels & Posts Grid */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {filtered.map((post) => {
            const hasVideo = isVideoUrl(post.media_url);
            return (
              <article
                key={post.id}
                onClick={() => openPost(post)}
                className="card-luxe cursor-pointer group flex flex-col justify-between"
              >
                <div className="relative aspect-[4/5] overflow-hidden bg-[#100206]">
                  <img
                    src={hasVideo ? post.poster_url || './media/luxury-modular-kitchen.jpg' : post.media_url}
                    alt={post.title}
                    loading="lazy"
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#140409] via-transparent to-black/30" />

                  {/* Top Badge */}
                  <div className="absolute top-3 left-3 right-3 flex items-center justify-between">
                    <span className="px-2.5 py-1 bg-[#140409]/85 border border-[#C9A24B]/35 text-[9px] tracking-[0.22em] uppercase text-[#E8CF8F]">
                      {post.category_tag}
                    </span>
                    <span className="w-8 h-8 rounded-full bg-[#140409]/80 border border-[#C9A24B]/45 flex items-center justify-center text-[#E8CF8F]">
                      {post.media_type === 'reel' ? <Film className="w-3.5 h-3.5" /> : <Instagram className="w-3.5 h-3.5" />}
                    </span>
                  </div>

                  {/* Center Play Icon on Reels */}
                  {post.media_type === 'reel' && (
                    <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
                      <div className="w-12 h-12 rounded-full bg-[#140409]/75 border border-[#E8CF8F]/70 flex items-center justify-center text-[#E8CF8F] group-hover:scale-110 transition-transform shadow-xl">
                        <Play className="w-5 h-5 fill-[#E8CF8F] ml-0.5" />
                      </div>
                    </div>
                  )}

                  {/* Bottom Meta */}
                  <div className="absolute bottom-3 left-3 right-3">
                    <p className="text-[10px] tracking-[0.2em] uppercase text-[#C9A24B]">
                      {post.published_label} · {post.likes_label}
                    </p>
                    <h3 className="font-display text-base text-[#F3EAD8] mt-1 line-clamp-2 leading-snug">
                      {post.title}
                    </h3>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Reels & Live Instagram Embed Modal */}
      {activePost && (
        <div
          className="fixed inset-0 z-50 bg-[#0d0104]/92 backdrop-blur-xl flex items-center justify-center p-4 sm:p-6 overflow-y-auto"
          onClick={() => setActivePost(null)}
        >
          <div
            className="card-luxe max-w-4xl w-full overflow-hidden my-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex flex-wrap items-center justify-between gap-3 px-6 py-4 border-b hairline bg-[#100206]">
              <div className="flex items-center gap-3">
                <Instagram className="w-4 h-4 text-[#C9A24B]" />
                <span className="text-xs tracking-[0.22em] uppercase text-[#E8CF8F]">
                  {brand.instagramHandle} · {activePost.category_tag}
                </span>
              </div>

              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setTheaterMode('studio')}
                  className={`px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase border ${
                    theaterMode === 'studio'
                      ? 'bg-[#C9A24B] text-[#140409] border-[#C9A24B] font-semibold'
                      : 'hairline text-[#E8CF8F]'
                  }`}
                >
                  HD Studio Player
                </button>
                {activePost.embed_url && (
                  <button
                    type="button"
                    onClick={() => setTheaterMode('embed')}
                    className={`px-3 py-1.5 text-[10px] tracking-[0.2em] uppercase border ${
                      theaterMode === 'embed'
                        ? 'bg-[#C9A24B] text-[#140409] border-[#C9A24B] font-semibold'
                        : 'hairline text-[#E8CF8F]'
                    }`}
                  >
                    Live Instagram Embed
                  </button>
                )}
                <button
                  type="button"
                  onClick={() => setActivePost(null)}
                  className="p-2 border hairline text-[#E8CF8F] hover:bg-[#5C101C]/50 ml-1"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            </div>

            <div className="grid md:grid-cols-[1.15fr_1fr]">
              <div className="bg-[#0d0104] flex items-center justify-center min-h-[380px] max-h-[540px] border-b md:border-b-0 md:border-r hairline">
                {theaterMode === 'embed' && activePost.embed_url ? (
                  <iframe
                    src={activePost.embed_url}
                    title={activePost.title}
                    className="w-full h-[480px] bg-white"
                    allow="autoplay; encrypted-media"
                  />
                ) : isVideoUrl(activePost.media_url) ? (
                  <video
                    src={activePost.media_url}
                    poster={activePost.poster_url || undefined}
                    controls
                    autoPlay
                    playsInline
                    className="w-full h-full max-h-[520px] object-contain"
                  />
                ) : (
                  <img
                    src={activePost.media_url}
                    alt={activePost.title}
                    className="w-full h-full max-h-[520px] object-contain"
                  />
                )}
              </div>

              <div className="p-6 sm:p-8 flex flex-col justify-between">
                <div>
                  <p className="text-[10px] tracking-[0.28em] uppercase text-[#C9A24B]">
                    {activePost.published_label} · {activePost.likes_label}
                  </p>
                  <h3 className="font-display text-2xl text-[#F3EAD8] mt-2">{activePost.title}</h3>
                  <p className="mt-4 text-sm text-[#B3A493] leading-relaxed whitespace-pre-line">
                    {activePost.caption}
                  </p>
                  {activePost.shortcode && (
                    <p className="mt-4 text-[11px] text-[#E8CF8F]/75">
                      Instagram Reel/Post ID: <code className="text-[#C9A24B]">{activePost.shortcode}</code>
                    </p>
                  )}
                </div>

                <div className="mt-8 pt-5 border-t hairline space-y-3">
                  <a
                    href={activePost.instagram_url || brand.instagramUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn btn-gold w-full"
                  >
                    Open Original Post on Instagram <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                  <p className="text-[11px] text-[#B3A493] text-center">
                    Tip: If browser privacy blocks third-party Instagram iframes, switch to HD Studio Player above or open directly on Instagram.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
