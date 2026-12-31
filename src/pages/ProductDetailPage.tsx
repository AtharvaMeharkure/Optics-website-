import { useEffect, useState } from 'react';
import { CheckIcon, HeartIcon } from '../components/Icons/Icons';
import { PrescriptionSection } from '../components/PrescriptionSection/PrescriptionSection';
import { ProductCard } from '../components/ProductCard/ProductCard';
import { useWishlist } from '../context/WishlistContext';
import { getProductById, getRelatedProducts } from '../data/products';
import {
  EMPTY_MANUAL_PRESCRIPTION,
  type PrescriptionConfig,
} from '../types/prescription';
import type { Product, RouteState } from '../types/product';
import { formatINR, formatMeasurements, getDiscountPercent } from '../utils/format';
import {
  validatePrescriptionConfig,
  type PrescriptionValidationResult,
} from '../utils/prescriptionValidation';
import styles from './ProductDetailPage.module.css';

interface ProductDetailPageProps {
  productId: string;
  onNavigate: (route: RouteState) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (
    product: Product,
    colorName: string,
    prescription?: PrescriptionConfig
  ) => void;
  onToggleWishlist: (product: Product, added: boolean) => void;
}

const DEFAULT_RX: PrescriptionConfig = {
  option: 'have-prescription',
  lensType: 'single-vision',
  method: 'manual',
  manual: EMPTY_MANUAL_PRESCRIPTION,
};

