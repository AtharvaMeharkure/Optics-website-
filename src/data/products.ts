import type { CollectionTag, Product, ProductCategory } from '../types/product';

export const PRODUCTS: Product[] = [
  {
    id: 'meridian-square',
    sku: 'SO-EG-101',
    name: 'Meridian Square Acetate',
    category: 'eyeglasses',
    categoryLabel: 'Eyeglasses',
    priceInr: 2499,
    originalPriceInr: 3299,
    shortDescription: 'Architectural matte navy acetate frame with balanced everyday proportions.',
    description:
      'Designed around clean horizontal lines, the Meridian Square pairs sculpted cellulose acetate with five-barrel stainless hinges for steady daily alignment. Subtle keyhole contouring keeps the bridge light during extended desk or reading hours.',
    images: ['/images/prod-navy-square.jpg', '/images/cat-eyeglasses.jpg'],
    colors: [
      { name: 'Midnight Navy', hex: '#0D1B2A', image: '/images/prod-navy-square.jpg' },
      { name: 'Classic Tortoise', hex: '#7C4D2B', image: '/images/prod-tortoise-wayfarer.jpg' },
      { name: 'Obsidian Black', hex: '#1A1C20', image: '/images/prod-navy-square.jpg' },
    ],
    frameMaterial: 'Hand-finished Acetate',
    frameShape: 'Square',
    measurements: {
      frameWidthMm: 138,
      lensWidthMm: 51,
      bridgeWidthMm: 19,
      templeLengthMm: 145,
    },
    collections: ['bestselling-eyeglasses', 'everyday-essentials'],
    featured: true,
    badge: 'Bestseller',
    inStock: true,
    highlights: [
      'Lightweight everyday acetate construction',
      'Balanced five-barrel stainless hinge',
      'Includes protective hard case and microfiber cloth',
    ],
  },
  {
    id: 'atelier-round-ti',
    sku: 'SO-EG-102',
    name: 'Atelier Round Titanium',
    category: 'eyeglasses',
    categoryLabel: 'Eyeglasses',
    priceInr: 3499,
    originalPriceInr: 4199,
    shortDescription: 'Ultra-slim brushed silver round frame crafted for minimalist clarity.',
    description:
      'A whisper-light round silhouette built from brushed metal with adjustable silicone nose pads. The Atelier Round offers understated presence across formal, studio, and casual settings without visual heaviness.',
    images: ['/images/prod-silver-round.jpg', '/images/hero-eyewear.jpg'],
    colors: [
      { name: 'Brushed Silver', hex: '#A9B2BC', image: '/images/prod-silver-round.jpg' },
      { name: 'Slate Gunmetal', hex: '#4B5563', image: '/images/prod-silver-round.jpg' },
    ],
    frameMaterial: 'Titanium Alloy',
    frameShape: 'Round',
    measurements: {
      frameWidthMm: 134,
      lensWidthMm: 48,
      bridgeWidthMm: 21,
      templeLengthMm: 145,
    },
    collections: ['bestselling-eyeglasses', 'premium-collection'],
    featured: true,
    badge: 'Premium',
    inStock: true,
    highlights: [
      'Minimal brushed silver finish',
      'Adjustable nose pads for personalized fit',
      'Slim temple tips for comfortable ear grip',
    ],
  },
  {
    id: 'veranda-wayfarer',
    sku: 'SO-EG-103',
    name: 'Veranda Tortoise Wayfarer',
    category: 'eyeglasses',
    categoryLabel: 'Eyeglasses',
    priceInr: 2299,
    originalPriceInr: 2899,
    shortDescription: 'Warm amber tortoiseshell silhouette rooted in timeless optical heritage.',
    description:
      'Softly beveled rims and rich tortoiseshell patterning give the Veranda a warm, approachable profile. Engineered for dependable daily comfort with gently tapered temples that sit securely behind the ear.',
    images: ['/images/prod-tortoise-wayfarer.jpg', '/images/cat-eyeglasses.jpg'],
    colors: [
      { name: 'Amber Tortoise', hex: '#8A5228', image: '/images/prod-tortoise-wayfarer.jpg' },
      { name: 'Deep Espresso', hex: '#3A261A', image: '/images/prod-tortoise-wayfarer.jpg' },
    ],
    frameMaterial: 'Acetate',
    frameShape: 'Wayfarer',
    measurements: {
      frameWidthMm: 140,
      lensWidthMm: 52,
      bridgeWidthMm: 18,
      templeLengthMm: 145,
    },
    collections: ['bestselling-eyeglasses', 'everyday-essentials'],
    featured: true,
    inStock: true,
    highlights: [
      'Classic tapered wayfarer silhouette',
      'Smooth polished edges inside and out',
      'Compatible with standard optical lenses (sample frame)',
    ],
  },
  {
    id: 'solis-browline',
    sku: 'SO-EG-104',
    name: 'Solis Crystal Browline',
    category: 'eyeglasses',
    categoryLabel: 'Eyeglasses',
    priceInr: 2899,
    shortDescription: 'Translucent crystal-grey brow paired with dark gunmetal lower rims.',
    description:
      'Blending crisp transparency with structured metalwork, the Solis Browline frames the eyes subtly without dominating your features. Ideal for readers seeking a refined, contemporary desk-to-evening frame.',
    images: ['/images/prod-crystal-browline.jpg', '/images/prod-silver-round.jpg'],
    colors: [
      { name: 'Crystal Grey / Gunmetal', hex: '#8B95A1', image: '/images/prod-crystal-browline.jpg' },
      { name: 'Midnight Navy / Silver', hex: '#1B2F45', image: '/images/prod-navy-square.jpg' },
    ],
    frameMaterial: 'Acetate & Stainless Steel',
    frameShape: 'Browline',
    measurements: {
      frameWidthMm: 137,
      lensWidthMm: 50,
      bridgeWidthMm: 20,
      templeLengthMm: 145,
    },
    collections: ['premium-collection', 'everyday-essentials'],
    featured: true,
    badge: 'New Arrival',
    inStock: true,
    highlights: [
      'Mixed-material browline architecture',
      'Adjustable metal nose-pad arms',
      'Light translucent top rim',
    ],
  },
  {
    id: 'kensington-slim',
    sku: 'SO-EG-105',
    name: 'Kensington Executive Square',
    category: 'eyeglasses',
    categoryLabel: 'Eyeglasses',
    priceInr: 3199,
    shortDescription: 'Structured deep navy frame engineered for tailored everyday elegance.',
    description:
      'A slightly narrower square frame proportioned for sharp clarity and balanced symmetry. Its restrained satin sheen pairs cleanly with tailored shirts, knitwear, and weekend layers.',
    images: ['/images/hero-eyewear.jpg', '/images/prod-navy-square.jpg'],
    colors: [
      { name: 'Satin Navy', hex: '#102438', image: '/images/hero-eyewear.jpg' },
      { name: 'Brushed Silver', hex: '#B4BCC6', image: '/images/prod-silver-round.jpg' },
    ],
    frameMaterial: 'Acetate & Titanium Core',
    frameShape: 'Square',
    measurements: {
      frameWidthMm: 136,
      lensWidthMm: 50,
      bridgeWidthMm: 18,
      templeLengthMm: 142,
    },
    collections: ['premium-collection'],
    inStock: true,
    highlights: [
      'Reinforced metal temple core',
      'Refined satin matte navy finish',
      'Includes protective storage pouch',
    ],
  },
  {
    id: 'horizon-aviator-sun',
    sku: 'SO-SG-201',
    name: 'Horizon Silver Aviator',
    category: 'sunglasses',
    categoryLabel: 'Sunglasses',
    priceInr: 2799,
    originalPriceInr: 3599,
    shortDescription: 'Brushed silver double-bridge aviator with midnight slate gradient lenses.',
    description:
      'An enduring aviator proportion refined with a slim brushed-silver double bridge and cool navy-slate tinted lenses. Designed for bright commutes, coastal weekends, and effortless outdoor style.',
    images: ['/images/prod-aviator-sun.jpg', '/images/collection-pattern.jpg'],
    colors: [
      { name: 'Silver / Navy Slate', hex: '#64748B', image: '/images/prod-aviator-sun.jpg' },
      { name: 'Gunmetal / Smoke', hex: '#334155', image: '/images/prod-aviator-sun.jpg' },
    ],
    frameMaterial: 'Stainless Steel',
    frameShape: 'Aviator',
    measurements: {
      frameWidthMm: 142,
      lensWidthMm: 56,
      bridgeWidthMm: 17,
      templeLengthMm: 145,
    },
    uvProtection: 'UV400 tinted sun lenses (sample product spec)',
    collections: ['trending-sunglasses', 'premium-collection'],
    featured: true,
    badge: 'Trending',
    inStock: true,
    highlights: [
      'Classic double-bridge metal construction',
      'Cool gradient slate tint for bright daylight',
      'Adjustable silicone nose pads',
    ],
  },
  {
    id: 'obsidian-rect-sun',
    sku: 'SO-SG-202',
    name: 'Obsidian Geometric Sun',
    category: 'sunglasses',
    categoryLabel: 'Sunglasses',
    priceInr: 2599,
    originalPriceInr: 3199,
    shortDescription: 'Sculpted matte black rectangular sunglasses with dark smoke lenses.',
    description:
      'Clean architectural angles meet dark smoke lenses in the Obsidian Geometric. Thick chamfered acetate temples provide crisp side coverage and an unmistakable modern silhouette.',
    images: ['/images/prod-black-sun.jpg', '/images/cat-sunglasses.jpg'],
    colors: [
      { name: 'Matte Obsidian', hex: '#141619', image: '/images/prod-black-sun.jpg' },
      { name: 'Deep Navy', hex: '#13263B', image: '/images/cat-sunglasses.jpg' },
    ],
    frameMaterial: 'Sculpted Acetate',
    frameShape: 'Rectangular',
    measurements: {
      frameWidthMm: 144,
      lensWidthMm: 53,
      bridgeWidthMm: 19,
      templeLengthMm: 145,
    },
    uvProtection: 'UV400 tinted sun lenses (sample product spec)',
    collections: ['trending-sunglasses', 'everyday-essentials'],
    featured: true,
    badge: 'Save 19%',
    inStock: true,
    highlights: [
      'Crisp faceted outer rim geometry',
      'Dark smoke lenses for reduced glare',
      'Substantial yet balanced temple arms',
    ],
  },
  {
    id: 'havana-cateye-sun',
    sku: 'SO-SG-203',
    name: 'Havana Sculpted Cat-Eye',
    category: 'sunglasses',
    categoryLabel: 'Sunglasses',
    priceInr: 2699,
    originalPriceInr: 3499,
    shortDescription: 'Refined deep Havana cat-eye frame with soft smoke lenses.',
    description:
      'Subtle upward brow geometry gives the Havana Cat-Eye a poised, flattering lift without exaggeration. Finished in rich marbled tortoiseshell for warm versatility across seasons.',
    images: ['/images/prod-cat-eye-sun.jpg', '/images/sunglasses-stack.jpg'],
    colors: [
      { name: 'Havana Tortoise', hex: '#6F3D1E', image: '/images/prod-cat-eye-sun.jpg' },
      { name: 'Midnight Ink', hex: '#0D1B2A', image: '/images/cat-sunglasses.jpg' },
    ],
    frameMaterial: 'Acetate',
    frameShape: 'Cat-Eye',
    measurements: {
      frameWidthMm: 140,
      lensWidthMm: 52,
      bridgeWidthMm: 19,
      templeLengthMm: 142,
    },
    uvProtection: 'UV400 tinted sun lenses (sample product spec)',
    collections: ['trending-sunglasses'],
    featured: true,
    badge: 'Bestseller',
    inStock: true,
    highlights: [
      'Balanced subtle cat-eye lift',
      'Marbled deep Havana acetate pattern',
      'Comfortable medium-fit bridge',
    ],
  },
  {
    id: 'coastal-series-sun',
    sku: 'SO-SG-204',
    name: 'Coastal Classic Sun',
    category: 'sunglasses',
    categoryLabel: 'Sunglasses',
    priceInr: 1999,
    originalPriceInr: 2499,
    shortDescription: 'Versatile rounded-square sunglasses offered in five expressive tones.',
    description:
      'A relaxed everyday sun silhouette shaped with soft corners and a keyhole nose bridge. Offered in classic neutrals and translucent hues inspired by our seasonal acetate palette.',
    images: ['/images/sunglasses-stack.jpg', '/images/prod-cat-eye-sun.jpg'],
    colors: [
      { name: 'Forest Green', hex: '#2F6644', image: '/images/sunglasses-stack.jpg' },
      { name: 'Tortoise', hex: '#7A4A24', image: '/images/sunglasses-stack.jpg' },
      { name: 'Crystal Olive', hex: '#9BA48F', image: '/images/sunglasses-stack.jpg' },
      { name: 'Jet Black', hex: '#141414', image: '/images/sunglasses-stack.jpg' },
    ],
    frameMaterial: 'Lightweight Acetate',
    frameShape: 'Wayfarer',
    measurements: {
      frameWidthMm: 141,
      lensWidthMm: 51,
      bridgeWidthMm: 20,
      templeLengthMm: 145,
    },
    uvProtection: 'UV400 tinted sun lenses (sample product spec)',
    collections: ['trending-sunglasses', 'everyday-essentials'],
    inStock: true,
    highlights: [
      'Easy keyhole bridge silhouette',
      'Multiple everyday colourways',
      'Lightweight build for travel and weekends',
    ],
  },
  {
    id: 'noir-edition-sun',
    sku: 'SO-SG-205',
    name: 'Noir Atelier Acetate Sun',
    category: 'sunglasses',
    categoryLabel: 'Sunglasses',
    priceInr: 3799,
    shortDescription: 'Heavyweight gallery-inspired dark acetate sunglasses with crisp bevels.',
    description:
      'Cut from thicker acetate stock for sculptural depth, the Noir Atelier pairs deep obsidian frames with slate-grey lenses. A confident flagship sun piece built for lasting poise.',
    images: ['/images/cat-sunglasses.jpg', '/images/prod-black-sun.jpg'],
    colors: [
      { name: 'Deep Noir', hex: '#0E1116', image: '/images/cat-sunglasses.jpg' },
      { name: 'Slate Navy', hex: '#1A2D42', image: '/images/prod-black-sun.jpg' },
    ],
    frameMaterial: 'High-Density Acetate',
    frameShape: 'Square',
    measurements: {
      frameWidthMm: 145,
      lensWidthMm: 54,
      bridgeWidthMm: 19,
      templeLengthMm: 145,
    },
    uvProtection: 'UV400 tinted sun lenses (sample product spec)',
    collections: ['premium-collection', 'trending-sunglasses'],
    badge: 'Limited Edit',
    inStock: true,
    highlights: [
      'Sculpted beveled front face',
      'Refined dark smoke sun lenses',
      'Delivered in hard boutique case',
    ],
  },
  {
    id: 'clearview-daily-30',
    sku: 'SO-CL-301',
    name: 'ClearView Daily Soft Lenses',
    category: 'contact-lenses',
    categoryLabel: 'Contact Lenses',
    priceInr: 1499,
    originalPriceInr: 1799,
    shortDescription: 'Convenient single-use daily soft contact lens pack (30 lenses per box).',
    description:
      'Demonstration catalog listing for a 30-lens daily disposable soft lens pack. Designed for hassle-free routines without daily cleaning cases. Consult a qualified eye-care professional before choosing contact lenses.',
    images: ['/images/prod-contacts-box.jpg', '/images/cat-contacts.jpg'],
    colors: [{ name: 'Clear Tint', hex: '#DCE6F2', image: '/images/prod-contacts-box.jpg' }],
    frameMaterial: 'Not Applicable',
    frameShape: 'Not Applicable',
    contactLensSpecs: {
      lensType: 'Spherical Soft Lens (Demo Listing)',
      packSize: '30 Lenses / Box',
      replacementSchedule: 'Daily Disposable',
      materialNote: 'Sample catalog specifications — consult an optometrist for fitting',
    },
    collections: ['everyday-essentials'],
    featured: true,
    badge: 'Everyday Pack',
    inStock: true,
    highlights: [
      'Single-use daily convenience',
      'Compact travel-ready packaging',
      'Demonstration listing — not for medical prescription',
    ],
  },
  {
    id: 'aquaform-monthly-6',
    sku: 'SO-CL-302',
    name: 'AquaForm Monthly Soft Lenses',
    category: 'contact-lenses',
    categoryLabel: 'Contact Lenses',
    priceInr: 1899,
    shortDescription: 'Monthly replacement soft lens multipack (6 lenses per box).',
    description:
      'Demonstration catalog listing for a 6-lens monthly replacement pack accompanied by clean storage guidance. Always follow your eye-care practitioner’s fitting and hygiene advice before wearing contact lenses.',
    images: ['/images/cat-contacts.jpg', '/images/prod-contacts-box.jpg'],
    colors: [{ name: 'Clear Ice', hex: '#E3ECF5', image: '/images/cat-contacts.jpg' }],
    frameMaterial: 'Not Applicable',
    frameShape: 'Not Applicable',
    contactLensSpecs: {
      lensType: 'Soft Contact Lens (Demo Listing)',
      packSize: '6 Lenses / Box',
      replacementSchedule: 'Monthly Replacement',
      materialNote: 'Sample catalog specifications — consult an optometrist for fitting',
    },
    collections: ['everyday-essentials', 'premium-collection'],
    inStock: true,
    highlights: [
      'Six-lens monthly supply pack',
      'Minimal frosted case included in preview imagery',
      'Demonstration listing — consult an eye-care professional',
    ],
  },
];

