export interface TrustPillar {
  id: string;
  title: string;
  description: string;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  category: string;
  quote: string;
}

export interface CategoryCardInfo {
  id: 'eyeglasses' | 'sunglasses' | 'contact-lenses';
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  ctaLabel: string;
}

export const CATEGORY_CARDS: CategoryCardInfo[] = [
  {
    id: 'eyeglasses',
    title: 'Eyeglasses',
    description: 'Modern optical frames for everyday vision and personal style.',
    image: '/images/cat-eyeglasses.jpg',
    imageAlt: 'Classic tortoiseshell and brushed silver optical eyeglasses on soft ivory stone',
    ctaLabel: 'Explore Eyeglasses',
  },
  {
    id: 'sunglasses',
    title: 'Sunglasses',
    description: 'Statement eyewear with style and UV protection.',
    image: '/images/cat-sunglasses.jpg',
    imageAlt: 'Sculpted obsidian black acetate sunglasses resting on pale slate stone',
    ctaLabel: 'Shop Sunglasses',
  },
  {
    id: 'contact-lenses',
    title: 'Contact Lenses',
    description: 'Comfortable vision solutions for everyday life.',
    image: '/images/cat-contacts.jpg',
    imageAlt: 'Clear curved contact lens beside a minimalist frosted optical case',
    ctaLabel: 'Explore Contact Lenses',
  },
];

export const TRUST_PILLARS: TrustPillar[] = [
  {
    id: 'quality',
    title: 'Quality-Assured Eyewear',
    description:
      'Every frame in our collection is selected for balanced weight, smooth hinge action, and enduring finish.',
  },
  {
    id: 'comfort',
    title: 'Comfortable Everyday Designs',
    description:
      'Thoughtful bridge geometry and lightweight materials shaped for hours of effortless daily wear.',
  },
  {
    id: 'style',
    title: 'Style for Every Personality',
    description:
      'From architectural acetates to minimalist metals, silhouettes built to complement diverse faces and wardrobes.',
  },
  {
    id: 'service',
    title: 'Customer-Focused Service',
    description:
      'Straightforward browsing, transparent INR pricing, and attentive support at every step of your selection.',
  },
  {
    id: 'assistance',
    title: 'Reliable Optical Assistance',
    description:
      'Clear frame measurements and practical guidance to help you compare sizes and styles with confidence.',
  },
];

/* Demonstration placeholder reviews — clearly labeled as demo content in the UI */
export const DEMO_TESTIMONIALS: Testimonial[] = [
  {
    id: 'demo-1',
    name: 'Rohan K.',
    city: 'Sample Review',
    category: 'Eyeglasses',
    quote:
      'The matte navy square frame feels impressively light during long workdays, and the clean finish works effortlessly with both formal and casual outfits.',
  },
  {
    id: 'demo-2',
    name: 'Ananya M.',
    city: 'Sample Review',
    category: 'Sunglasses',
    quote:
      'Loved how easy it was to compare frame dimensions before choosing. The Havana cat-eye sunglasses arrived thoughtfully presented and fit comfortably.',
  },
  {
    id: 'demo-3',
    name: 'Vikram S.',
    city: 'Sample Review',
    category: 'Eyeglasses',
    quote:
      'Simple, refined designs without unnecessary clutter. The brushed silver round pair has quickly become my everyday go-to.',
  },
];
