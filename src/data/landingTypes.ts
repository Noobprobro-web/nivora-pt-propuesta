export interface LandingTheme {
  accent: string;
  accentHover: string;
  accentSoft: string;
  pastelBg: string;
  borderAccent: string;
}

export interface LandingGalleryItem {
  src: string;
  alt: string;
  label?: string;
}

export interface ProductVariantOption {
  id: string;
  label: string;
  swatchHex?: string;
}

export interface ProductVariantGroup {
  id: string;
  label: string;
  type: 'swatch' | 'pills';
  options: ProductVariantOption[];
}

export interface LandingPack {
  id: string;
  title: string;
  subtitle: string;
  badge?: string;
  units: number;
  price: number;
  compareAt: number;
  discountLabel: string;
  savingsLabel: string;
  image: string;
  isPopular?: boolean;
}

export interface LandingStoryBlock {
  id: string;
  eyebrow: string;
  title: string;
  htmlBody: string;
  image: string;
  imageAlt: string;
  highlights: string[];
}

export interface LandingDemoStep {
  stepNumber: string;
  title: string;
  description: string;
  durationLabel: string;
  image: string;
  imageAlt: string;
}

export interface LandingSpecItem {
  label: string;
  value: string;
}

export interface LandingReview {
  id: string;
  author: string;
  location: string;
  rating: number;
  dateLabel: string;
  verifiedPack: string;
  title: string;
  body: string;
}

export interface LandingFaq {
  id: string;
  question: string;
  answer: string;
}

export interface ProductLandingConfig {
  slug: string;
  route: string;
  name: string;
  shortName: string;
  faqTitle?: string;
  tagline: string;
  badge: string;
  category: string;
  categorySlug: string;
  theme: LandingTheme;
  hero: {
    eyebrow: string;
    title: string;
    subtitle: string;
    rating: number;
    reviewsCount: number;
    gallery: LandingGalleryItem[];
    highlights: string[];
    guaranteeNote: string;
  };
  variants?: ProductVariantGroup[];
  price?: number;
  compareAt?: number;
  packsSectionTitle?: string;
  packs?: LandingPack[];
  storyBlocks: LandingStoryBlock[];
  demoSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    steps: LandingDemoStep[];
  };
  specsSection: {
    eyebrow: string;
    title: string;
    subtitle: string;
    items: LandingSpecItem[];
    includedInBox: string[];
  };
  reviewsSection: {
    eyebrow: string;
    title: string;
    averageRating: number;
    totalReviews: number;
    reviews: LandingReview[];
  };
  faqs: LandingFaq[];
}
