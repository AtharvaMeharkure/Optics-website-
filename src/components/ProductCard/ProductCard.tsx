import { useEffect, useRef, useState } from 'react';
import { useWishlist } from '../../context/WishlistContext';
import type { Product } from '../../types/product';
import { formatINR, formatMeasurements, getDiscountPercent } from '../../utils/format';
import { EyeIcon, HeartIcon } from '../Icons/Icons';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
  onViewProduct: (productId: string) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, colorName: string) => void;
  onToggleWishlist: (product: Product, added: boolean) => void;
}

export function ProductCard({
  product,
  onViewProduct,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
}: ProductCardProps) {
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [addedTick, setAddedTick] = useState(false);
  const [wishShake, setWishShake] = useState(false);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, gx: 50, gy: 50, active: false });
  const tickTimer = useRef<number | null>(null);
  const { isWishlisted, toggleWishlist } = useWishlist();
  const wishlisted = isWishlisted(product.id);

  useEffect(() => {
    return () => {
      if (tickTimer.current) window.clearTimeout(tickTimer.current);
    };
  }, []);

  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0];
  const displayImage = activeColor?.image ?? product.images[0];
  const discount = getDiscountPercent(product.priceInr, product.originalPriceInr);

  const handleAdd = () => {
    onAddToCart(product, activeColor?.name ?? 'Standard');
    setAddedTick(true);
    if (tickTimer.current) window.clearTimeout(tickTimer.current);
    tickTimer.current = window.setTimeout(() => setAddedTick(false), 1400);
  };

  const handleWishlist = () => {
    const added = toggleWishlist(product.id);
    onToggleWishlist(product, added);
    setWishShake(true);
    window.setTimeout(() => setWishShake(false), 420);
  };

  const handleMove = (e: React.PointerEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = (e.clientX - rect.left) / Math.max(1, rect.width);
    const y = (e.clientY - rect.top) / Math.max(1, rect.height);
    setTilt({
      rx: (0.5 - y) * 10,
      ry: (x - 0.5) * 12,
      gx: x * 100,
      gy: y * 100,
      active: true,
    });
  };

  const handleLeave = () => {
    setTilt((prev) => ({ ...prev, rx: 0, ry: 0, active: false }));
  };

  return (
    <article
      className={`${styles.card} ${tilt.active ? styles.cardTilted : ''}`}
      aria-label={product.name}
      onPointerMove={handleMove}
      onPointerLeave={handleLeave}
      style={
        {
          '--tilt-rx': `${tilt.rx}deg`,
          '--tilt-ry': `${tilt.ry}deg`,
          '--glare-x': `${tilt.gx}%`,
          '--glare-y': `${tilt.gy}%`,
        } as React.CSSProperties
      }
    >
      <div className={styles.glare} aria-hidden="true" />

      {/* Image Stage */}
      <div className={styles.imageStage}>
        <button
          type="button"
          className={styles.imageBtn}
          onClick={() => onViewProduct(product.id)}
          aria-label={`View details for ${product.name}`}
        >
          <img
            src={displayImage}
            alt={`${product.name} in ${activeColor?.name ?? 'default finish'}`}
            loading="lazy"
            className={styles.image}
          />
        </button>

        {/* Top-left badge */}
        {(product.badge || discount) && (
          <div className={styles.badgeGroup}>
            {product.badge && <span className={styles.badge}>{product.badge}</span>}
            {discount && <span className={styles.discountBadge}>{discount}% OFF</span>}
          </div>
        )}

        {/* Top-right wishlist */}
        <button
          type="button"
          className={`${styles.wishlistBtn} ${wishlisted ? styles.wishlisted : ''} ${wishShake ? styles.softShake : ''}`}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          aria-pressed={wishlisted}
          onClick={handleWishlist}
        >
          <HeartIcon width={17} height={17} filled={wishlisted} />
        </button>

        {/* Hover Quick View */}
        <button
          type="button"
          className={styles.quickViewBtn}
          onClick={() => onQuickView(product)}
          aria-label={`Quick view ${product.name}`}
        >
          <EyeIcon width={15} height={15} />
          Quick View
        </button>
      </div>

      {/* Content */}
      <div className={styles.body}>
        <div className={styles.metaRow}>
          <span className={styles.category}>{product.categoryLabel}</span>
          {product.measurements && (
            <span className={`${styles.specRuler} tabular`}>
              {formatMeasurements(product.measurements)}
            </span>
          )}
          {product.contactLensSpecs && (
            <span className={styles.specRuler}>{product.contactLensSpecs.packSize}</span>
          )}
        </div>

        <h3 className={styles.name}>
          <button
            type="button"
            className={styles.nameBtn}
            onClick={() => onViewProduct(product.id)}
          >
            {product.name}
          </button>
        </h3>

        {/* Color Swatches */}
        {product.colors.length > 0 && (
          <div className={styles.swatches} role="group" aria-label="Available colours">
            {product.colors.map((color, idx) => (
              <button
                key={color.name}
                type="button"
                className={`${styles.swatch} ${idx === selectedColorIdx ? styles.swatchActive : ''}`}
                style={{ '--swatch-color': color.hex } as React.CSSProperties}
                aria-label={`Select colour ${color.name}`}
                aria-pressed={idx === selectedColorIdx}
                title={color.name}
                onClick={() => setSelectedColorIdx(idx)}
              />
            ))}
            <span className={styles.colorLabel}>{activeColor?.name}</span>
          </div>
        )}

        {/* Footer: Price + Button-to-Tick */}
        <div className={styles.footer}>
          <div className={styles.priceGroup}>
            <span className={`${styles.price} tabular`}>{formatINR(product.priceInr)}</span>
            {product.originalPriceInr && (
              <span className={`${styles.originalPrice} tabular`}>
                {formatINR(product.originalPriceInr)}
              </span>
            )}
          </div>
          <button
            type="button"
            className={`${styles.addBtn} ${addedTick ? styles.addBtnTicked : ''}`}
            onClick={handleAdd}
            aria-label={`Add ${product.name} in ${activeColor?.name ?? 'Standard'} to bag`}
          >
            {addedTick ? (
              <span className={styles.tickContent}>
                <svg
                  className={styles.tickSvg}
                  width="14"
                  height="14"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="m5 13 4 4L19 7" />
                </svg>
                Added
              </span>
            ) : (
              'Add to Bag'
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
