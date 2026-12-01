import {
  INITIAL_BRAND_PROFILE,
  MATERIAL_PARTNERS,
  SEED_INSTAGRAM_POSTS,
  SEED_OWNER_UPDATES,
  SEED_PRODUCTS,
  SEED_PROJECTS,
  SEED_REVIEWS,
} from '../../server/seedData.js';
import type {
  BootstrapPayload,
  BrandProfile,
  InquiryRecord,
  InstagramPost,
  OwnerUpdate,
  Product,
  Project,
  UploadedAsset,
} from '../types';

const STORAGE_KEY = 'woodside_habitat_static_state_v1';
const PASSCODE_KEY = 'woodside_static_passcode';

interface StaticState extends BootstrapPayload {
  inquiries: InquiryRecord[];
  subscribers: string[];
  nextId: number;
}

export function normalizeMediaUrl(url?: string | null): string {
  if (!url) return '';
  return url.startsWith('/media/') ? `.${url}` : url;
}

export function normalizePayload(payload: BootstrapPayload): BootstrapPayload {
  return {
    ...payload,
    brandProfile: {
      ...payload.brandProfile,
      foundersPhotoUrl: normalizeMediaUrl(payload.brandProfile.foundersPhotoUrl),
      factoryPhotoUrl: normalizeMediaUrl(payload.brandProfile.factoryPhotoUrl),
    },
    products: payload.products.map((p) => ({
      ...p,
      image_url: normalizeMediaUrl(p.image_url),
      gallery_urls: (p.gallery_urls || []).map(normalizeMediaUrl),
    })),
    projects: payload.projects.map((p) => ({
      ...p,
      image_url: normalizeMediaUrl(p.image_url),
    })),
    instagramPosts: payload.instagramPosts.map((ig) => ({
      ...ig,
      media_url: normalizeMediaUrl(ig.media_url),
      poster_url: normalizeMediaUrl(ig.poster_url),
    })),
    ownerUpdates: payload.ownerUpdates.map((u) => ({
      ...u,
      image_url: normalizeMediaUrl(u.image_url),
    })),
    galleryAssets: (payload.galleryAssets || []).map((a) => ({
      ...a,
      url: normalizeMediaUrl(a.url),
    })),
  };
}

function buildInitialState(): StaticState {
  let id = 1;
  const products: Product[] = SEED_PRODUCTS.map((p) => ({
    ...p,
    id: id++,
    image_url: normalizeMediaUrl(p.image_url),
    gallery_urls: p.gallery_urls.map(normalizeMediaUrl),
  }));
  const projects: Project[] = SEED_PROJECTS.map((p) => ({
    ...p,
    id: id++,
    image_url: normalizeMediaUrl(p.image_url),
  }));
  const instagramPosts: InstagramPost[] = SEED_INSTAGRAM_POSTS.map((ig) => ({
    ...ig,
    id: id++,
    media_url: normalizeMediaUrl(ig.media_url),
    poster_url: normalizeMediaUrl(ig.poster_url),
  }));
  const ownerUpdates: OwnerUpdate[] = SEED_OWNER_UPDATES.map((u) => ({
    ...u,
    id: id++,
    image_url: normalizeMediaUrl(u.image_url),
    created_at: new Date().toISOString(),
  }));
  const reviews = SEED_REVIEWS.map((r) => ({ ...r, id: id++ }));

  return normalizePayload({
    brandProfile: INITIAL_BRAND_PROFILE,
    materialPartners: MATERIAL_PARTNERS,
    products,
    projects,
    instagramPosts,
    ownerUpdates,
    reviews,
    galleryAssets: [],
  }) as StaticState & { inquiries: InquiryRecord[]; subscribers: string[]; nextId: number };
}

function loadState(): StaticState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw) as StaticState;
      return {
        ...normalizePayload(parsed),
        inquiries: parsed.inquiries || [],
        subscribers: parsed.subscribers || [],
        nextId: parsed.nextId || 200,
      };
    }
  } catch {
    // ignore corrupted local storage
  }
  const initial: StaticState = {
    ...buildInitialState(),
    inquiries: [],
    subscribers: [],
    nextId: 200,
  };
  saveState(initial);
  return initial;
}

function saveState(state: StaticState) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore quota exceeded
  }
}

