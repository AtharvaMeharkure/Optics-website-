import { useEffect, useMemo, useRef, useState } from 'react';
import { PRODUCTS } from '../../data/products';
import type { RouteState } from '../../types/product';
import { formatINR } from '../../utils/format';
import { CloseIcon, SearchIcon } from '../Icons/Icons';
import styles from './SearchOverlay.module.css';

interface SearchOverlayProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (route: RouteState) => void;
}

export function SearchOverlay({ open, onClose, onNavigate }: SearchOverlayProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (!open) return;
    setTimeout(() => inputRef.current?.focus(), 40);
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [open, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return PRODUCTS.slice(0, 6);
    return PRODUCTS.filter(
      (p) =>
        p.name.toLowerCase().includes(q) ||
        p.categoryLabel.toLowerCase().includes(q) ||
        p.frameShape.toLowerCase().includes(q) ||
        p.frameMaterial.toLowerCase().includes(q) ||
        p.colors.some((c) => c.name.toLowerCase().includes(q))
    );
  }, [query]);

  if (!open) return null;

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label="Search eyewear">
      <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />
      <div className={styles.panel}>
        <div className="wrap">
          <div className={styles.searchBar}>
            <SearchIcon className={styles.searchIcon} />
            <label htmlFor="global-search-input" className="sr-only">
              Search eyeglasses, sunglasses, or contact lenses
            </label>
            <input
              ref={inputRef}
              id="global-search-input"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search frames, shapes (Square, Aviator, Round), materials, or colours..."
              className={styles.input}
            />
            <button
              type="button"
              className={styles.closeBtn}
              aria-label="Close search"
              onClick={onClose}
            >
              <CloseIcon />
            </button>
          </div>

          <div className={styles.resultsArea}>
            <div className={styles.resultsHead}>
              <span>
                {query.trim()
                  ? `${results.length} result${results.length !== 1 ? 's' : ''} for "${query.trim()}"`
                  : 'Popular from our sample collection'}
              </span>
              {query.trim() && (
                <button
                  type="button"
                  className={styles.viewAllBtn}
                  onClick={() => {
                    onNavigate({ page: 'shop', searchQuery: query.trim() });
                    onClose();
                  }}
                >
                  Open full catalogue →
                </button>
              )}
            </div>

            {results.length === 0 ? (
              <p className={styles.empty}>
                No eyewear matched your search. Try searching for &ldquo;Square&rdquo;,
                &ldquo;Tortoise&rdquo;, &ldquo;Aviator&rdquo;, or &ldquo;Daily&rdquo;.
              </p>
            ) : (
              <ul className={styles.list}>
                {results.slice(0, 6).map((product) => (
                  <li key={product.id}>
                    <button
                      type="button"
                      className={styles.resultItem}
                      onClick={() => {
                        onNavigate({ page: 'product', productId: product.id });
                        onClose();
                      }}
                    >
                      <img src={product.images[0]} alt="" className={styles.thumb} />
                      <div className={styles.itemMeta}>
                        <span className={styles.itemName}>{product.name}</span>
                        <span className={styles.itemSub}>
                          {product.categoryLabel}
                          {product.frameShape !== 'Not Applicable' ? ` · ${product.frameShape}` : ''}
                        </span>
                      </div>
                      <span className={`${styles.itemPrice} tabular`}>
                        {formatINR(product.priceInr)}
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
