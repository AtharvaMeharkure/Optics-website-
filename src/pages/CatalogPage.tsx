import { useMemo, useState } from 'react';
import { ProductCard } from '../components/ProductCard/ProductCard';
import { COLLECTION_META, PRODUCTS } from '../data/products';
import type {
  CollectionTag,
  FrameShape,
  Product,
  ProductCategory,
  RouteState,
  SortOption,
} from '../types/product';
import styles from './CatalogPage.module.css';

interface CatalogPageProps {
  category?: ProductCategory;
  initialCollection?: CollectionTag;
  initialSearch?: string;
  onNavigate: (route: RouteState) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, colorName: string) => void;
  onToggleWishlist: (product: Product, added: boolean) => void;
}

const CATEGORY_INFO: Record<ProductCategory | 'all', { title: string; subtitle: string }> = {
  all: {
    title: 'All Eyewear & Lenses',
    subtitle:
      'Browse the complete SHREE SHYAM OPTICS sample catalogue — optical frames, sunglasses, and contact lenses.',
  },
  eyeglasses: {
    title: 'Eyeglasses',
    subtitle:
      'Modern optical frames designed for everyday clarity, balanced comfort, and enduring style.',
  },
  sunglasses: {
    title: 'Sunglasses',
    subtitle:
      'Sculpted sun silhouettes pairing contemporary poise with UV400 tinted lenses (sample specs).',
  },
  'contact-lenses': {
    title: 'Contact Lenses',
    subtitle:
      'Everyday lens pack demonstration listings. Always consult a qualified eye-care professional before wearing contact lenses.',
  },
};