export function ProductDetailPage({
  productId,
  onNavigate,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
}: ProductDetailPageProps) {
  const product = getProductById(productId);
  const { isWishlisted, toggleWishlist } = useWishlist();
  const [selectedColorIdx, setSelectedColorIdx] = useState(0);
  const [activeImageIdx, setActiveImageIdx] = useState(0);
  const [rx, setRx] = useState<PrescriptionConfig>(DEFAULT_RX);
  const [rxErrors, setRxErrors] = useState<PrescriptionValidationResult | null>(null);

  useEffect(() => {
    setSelectedColorIdx(0);
    setActiveImageIdx(0);
    setRx(DEFAULT_RX);
    setRxErrors(null);
  }, [productId]);

  if (!product) {
    return (
      <div className={`wrap ${styles.notFound}`}>
        <h1>Product Not Found</h1>
        <p>The eyewear item you were looking for is not available in our sample catalogue.</p>
        <button type="button" className="btn-primary" onClick={() => onNavigate({ page: 'shop' })}>
          Back to Catalogue
        </button>
      </div>
    );
  }

  const activeColor = product.colors[selectedColorIdx] ?? product.colors[0];
  const gallery = product.images;
  const heroImage = gallery[activeImageIdx] ?? activeColor?.image ?? gallery[0];
  const discount = getDiscountPercent(product.priceInr, product.originalPriceInr);
  const wishlisted = isWishlisted(product.id);
  const related = getRelatedProducts(product, 3);

  return (
    <div className={styles.page}>
      <div className="wrap">
        {/* Breadcrumb */}
        <nav className={styles.breadcrumb} aria-label="Breadcrumb">
          <button type="button" onClick={() => onNavigate({ page: 'home' })}>
            Home
          </button>
          <span aria-hidden="true">/</span>
          <button type="button" onClick={() => onNavigate({ page: product.category })}>
            {product.categoryLabel}
          </button>
          <span aria-hidden="true">/</span>
          <span>{product.name}</span>
        </nav>

        {/* Main PDP Grid */}
        <div className={styles.grid}>
          {/* Gallery */}
          <div className={styles.gallery}>
            <div className={styles.mainStage}>
              <img
                src={heroImage}
                alt={`${product.name} in ${activeColor?.name ?? 'default finish'}`}
                className={styles.mainImage}
              />
            </div>
            {gallery.length > 1 && (
              <div className={styles.thumbs}>
                {gallery.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    className={`${styles.thumbBtn} ${idx === activeImageIdx ? styles.thumbActive : ''}`}
                    aria-label={`View image ${idx + 1} of ${product.name}`}
                    onClick={() => setActiveImageIdx(idx)}
                  >
                    <img src={img} alt="" className={styles.thumbImg} />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Info Column */}
          <div className={styles.info}>
            <div className={styles.eyebrowRow}>
              <span className={styles.category}>{product.categoryLabel}</span>
              <span className={styles.sku}>SKU: {product.sku}</span>
            </div>

            <h1 className={styles.title}>{product.name}</h1>

            <div className={styles.priceRow}>
              <span className={`${styles.price} tabular`}>{formatINR(product.priceInr)}</span>
              {product.originalPriceInr && (
                <span className={`${styles.originalPrice} tabular`}>
                  {formatINR(product.originalPriceInr)}
                </span>
              )}
              {discount && <span className={styles.discount}>{discount}% OFF</span>}
            </div>

            <p className={styles.desc}>{product.description}</p>

            {/* Color Selection */}
            {product.colors.length > 0 && (
              <div className={styles.colorBlock}>
                <span className={styles.label}>
                  Selected Finish: <strong>{activeColor?.name}</strong>
                </span>
                <div className={styles.swatches}>
                  {product.colors.map((color, idx) => (
                    <button
                      key={color.name}
                      type="button"
                      className={`${styles.swatch} ${idx === selectedColorIdx ? styles.swatchActive : ''}`}
                      style={{ '--swatch-color': color.hex } as React.CSSProperties}
                      aria-label={`Select colour ${color.name}`}
                      aria-pressed={idx === selectedColorIdx}
                      onClick={() => {
                        setSelectedColorIdx(idx);
                        if (color.image) {
                          const foundIdx = gallery.indexOf(color.image);
                          if (foundIdx !== -1) setActiveImageIdx(foundIdx);
                        }
                      }}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* Prescription Power Input (Optical Eyeglasses) */}
            {product.category === 'eyeglasses' && (
              <PrescriptionSection
                value={rx}
                errors={rxErrors}
                onChange={(next) => {
                  setRx(next);
                  if (rxErrors) {
                    setRxErrors(null);
                  }
                }}
                onContactClick={() => onNavigate({ page: 'contact' })}
              />
            )}

            {/* CTA Buttons */}
            <div className={styles.actions}>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  if (product.category === 'eyeglasses') {
                    const result = validatePrescriptionConfig(rx);
                    if (!result.valid) {
                      setRxErrors(result);
                      document
                        .getElementById('rx-heading')
                        ?.scrollIntoView({ behavior: 'smooth', block: 'center' });
                      return;
                    }
                    setRxErrors(null);
                    onAddToCart(product, activeColor?.name ?? 'Standard', rx);
                  } else {
                    onAddToCart(product, activeColor?.name ?? 'Standard');
                  }
                }}
              >
                Add to Bag — {formatINR(product.priceInr)}
              </button>
              <button
                type="button"
                className={`${styles.wishBtn} ${wishlisted ? styles.wishActive : ''}`}
                aria-label={wishlisted ? 'Remove from wishlist' : 'Add to wishlist'}
                aria-pressed={wishlisted}
                onClick={() => {
                  const added = toggleWishlist(product.id);
                  onToggleWishlist(product, added);
                }}
              >
                <HeartIcon filled={wishlisted} />
                <span>{wishlisted ? 'Saved' : 'Wishlist'}</span>
              </button>
            </div>

            {/* Specifications Table */}
            <div className={styles.specCard}>
              <h2 className={styles.specHeading}>Specifications</h2>
              <dl className={styles.specList}>
                {product.frameMaterial !== 'Not Applicable' && (
                  <div className={styles.specRow}>
                    <dt>Frame Material</dt>
                    <dd>{product.frameMaterial}</dd>
                  </div>
                )}
                {product.frameShape !== 'Not Applicable' && (
                  <div className={styles.specRow}>
                    <dt>Frame Shape</dt>
                    <dd>{product.frameShape}</dd>
                  </div>
                )}
                {product.measurements && (
                  <>
                    <div className={styles.specRow}>
                      <dt>Measurement Summary</dt>
                      <dd className="tabular">{formatMeasurements(product.measurements)}</dd>
                    </div>
                    <div className={styles.specRow}>
                      <dt>Frame Width</dt>
                      <dd className="tabular">{product.measurements.frameWidthMm} mm</dd>
                    </div>
                    <div className={styles.specRow}>
                      <dt>Lens Width</dt>
                      <dd className="tabular">{product.measurements.lensWidthMm} mm</dd>
                    </div>
                    <div className={styles.specRow}>
                      <dt>Bridge Width</dt>
                      <dd className="tabular">{product.measurements.bridgeWidthMm} mm</dd>
                    </div>
                    <div className={styles.specRow}>
                      <dt>Temple Length</dt>
                      <dd className="tabular">{product.measurements.templeLengthMm} mm</dd>
                    </div>
                  </>
                )}
                {product.uvProtection && (
                  <div className={styles.specRow}>
                    <dt>UV Information</dt>
                    <dd>{product.uvProtection}</dd>
                  </div>
                )}
                {product.contactLensSpecs && (
                  <>
                    <div className={styles.specRow}>
                      <dt>Lens Type</dt>
                      <dd>{product.contactLensSpecs.lensType}</dd>
                    </div>
                    <div className={styles.specRow}>
                      <dt>Pack Size</dt>
                      <dd>{product.contactLensSpecs.packSize}</dd>
                    </div>
                    <div className={styles.specRow}>
                      <dt>Replacement Schedule</dt>
                      <dd>{product.contactLensSpecs.replacementSchedule}</dd>
                    </div>
                  </>
                )}
              </dl>
            </div>

            {/* Highlights */}
            <ul className={styles.highlights}>
              {product.highlights.map((item) => (
                <li key={item}>
                  <CheckIcon className={styles.checkIcon} />
                  <span>{item}</span>
                </li>
              ))}
            </ul>

            <p className={styles.demoDisclaimer}>
              Demonstration product listing for storefront preview. Specifications and pricing are
              illustrative and not actual store inventory or medical advice.
            </p>
          </div>
        </div>

        {/* Related Products */}
        <section className={styles.related} aria-labelledby="related-heading">
          <h2 id="related-heading" className={styles.relatedTitle}>
            You May Also Like
          </h2>
          <div className={styles.relatedGrid}>
            {related.map((item) => (
              <ProductCard
                key={item.id}
                product={item}
                onViewProduct={(id) => onNavigate({ page: 'product', productId: id })}
                onQuickView={onQuickView}
                onAddToCart={onAddToCart}
                onToggleWishlist={onToggleWishlist}
              />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
