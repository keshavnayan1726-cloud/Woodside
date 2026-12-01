export interface StatMetric {
  value: string;
  label: string;
}

export interface BrandProfile {
  brandName: string;
  tagline: string;
  foundedYear: string;
  address: string;
  factoryAddress: string;
  phones: string[];
  emails: string[];
  hours: string;
  instagramHandle: string;
  instagramUrl: string;
  instagramFollowers: string;
  instagramPostsCount: string;
  googleMapsUrl: string;
  facebookUrl: string;
  linkedinUrl: string;
  youtubeUrl: string;
  heroHeadline: string;
  heroSubheadline: string;
  foundersHeading: string;
  foundersNote: string;
  priyanshBio: string;
  deepaliBio: string;
  foundersPhotoUrl: string;
  factoryPhotoUrl: string;
  stats: StatMetric[];
}

export interface MaterialPartner {
  name: string;
  specialty: string;
  origin: string;
}

export interface Product {
  id: number;
  slug: string;
  title: string;
  category: string;
  subcategory: string;
  price_label: string;
  price_min: number;
  dimensions: string;
  core_material: string;
  finish_options: string[];
  hardware_brand: string;
  warranty_years: number;
  lead_time: string;
  badge: string;
  description: string;
  image_url: string;
  gallery_urls: string[];
  featured: number;
}

export interface Project {
  id: number;
  title: string;
  segment: 'Residential' | 'Commercial' | 'Hospitality' | string;
  location: string;
  scope: string;
  area_sqft: string;
  description: string;
  image_url: string;
  featured: number;
}

export interface InstagramPost {
  id: number;
  media_type: 'reel' | 'photo' | 'carousel' | string;
  title: string;
  caption: string;
  shortcode: string;
  instagram_url: string;
  embed_url: string;
  media_url: string;
  poster_url: string;
  category_tag: string;
  likes_label: string;
  published_label: string;
  is_featured: number;
}

export interface OwnerUpdate {
  id: number;
  author_name: string;
  author_role: string;
  headline: string;
  story: string;
  image_url: string;
  tag: string;
  created_at: string;
}

export interface Review {
  id: number;
  reviewer_name: string;
  rating: number;
  review_date: string;
  source: string;
  comment: string;
  verified: number;
}

export interface UploadedAsset {
  id: number;
  filename: string;
  original_name: string;
  mime_type: string;
  size_bytes: number;
  url: string;
  section: string;
  caption: string;
  created_at?: string;
}

export interface EstimatorSummary {
  spaceType: string;
  areaSqft: number;
  coreGrade: string;
  finishTier: string;
  hardwareTier: string;
  includeCurtains: boolean;
  estimateMin: number;
  estimateMax: number;
  monthlyEmi: number;
  timeline: string;
}

export interface InquiryRecord {
  id: number;
  client_name: string;
  email: string;
  phone: string;
  city: string;
  project_type: string;
  budget_tier: string;
  whatsapp_opt_in: number;
  message: string;
  moodboard_items: Array<{ id: number; title: string; category: string; price_label: string }>;
  estimator_summary: EstimatorSummary | null;
  status: string;
  created_at: string;
}

export interface BootstrapPayload {
  brandProfile: BrandProfile;
  materialPartners: MaterialPartner[];
  products: Product[];
  projects: Project[];
  instagramPosts: InstagramPost[];
  ownerUpdates: OwnerUpdate[];
  reviews: Review[];
  galleryAssets: UploadedAsset[];
}