export function CatalogPage({
  category,
  initialCollection,
  initialSearch = '',
  onNavigate,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
}: CatalogPageProps) {
  const [search, setSearch] = useState(initialSearch);
  const [selectedShape, setSelectedShape] = useState<FrameShape | 'all'>('all');
  const [maxPrice, setMaxPrice] = useState<number>(5000);
  const [sortBy, setSortBy] = useState<SortOption>('featured');
  const [activeCollection, setActiveCollection] = useState<CollectionTag | 'all'>(
    initialCollection ?? 'all'
  );

  const baseProducts = useMemo(
    () => (category ? PRODUCTS.filter((p) => p.category === category) : PRODUCTS),
    [category]
  );

  const availableShapes = useMemo(() => {
    const shapes = new Set<FrameShape>();
    baseProducts.forEach((p) => {
      if (p.frameShape !== 'Not Applicable') shapes.add(p.frameShape);
    });
    return Array.from(shapes);
  }, [baseProducts]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    const list = baseProducts.filter((p) => {
      if (activeCollection !== 'all' && !p.collections.includes(activeCollection)) return false;
      if (selectedShape !== 'all' && p.frameShape !== selectedShape) return false;
      if (p.priceInr > maxPrice) return false;
      if (
        q &&
        !(
          p.name.toLowerCase().includes(q) ||
          p.shortDescription.toLowerCase().includes(q) ||
          p.frameMaterial.toLowerCase().includes(q) ||
          p.frameShape.toLowerCase().includes(q) ||
          p.colors.some((c) => c.name.toLowerCase().includes(q))
        )
      ) {
        return false;
      }
      return true;
    });

    const sorted = [...list];
    if (sortBy === 'price-asc') sorted.sort((a, b) => a.priceInr - b.priceInr);
    if (sortBy === 'price-desc') sorted.sort((a, b) => b.priceInr - a.priceInr);
    if (sortBy === 'discount') {
      sorted.sort((a, b) => {
        const dA = a.originalPriceInr ? a.originalPriceInr - a.priceInr : 0;
        const dB = b.originalPriceInr ? b.originalPriceInr - b.priceInr : 0;
        return dB - dA;
      });
    }
    return sorted;
  }, [baseProducts, activeCollection, selectedShape, maxPrice, search, sortBy]);

  const headerMeta =
    initialCollection && !category
      ? COLLECTION_META[initialCollection]
      : CATEGORY_INFO[category ?? 'all'];

  const resetFilters = () => {
    setSearch('');
    setSelectedShape('all');
    setMaxPrice(5000);
    setActiveCollection('all');
    setSortBy('featured');
  };

  return (
    <div className={styles.page}>
      {/* Banner Header */}
      <div className={styles.banner}>
        <div className="wrap">
          <nav className={styles.breadcrumb} aria-label="Breadcrumb">
            <button type="button" onClick={() => onNavigate({ page: 'home' })}>
              Home
            </button>
            <span aria-hidden="true">/</span>
            <span>{headerMeta.title}</span>
          </nav>
          <h1 className={styles.title}>{headerMeta.title}</h1>
          <p className={styles.subtitle}>{headerMeta.subtitle}</p>
        </div>
      </div>

      {/* Controls & Grid */}
      <div className={`wrap ${styles.content}`}>
        {/* Category Switcher when browsing All */}
        {!category && (
          <div className={styles.categoryPills} role="group" aria-label="Filter by category">
            <button
              type="button"
              className={`${styles.pill} ${styles.pillActive}`}
              onClick={() => onNavigate({ page: 'shop' })}
            >
              All ({PRODUCTS.length})
            </button>
            <button
              type="button"
              className={styles.pill}
              onClick={() => onNavigate({ page: 'eyeglasses' })}
            >
              Eyeglasses
            </button>
            <button
              type="button"
              className={styles.pill}
              onClick={() => onNavigate({ page: 'sunglasses' })}
            >
              Sunglasses
            </button>
            <button
              type="button"
              className={styles.pill}
              onClick={() => onNavigate({ page: 'contact-lenses' })}
            >
              Contact Lenses
            </button>
          </div>
        )}

        {/* Filter Toolbar */}
        <div className={styles.toolbar}>
          <div className={styles.searchWrap}>
            <label htmlFor="catalog-search" className="sr-only">
              Search products in this category
            </label>
            <input
              id="catalog-search"
              type="search"
              placeholder="Search name, material, or colour..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className={styles.input}
            />
          </div>

          <div className={styles.controlsRow}>
            {availableShapes.length > 0 && (
              <div className={styles.selectWrap}>
                <label htmlFor="filter-shape" className={styles.controlLabel}>
                  Shape
                </label>
                <select
                  id="filter-shape"
                  value={selectedShape}
                  onChange={(e) => setSelectedShape(e.target.value as FrameShape | 'all')}
                  className={styles.select}
                >
                  <option value="all">All Shapes</option>
                  {availableShapes.map((shape) => (
                    <option key={shape} value={shape}>
                      {shape}
                    </option>
                  ))}
                </select>
              </div>
            )}

            <div className={styles.selectWrap}>
              <label htmlFor="filter-price" className={styles.controlLabel}>
                Max Price
              </label>
              <select
                id="filter-price"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className={styles.select}
              >
                <option value={5000}>Any Price</option>
                <option value={2000}>Under ₹2,000</option>
                <option value={2800}>Under ₹2,800</option>
                <option value={3500}>Under ₹3,500</option>
              </select>
            </div>

            <div className={styles.selectWrap}>
              <label htmlFor="sort-by" className={styles.controlLabel}>
                Sort
              </label>
              <select
                id="sort-by"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                className={styles.select}
              >
                <option value="featured">Featured</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
                <option value="discount">Biggest Savings</option>
              </select>
            </div>
          </div>
        </div>

        <div className={styles.resultsBar}>
          <span>
            Showing <strong className="tabular">{filtered.length}</strong> sample{' '}
            {filtered.length === 1 ? 'product' : 'products'}
          </span>
          {(search || selectedShape !== 'all' || maxPrice < 5000 || activeCollection !== 'all') && (
            <button type="button" className={styles.clearBtn} onClick={resetFilters}>
              Clear filters
            </button>
          )}
        </div>

        {filtered.length === 0 ? (
          <div className={styles.empty}>
            <h2>No matching eyewear found</h2>
            <p>Try clearing your active filters or searching for another frame shape or finish.</p>
            <button type="button" className="btn-primary" onClick={resetFilters}>
              Reset All Filters
            </button>
          </div>
        ) : (
          <div className={styles.grid}>
            {filtered.map((product) => (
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
        )}
      </div>
    </div>
  );
}
