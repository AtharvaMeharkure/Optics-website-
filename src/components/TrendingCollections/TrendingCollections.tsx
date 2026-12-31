import { useState } from 'react';
import { COLLECTION_META, getProductsByCollection } from '../../data/products';
import type { CollectionTag, Product, RouteState } from '../../types/product';
import { ProductCard } from '../ProductCard/ProductCard';
import { SectionHead } from '../SectionHead/SectionHead';
import styles from './TrendingCollections.module.css';

interface TrendingCollectionsProps {
  onNavigate: (route: RouteState) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, colorName: string) => void;
  onToggleWishlist: (product: Product, added: boolean) => void;
}

const COLLECTION_ORDER: CollectionTag[] = [
  'bestselling-eyeglasses',
  'trending-sunglasses',
  'everyday-essentials',
  'premium-collection',
];

export function TrendingCollections({
  onNavigate,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
}: TrendingCollectionsProps) {
  const [active, setActive] = useState<CollectionTag>('bestselling-eyeglasses');
  const products = getProductsByCollection(active);
  const meta = COLLECTION_META[active];

  return (
    <section className={styles.section} aria-labelledby="collections-heading">
      <div className="wrap">
        <SectionHead
          headingId="collections-heading"
          eyebrow="Curated Edits"
          title="Trending Collections"
          subtitle="Explore our four signature edits tailored around everyday wear, bright outdoors, and elevated materials."
          actionLabel="View This Edit"
          onAction={() => onNavigate({ page: 'shop', collection: active })}
        />

        {/* Editorial Pattern Strip */}
        <div className={styles.patternBanner} aria-hidden="true">
          <img
            src="/images/collection-pattern.jpg"
            alt=""
            loading="lazy"
            className={styles.patternImg}
          />
          <div className={styles.patternOverlay}>
            <span>Curated Silhouettes · Sample Optical Catalogue</span>
          </div>
        </div>

        {/* Accessible Tabs */}
        <div className={styles.tabs} role="tablist" aria-label="Trending collections">
          {COLLECTION_ORDER.map((key) => {
            const isActive = key === active;
            return (
              <button
                key={key}
                type="button"
                role="tab"
                aria-selected={isActive}
                className={`${styles.tab} ${isActive ? styles.tabActive : ''}`}
                onClick={() => setActive(key)}
              >
                {COLLECTION_META[key].title}
              </button>
            );
          })}
        </div>

        <p className={styles.activeSubtitle}>{meta.subtitle}</p>

        <div className={styles.grid} role="tabpanel">
          {products.slice(0, 4).map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onViewProduct={(id) => onNavigate({ page: 'product', productId: id })}
              onQuickView={onQuickView}
              onAddToCart={onAddToCart}
              onToggleWishlist={onToggleWishlist}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
