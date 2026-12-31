import { useEffect, useRef, useState } from 'react';
import { useWishlist } from '../../context/WishlistContext';
import type { Product } from '../../types/product';
import { formatINR, formatMeasurements, getDiscountPercent } from '../../utils/format';
import { CloseIcon, HeartIcon } from '../Icons/Icons';
import styles from './QuickViewModal.module.css';

interface QuickViewModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, colorName: string) => void;
  onViewDetails: (productId: string) => void;
  onToggleWishlist: (product: Product, added: boolean) => void;
}

export function QuickViewModal({
  product,
  onClose,
  onAddToCart,
  onViewDetails,
  onToggleWishlist,
}: QuickViewModalProps) {
  const [colorIdx, setColorIdx] = useState(0);
  const { isWishlisted, toggleWishlist } = useWishlist();
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    setColorIdx(0);
  }, [product?.id]);

  useEffect(() => {
    if (!product) return;
    closeRef.current?.focus();
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', onKey);
    };
  }, [product, onClose]);

  if (!product) return null;

  const activeColor = product.colors[colorIdx] ?? product.colors[0];
  const displayImage = activeColor?.image ?? product.images[0];
  const discount = getDiscountPercent(product.priceInr, product.originalPriceInr);
  const wishlisted = isWishlisted(product.id);

  return (
    <div
      className={styles.overlay}
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${product.name}`}
    >
      <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />
      <div className={styles.modal}>
        <button
          ref={closeRef}
          type="button"
          className={styles.closeBtn}
          aria-label="Close quick view"
          onClick={onClose}
        >
          <CloseIcon />
        </button>

        <div className={styles.imagePane}>
          <img
            src={displayImage}
            alt={`${product.name} in ${activeColor?.name ?? 'default finish'}`}
            className={styles.image}
          />
        </div>

        <div className={styles.infoPane}>
          <span className={styles.category}>{product.categoryLabel}</span>
          <h2 className={styles.title}>{product.name}</h2>

          <div className={styles.priceRow}>
            <span className={`${styles.price} tabular`}>{formatINR(product.priceInr)}</span>
            {product.originalPriceInr && (
              <span className={`${styles.originalPrice} tabular`}>
                {formatINR(product.originalPriceInr)}
              </span>
            )}
            {discount && <span className={styles.discount}>{discount}% OFF</span>}
          </div>

          <p className={styles.desc}>{product.shortDescription}</p>

          {product.colors.length > 0 && (
            <div className={styles.colorBlock}>
              <span className={styles.label}>
                Finish: <strong>{activeColor?.name}</strong>
              </span>
              <div className={styles.swatches}>
                {product.colors.map((color, idx) => (
                  <button
                    key={color.name}
                    type="button"
                    className={`${styles.swatch} ${idx === colorIdx ? styles.swatchActive : ''}`}
                    style={{ '--swatch-color': color.hex } as React.CSSProperties}
                    aria-label={`Select colour ${color.name}`}
                    aria-pressed={idx === colorIdx}
                    onClick={() => setColorIdx(idx)}
                  />
                ))}
              </div>
            </div>
          )}

          <dl className={styles.specs}>
            {product.frameShape !== 'Not Applicable' && (
              <div>
                <dt>Shape</dt>
                <dd>{product.frameShape}</dd>
              </div>
            )}
            {product.frameMaterial !== 'Not Applicable' && (
              <div>
                <dt>Material</dt>
                <dd>{product.frameMaterial}</dd>
              </div>
            )}
            {product.measurements && (
              <div>
                <dt>Dimensions</dt>
                <dd className="tabular">{formatMeasurements(product.measurements)}</dd>
              </div>
            )}
            {product.contactLensSpecs && (
              <>
                <div>
                  <dt>Pack Size</dt>
                  <dd>{product.contactLensSpecs.packSize}</dd>
                </div>
                <div>
                  <dt>Schedule</dt>
                  <dd>{product.contactLensSpecs.replacementSchedule}</dd>
                </div>
              </>
            )}
          </dl>

          <div className={styles.actions}>
            <button
              type="button"
              className="btn-primary"
              onClick={() => {
                onAddToCart(product, activeColor?.name ?? 'Standard');
                onClose();
              }}
            >
              Add to Bag
            </button>
            <button
              type="button"
              className={styles.wishBtn}
              aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
              aria-pressed={wishlisted}
              onClick={() => {
                const added = toggleWishlist(product.id);
                onToggleWishlist(product, added);
              }}
            >
              <HeartIcon filled={wishlisted} />
            </button>
          </div>

          <button
            type="button"
            className={styles.detailLink}
            onClick={() => {
              onClose();
              onViewDetails(product.id);
            }}
          >
            View full specifications →
          </button>
        </div>
      </div>
    </div>
  );
}
