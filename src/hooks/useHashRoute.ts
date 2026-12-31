import { useCallback, useEffect, useState } from 'react';
import type { CollectionTag, RouteState } from '../types/product';

const VALID_COLLECTIONS = new Set<CollectionTag>([
  'bestselling-eyeglasses',
  'trending-sunglasses',
  'everyday-essentials',
  'premium-collection',
]);

export function parseHash(rawHash: string): RouteState {
  const cleaned = rawHash.replace(/^#\/?/, '').trim();
  if (!cleaned) return { page: 'home' };

  const [pathPart, queryPart] = cleaned.split('?');
  const segments = pathPart.split('/').filter(Boolean);
  const params = new URLSearchParams(queryPart ?? '');
  const q = params.get('q') ?? undefined;
  const rawCol = params.get('collection') as CollectionTag | null;
  const collection = rawCol && VALID_COLLECTIONS.has(rawCol) ? rawCol : undefined;

  switch (segments[0]) {
    case 'eyeglasses':
      return { page: 'eyeglasses', searchQuery: q };
    case 'sunglasses':
      return { page: 'sunglasses', searchQuery: q };
    case 'contact-lenses':
      return { page: 'contact-lenses', searchQuery: q };
    case 'shop':
      return { page: 'shop', searchQuery: q, collection };
    case 'product':
      if (segments[1]) {
        return { page: 'product', productId: decodeURIComponent(segments[1]) };
      }
      return { page: 'shop' };
    case 'about':
      return { page: 'about' };
    case 'contact':
      return { page: 'contact' };
    case 'wishlist':
      return { page: 'wishlist' };
    default:
      return { page: 'home' };
  }
}

export function buildHash(route: RouteState): string {
  switch (route.page) {
    case 'home':
      return '#/';
    case 'product':
      return `#/product/${encodeURIComponent(route.productId ?? '')}`;
    case 'shop': {
      const params = new URLSearchParams();
      if (route.searchQuery) params.set('q', route.searchQuery);
      if (route.collection) params.set('collection', route.collection);
      const qs = params.toString();
      return qs ? `#/shop?${qs}` : '#/shop';
    }
    case 'eyeglasses':
    case 'sunglasses':
    case 'contact-lenses': {
      return route.searchQuery
        ? `#/${route.page}?q=${encodeURIComponent(route.searchQuery)}`
        : `#/${route.page}`;
    }
    default:
      return `#/${route.page}`;
  }
}

export function useHashRoute() {
  const [route, setRoute] = useState<RouteState>(() =>
    typeof window === 'undefined' ? { page: 'home' } : parseHash(window.location.hash)
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute(parseHash(window.location.hash));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  const navigate = useCallback((next: RouteState) => {
    const nextHash = buildHash(next);
    if (window.location.hash === nextHash) {
      setRoute(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } else {
      window.location.hash = nextHash;
    }
  }, []);

  return { route, navigate };
}
