import React, { useCallback, useEffect, useState } from 'react';
import { MessageCircle } from 'lucide-react';
import type { BootstrapPayload, EstimatorSummary, Product } from './types';
import { api, getOwnerToken, setOwnerToken } from './lib/api';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { Manifesto } from './components/Manifesto';
import { Collections } from './components/Collections';
import { FactoryMaterials } from './components/FactoryMaterials';
import { SpaceEstimator } from './components/SpaceEstimator';
import { InstagramStudio } from './components/InstagramStudio';
import { FoundersSection } from './components/FoundersSection';
import { PortfolioProcess } from './components/PortfolioProcess';
import { ReviewsAndVisit } from './components/ReviewsAndVisit';
import { MoodboardDrawer } from './components/MoodboardDrawer';
import { OwnerStudioModal } from './components/OwnerStudioModal';
import { Footer } from './components/Footer';

export default function App() {
  const [data, setData] = useState<BootstrapPayload | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [scrollProgress, setScrollProgress] = useState(0);

  const [moodboard, setMoodboard] = useState<Product[]>([]);
  const [moodboardOpen, setMoodboardOpen] = useState(false);
  const [selectedProductModal, setSelectedProductModal] = useState<Product | null>(null);

  const [estimatorSummary, setEstimatorSummary] = useState<EstimatorSummary | null>(null);
  const [consultSubject, setConsultSubject] = useState('');

  const [ownerModalOpen, setOwnerModalOpen] = useState(false);
  const [isOwnerAuthed, setIsOwnerAuthed] = useState(false);

  const loadData = useCallback(async () => {
    try {
      const payload = await api.bootstrap();
      setData(payload);
      setError(null);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to connect to Woodside Habitat studio server.');
    }
  }, []);

  useEffect(() => {
    loadData();
    if (getOwnerToken()) {
      api
        .ownerSession()
        .then((s) => {
          setIsOwnerAuthed(s.authenticated);
          if (!s.authenticated) setOwnerToken(null);
        })
        .catch(() => {});
    }
  }, [loadData]);

  useEffect(() => {
    const onScroll = () => {
      const total = document.documentElement.scrollHeight - window.innerHeight;
      if (total > 0) {
        setScrollProgress(Math.min(100, Math.round((window.scrollY / total) * 100)));
      }
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollToSection = (id: string) => {
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const toggleMoodboard = (product: Product) => {
    setMoodboard((prev) =>
      prev.some((p) => p.id === product.id) ? prev.filter((p) => p.id !== product.id) : [...prev, product]
    );
  };

  if (error) {
    return (
      <div className="min-h-screen bg-[#140409] flex items-center justify-center p-6 text-center">
        <div className="card-luxe max-w-md p-8">
          <p className="eyebrow justify-center mb-3">Woodside Habitat</p>
          <h1 className="font-display text-2xl text-[#F3EAD8]">Studio Connection Interrupted</h1>
          <p className="text-sm text-[#B3A493] mt-3">{error}</p>
          <button type="button" onClick={loadData} className="btn btn-gold mt-6">
            Retry Connection
          </button>
        </div>
      </div>
    );
  }

  if (!data) {
    return (
      <div className="min-h-screen bg-[#140409] flex flex-col items-center justify-center p-6">
        <div className="w-12 h-12 rounded-full border-2 border-[#C9A24B]/30 border-t-[#E8CF8F] animate-spin mb-4" />
        <p className="text-xs tracking-[0.34em] uppercase text-[#E8CF8F]">Entering Woodside Habitat Atelier...</p>
      </div>
    );
  }

  const { brandProfile, materialPartners, products, projects, instagramPosts, ownerUpdates, reviews, galleryAssets } =
    data;

  const whatsappNum = (brandProfile.phones?.[0] || '+919990004989').replace(/[^0-9]/g, '');

  return (
    <div className="min-h-screen bg-[#140409] text-[#F3EAD8] selection:bg-[#C9A24B]/30 overflow-x-clip">
      {/* Golden Scroll Progress Thread */}
      <div className="fixed top-0 left-0 right-0 h-[2px] z-50 bg-transparent pointer-events-none">
        <div
          className="h-full bg-gradient-to-r from-[#8C6A2F] via-[#C9A24B] to-[#E8CF8F] transition-[width] duration-150"
          style={{ width: `${scrollProgress}%` }}
        />
      </div>

      <Navbar
        brand={brandProfile}
        products={products}
        moodboardCount={moodboard.length}
        isOwnerAuthed={isOwnerAuthed}
        onOpenSearchSelect={(p) => {
          scrollToSection('collections');
          setSelectedProductModal(p);
        }}
        onOpenMoodboard={() => setMoodboardOpen(true)}
        onOpenOwnerStudio={() => setOwnerModalOpen(true)}
        onScrollTo={scrollToSection}
      />

      <main>
        <Hero brand={brandProfile} onScrollTo={scrollToSection} />

        <Manifesto brand={brandProfile} onScrollTo={scrollToSection} />

        <Collections
          products={products}
          moodboardIds={moodboard.map((m) => m.id)}
          selectedProductModal={selectedProductModal}
          onSelectProductModal={setSelectedProductModal}
          onToggleMoodboard={toggleMoodboard}
          onRequestQuoteForProduct={(p) => {
            setMoodboard((prev) => (prev.some((m) => m.id === p.id) ? prev : [...prev, p]));
            setConsultSubject(p.category.includes('Kitchen') ? 'Modular Kitchen & Wardrobe' : 'Bespoke Sofas, Beds & Dining');
            scrollToSection('visit');
          }}
        />

        <FactoryMaterials brand={brandProfile} partners={materialPartners} onScrollTo={scrollToSection} />

        <SpaceEstimator
          onApplyEstimate={(summary) => {
            setEstimatorSummary(summary);
            setConsultSubject(
              summary.spaceType.includes('Turnkey')
                ? 'Full Residence Turnkey Interiors'
                : 'Modular Kitchen & Wardrobe'
            );
            scrollToSection('visit');
          }}
        />

        <InstagramStudio
          brand={brandProfile}
          posts={instagramPosts}
          onOpenOwnerUpload={() => setOwnerModalOpen(true)}
        />

        <FoundersSection
          brand={brandProfile}
          updates={ownerUpdates}
          onOpenOwnerStudio={() => setOwnerModalOpen(true)}
          onBookMeet={() => {
            setConsultSubject('Private Meeting with Priyansh & Deepali');
            scrollToSection('visit');
          }}
        />

        <PortfolioProcess
          projects={projects}
          onBookConsult={() => {
            setConsultSubject('Full Residence Turnkey Interiors');
            scrollToSection('visit');
          }}
        />

        <ReviewsAndVisit
          brand={brandProfile}
          reviews={reviews}
          moodboard={moodboard}
          estimatorSummary={estimatorSummary}
          preselectedSubject={consultSubject}
          onClearEstimator={() => setEstimatorSummary(null)}
          onClearMoodboard={() => setMoodboard([])}
        />
      </main>

      <Footer
        brand={brandProfile}
        onScrollTo={scrollToSection}
        onOpenOwnerStudio={() => setOwnerModalOpen(true)}
      />

      <MoodboardDrawer
        open={moodboardOpen}
        items={moodboard}
        onClose={() => setMoodboardOpen(false)}
        onRemove={(id) => setMoodboard((prev) => prev.filter((item) => item.id !== id))}
        onProceedToQuote={() => scrollToSection('visit')}
      />

      <OwnerStudioModal
        open={ownerModalOpen}
        isAuthed={isOwnerAuthed}
        brand={brandProfile}
        products={products}
        projects={projects}
        instagramPosts={instagramPosts}
        ownerUpdates={ownerUpdates}
        assets={galleryAssets}
        onClose={() => setOwnerModalOpen(false)}
        onAuthChange={setIsOwnerAuthed}
        onRefreshData={loadData}
      />

      {/* Functional Studio WhatsApp Concierge Button (Fixed & Clean) */}
      <a
        href={`https://wa.me/${whatsappNum.startsWith('91') ? whatsappNum : '91' + whatsappNum}?text=${encodeURIComponent(
          'Hello Woodside Habitat Studio! I would like to inquire about bespoke furniture / modular interiors.'
        )}`}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat on WhatsApp with Woodside Habitat"
        className="fixed bottom-5 right-5 z-40 h-12 px-4 rounded-full bg-gradient-to-r from-[#8C6A2F] via-[#C9A24B] to-[#E8CF8F] text-[#241006] font-semibold text-xs tracking-[0.16em] uppercase shadow-[0_12px_32px_rgba(0,0,0,0.55)] flex items-center gap-2 hover:scale-105 transition-transform"
      >
        <MessageCircle className="w-4 h-4" />
        <span className="hidden sm:inline">WhatsApp Concierge</span>
      </a>
    </div>
  );
}
