/* ─── SHREE SHYAM OPTICS Domain Types ─────────────────────────────── */

export type ProductCategory = 'eyeglasses' | 'sunglasses' | 'contact-lenses';

export type CollectionTag =
  | 'bestselling-eyeglasses'
  | 'trending-sunglasses'
  | 'everyday-essentials'
  | 'premium-collection';

export type FrameShape =
  | 'Square'
  | 'Round'
  | 'Wayfarer'
  | 'Browline'
  | 'Aviator'
  | 'Cat-Eye'
  | 'Rectangular'
  | 'Not Applicable';

export type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'discount';

export interface ProductColor {
  name: string;
  hex: string;
  image?: string;
}

export interface FrameMeasurements {
  frameWidthMm: number;
  lensWidthMm: number;
  bridgeWidthMm: number;
  templeLengthMm: number;
}

export interface ContactLensSpecs {
  lensType: string;
  packSize: string;
  replacementSchedule: string;
  materialNote?: string;
}

export interface Product {
  id: string;
  sku: string;
  name: string;
  category: ProductCategory;
  categoryLabel: string;
  priceInr: number;
  originalPriceInr?: number;
  description: string;
  shortDescription: string;
  images: string[];
  colors: ProductColor[];
  frameMaterial: string;
  frameShape: FrameShape;
  measurements?: FrameMeasurements;
  uvProtection?: string;
  contactLensSpecs?: ContactLensSpecs;
  collections: CollectionTag[];
  featured?: boolean;
  badge?: string;
  inStock: boolean;
  highlights: string[];
}

import type { PrescriptionConfig } from './prescription';

export interface CartItem {
  lineId: string;
  productId: string;
  colorName: string;
  qty: number;
  prescription?: PrescriptionConfig;
}

export interface RouteState {
  page:
    | 'home'
    | 'eyeglasses'
    | 'sunglasses'
    | 'contact-lenses'
    | 'shop'
    | 'product'
    | 'about'
    | 'contact'
    | 'wishlist';
  productId?: string;
  searchQuery?: string;
  collection?: CollectionTag;
}