export function getProductById(id: string): Product | undefined {
  return PRODUCTS.find((p) => p.id === id);
}

export function getProductsByCategory(category: ProductCategory): Product[] {
  return PRODUCTS.filter((p) => p.category === category);
}

export function getProductsByCollection(collection: CollectionTag): Product[] {
  return PRODUCTS.filter((p) => p.collections.includes(collection));
}

export function getRelatedProducts(product: Product, limit = 4): Product[] {
  const sameCategory = PRODUCTS.filter((p) => p.id !== product.id && p.category === product.category);
  const others = PRODUCTS.filter((p) => p.id !== product.id && p.category !== product.category);
  return [...sameCategory, ...others].slice(0, limit);
}

export const COLLECTION_META: Record<CollectionTag, { title: string; subtitle: string }> = {
  'bestselling-eyeglasses': {
    title: 'Bestselling Eyeglasses',
    subtitle: 'Architectural optical frames favored for everyday balance and comfort.',
  },
  'trending-sunglasses': {
    title: 'Trending Sunglasses',
    subtitle: 'Sculpted silhouettes designed for bright commutes and effortless poise.',
  },
  'everyday-essentials': {
    title: 'Everyday Essentials',
    subtitle: 'Reliable optical staples and daily lens packs crafted for simple routines.',
  },
  'premium-collection': {
    title: 'Premium Collections',
    subtitle: 'Refined titanium alloys and high-density acetates with elevated finishing.',
  },
};