function parseInstagramMeta(rawUrl?: string) {
  if (!rawUrl) return { shortcode: '', embedUrl: '', mediaType: 'photo' as const };
  const match = String(rawUrl).match(/instagram\.com\/(?:[^/]+\/)?(reel|reels|p|tv)\/([A-Za-z0-9_-]+)/i);
  if (!match) return { shortcode: '', embedUrl: '', mediaType: 'photo' as const };
  const kind = match[1].toLowerCase().startsWith('reel') ? 'reel' : 'p';
  const code = match[2];
  return {
    shortcode: code,
    embedUrl: `https://www.instagram.com/${kind}/${code}/embed/captioned/`,
    mediaType: kind === 'reel' ? ('reel' as const) : ('photo' as const),
  };
}

export const staticStore = {
  bootstrap(): BootstrapPayload {
    const s = loadState();
    return {
      brandProfile: s.brandProfile,
      materialPartners: s.materialPartners,
      products: s.products,
      projects: s.projects,
      instagramPosts: s.instagramPosts,
      ownerUpdates: s.ownerUpdates,
      reviews: s.reviews,
      galleryAssets: s.galleryAssets,
    };
  },

  submitInquiry(payload: Record<string, unknown>) {
    const s = loadState();
    const record: InquiryRecord = {
      id: s.nextId++,
      client_name: String(payload.client_name || '').trim(),
      email: String(payload.email || '').trim(),
      phone: String(payload.phone || '').trim(),
      city: String(payload.city || 'Gurugram').trim(),
      project_type: String(payload.project_type || 'General Consultation').trim(),
      budget_tier: String(payload.budget_tier || '').trim(),
      whatsapp_opt_in: payload.whatsapp_opt_in ? 1 : 0,
      message: String(payload.message || '').trim(),
      moodboard_items: Array.isArray(payload.moodboard_items) ? payload.moodboard_items : [],
      estimator_summary: (payload.estimator_summary as InquiryRecord['estimator_summary']) || null,
      status: 'New',
      created_at: new Date().toISOString(),
    };
    s.inquiries.unshift(record);
    saveState(s);
    return {
      ok: true,
      inquiryId: record.id,
      message:
        'Consultation brief saved! For instant priority response from our MG Road concierge, tap WhatsApp Concierge at bottom-right.',
    };
  },

  subscribeNewsletter(email: string) {
    const s = loadState();
    const clean = email.trim().toLowerCase();
    if (!clean || !clean.includes('@')) throw new Error('Please enter a valid email address.');
    if (!s.subscribers.includes(clean)) {
      s.subscribers.push(clean);
      saveState(s);
    }
    return { ok: true, message: 'Welcome to the Woodside Habitat Design Journal.' };
  },

  ownerLogin(passcode: string) {
    const expected = localStorage.getItem(PASSCODE_KEY) || 'woodside2010';
    if (passcode !== expected) {
      throw new Error('Incorrect Owner Studio passcode.');
    }
    return { ok: true, token: 'static-owner-session' };
  },

  changePasscode(newPasscode: string) {
    if (newPasscode.trim().length < 6) {
      throw new Error('New passcode must be at least 6 characters.');
    }
    localStorage.setItem(PASSCODE_KEY, newPasscode.trim());
    return { ok: true, message: 'Owner passcode updated in this browser.' };
  },

  async uploadMedia(file: File, section: string, caption = ''): Promise<{ ok: boolean; asset: UploadedAsset }> {
    const url = await new Promise<string>((resolve) => {
      if (file.size <= 2 * 1024 * 1024 && file.type.startsWith('image/')) {
        const reader = new FileReader();
        reader.onload = () => resolve(String(reader.result || ''));
        reader.onerror = () => resolve(URL.createObjectURL(file));
        reader.readAsDataURL(file);
      } else {
        resolve(URL.createObjectURL(file));
      }
    });
    const s = loadState();
    const asset: UploadedAsset = {
      id: s.nextId++,
      filename: file.name,
      original_name: file.name,
      mime_type: file.type || 'image/jpeg',
      size_bytes: file.size,
      url,
      section,
      caption,
      created_at: new Date().toISOString(),
    };
    s.galleryAssets.unshift(asset);
    saveState(s);
    return { ok: true, asset };
  },

  deleteAsset(id: number) {
    const s = loadState();
    s.galleryAssets = s.galleryAssets.filter((a) => a.id !== id);
    saveState(s);
    return { ok: true };
  },

  updateBrandProfile(updates: Partial<BrandProfile>) {
    const s = loadState();
    s.brandProfile = { ...s.brandProfile, ...updates };
    saveState(s);
    return { ok: true, brandProfile: s.brandProfile };
  },

  addProduct(b: Record<string, unknown>) {
    const s = loadState();
    const img = normalizeMediaUrl(String(b.image_url || './media/luxury-modular-kitchen.jpg'));
    const product: Product = {
      id: s.nextId++,
      slug: `custom-${Date.now()}`,
      title: String(b.title || 'Bespoke Piece'),
      category: String(b.category || 'Modular Kitchens'),
      subcategory: String(b.subcategory || b.category || 'Signature'),
      price_label: String(b.price_label || 'Custom Quote'),
      price_min: Number(b.price_min || 0),
      dimensions: String(b.dimensions || 'Made to Measure'),
      core_material: String(b.core_material || 'CenturyPly BWP + Seasoned Timber'),
      finish_options: ['Custom Matte PU', 'Natural Veneer'],
      hardware_brand: String(b.hardware_brand || 'Hettich Soft-Close'),
      warranty_years: 10,
      lead_time: '21–30 Days',
      badge: 'New Studio Arrival',
      description: String(b.description || 'Crafted in-house at our 50,000 sq. ft. Gurugram factory.'),
      image_url: img,
      gallery_urls: [img],
      featured: 1,
    };
    s.products.unshift(product);
    saveState(s);
    return { ok: true, product };
  },

  deleteProduct(id: number) {
    const s = loadState();
    s.products = s.products.filter((p) => p.id !== id);
    saveState(s);
    return { ok: true };
  },

  addProject(b: Record<string, unknown>) {
    const s = loadState();
    const project: Project = {
      id: s.nextId++,
      title: String(b.title || 'Architectural Residence'),
      segment: String(b.segment || 'Residential'),
      location: String(b.location || 'Gurugram NCR'),
      scope: String(b.scope || 'Turnkey Interiors'),
      area_sqft: String(b.area_sqft || 'Custom'),
      description: String(b.description || ''),
      image_url: normalizeMediaUrl(String(b.image_url || './media/project-staircase-villa.png')),
      featured: 1,
    };
    s.projects.unshift(project);
    saveState(s);
    return { ok: true, project };
  },

  deleteProject(id: number) {
    const s = loadState();
    s.projects = s.projects.filter((p) => p.id !== id);
    saveState(s);
    return { ok: true };
  },

  addInstagramPost(b: Record<string, unknown>) {
    const s = loadState();
    const igUrl = String(b.instagram_url || 'https://www.instagram.com/woodsideluxurykitchenwardrobe/');
    const parsed = parseInstagramMeta(igUrl);
    const post: InstagramPost = {
      id: s.nextId++,
      media_type: String(b.media_type || parsed.mediaType || 'photo'),
      title: String(b.title || 'Studio Showcase'),
      caption: String(b.caption || ''),
      shortcode: parsed.shortcode,
      instagram_url: igUrl,
      embed_url: parsed.embedUrl,
      media_url: normalizeMediaUrl(String(b.media_url || './media/luxury-modular-kitchen.jpg')),
      poster_url: normalizeMediaUrl(String(b.poster_url || './media/luxury-modular-kitchen.jpg')),
      category_tag: String(b.category_tag || 'Owner Showcase'),
      likes_label: 'Featured',
      published_label: 'Just Added',
      is_featured: 1,
    };
    s.instagramPosts.unshift(post);
    saveState(s);
    return { ok: true, post };
  },

  deleteInstagramPost(id: number) {
    const s = loadState();
    s.instagramPosts = s.instagramPosts.filter((p) => p.id !== id);
    saveState(s);
    return { ok: true };
  },

  addOwnerUpdate(b: Record<string, unknown>) {
    const s = loadState();
    const update: OwnerUpdate = {
      id: s.nextId++,
      author_name: String(b.author_name || 'Priyansh & Deepali'),
      author_role: 'Founders, Woodside Habitat',
      headline: String(b.headline || 'Studio Update'),
      story: String(b.story || ''),
      image_url: normalizeMediaUrl(String(b.image_url || './media/interior-heritage-arch.jpg')),
      tag: String(b.tag || 'Owner Update'),
      created_at: new Date().toISOString(),
    };
    s.ownerUpdates.unshift(update);
    saveState(s);
    return { ok: true, update };
  },

  deleteOwnerUpdate(id: number) {
    const s = loadState();
    s.ownerUpdates = s.ownerUpdates.filter((u) => u.id !== id);
    saveState(s);
    return { ok: true };
  },

  getInquiries() {
    return { inquiries: loadState().inquiries };
  },

  updateInquiryStatus(id: number, status: string) {
    const s = loadState();
    s.inquiries = s.inquiries.map((inq) => (inq.id === id ? { ...inq, status } : inq));
    saveState(s);
    return { ok: true };
  },
};
