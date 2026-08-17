export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  icon: string;
  popularKeywords: string[];
  avgCostRange: string;
  typicalDuration: string;
}

export interface State {
  id: string;
  name: string;
  code: string;
  slug: string;
}

export interface City {
  id: string;
  name: string;
  stateSlug: string;
  slug: string;
  lat: number;
  lng: number;
  population: number;
  county: string;
  isMajorHub?: boolean;
}

export interface LocalContractor {
  name: string;
  rating: number;
  reviewsCount: number;
  address: string;
  phone: string;
  badge: string;
}

export interface LocalFaq {
  question: string;
  answer: string;
}

export interface ServicePage {
  id: string;
  categorySlug: string;
  stateSlug: string;
  citySlug: string;
  title: string;
  description: string;
  content: {
    heroHeading: string;
    heroSubheading: string;
    overview: string;
    localRegulations: string;
    averagePriceRange: string;
    timeframe: string;
    keyBenefits: string[];
    contractors: LocalContractor[];
    faqs: LocalFaq[];
  };
  rating: number;
  reviewCount: number;
}

export interface BreadcrumbItem {
  label: string;
  url: string;
  position: number;
}

export interface NearbyCityLink {
  city: City;
  distanceMiles: number;
  distanceKm: number;
  url: string;
  anchorText: string;
}

export interface RelatedSpecialtyLink {
  category: Category;
  url: string;
  anchorText: string;
}

export interface HubLink {
  title: string;
  url: string;
  type: 'category-hub' | 'state-hub' | 'root-hub';
  badge: string;
}

export interface InternalLinkMesh {
  nearbyCities: NearbyCityLink[];
  relatedSpecialties: RelatedSpecialtyLink[];
  parentHubs: HubLink[];
  incomingLinksCount: number;
  outgoingLinksCount: number;
  crawlDepth: number;
  pageRankScore: number;
  isOrphanPage: boolean;
}

export interface GraphNode {
  id: string;
  label: string;
  type: 'root' | 'category' | 'state' | 'city-page';
  url: string;
  x?: number;
  y?: number;
  vx?: number;
  vy?: number;
  pageRank: number;
  crawlDepth: number;
  categorySlug?: string;
  citySlug?: string;
}

export interface GraphEdge {
  source: string;
  target: string;
  type: 'parent-child' | 'proximity' | 'cross-category';
  weight: number;
}

export interface SitemapItem {
  loc: string;
  lastmod: string;
  changefreq: 'always' | 'hourly' | 'daily' | 'weekly' | 'monthly' | 'yearly' | 'never';
  priority: number;
  title: string;
}

export interface PseoAuditReport {
  url: string;
  title: string;
  hasSchema: boolean;
  schemaValid: boolean;
  crawlDepth: number;
  inboundLinksCount: number;
  outboundLinksCount: number;
  pageRankScore: number;
  isOrphan: boolean;
  proximityCount: number;
  categoryLinksCount: number;
  recommendations: string[];
}
