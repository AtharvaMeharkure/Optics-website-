import { useEffect, useRef, useState } from 'react';
import { useCart } from '../../context/CartContext';
import { getProductById } from '../../data/products';
import type { RouteState } from '../../types/product';
import { formatINR } from '../../utils/format';
import { formatPrescriptionSummary } from '../../utils/prescriptionValidation';
import { CheckoutModal } from '../CheckoutModal/CheckoutModal';
import { BagIcon, CloseIcon, MinusIcon, PlusIcon, TrashIcon } from '../Icons/Icons';
import styles from './CartDrawer.module.css';

interface CartDrawerProps {
  onNavigate: (route: RouteState) => void;
  onShowToast: (message: string) => void;
}

export function CartDrawer({ onNavigate, onShowToast }: CartDrawerProps) {
  const { items, totalQty, isCartOpen, closeCart, updateQty, removeItem } = useCart();
  const [isCheckoutOpen, setIsCheckoutOpen] = useState(false);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    document.body.style.overflow = isCartOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [isCartOpen]);

  useEffect(() => {
    if (isCartOpen) closeBtnRef.current?.focus();
  }, [isCartOpen]);

  useEffect(() => {
    if (!isCartOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeCart();
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, [isCartOpen, closeCart]);

  const subtotal = items.reduce((sum, item) => {
    const product = getProductById(item.productId);
    return sum + (product?.priceInr ?? 0) * item.qty;
  }, 0);

  return (
    <>
      <div
        className={`${styles.backdrop} ${isCartOpen ? styles.backdropVisible : ''}`}
        onClick={closeCart}
        aria-hidden="true"
      />

      <div
        role="dialog"
        aria-modal="true"
        aria-label="Shopping bag"
        className={`${styles.drawer} ${isCartOpen ? styles.drawerOpen : ''}`}
      >
        <div className={styles.header}>
          <h2 className={styles.title}>
            Shopping Bag
            {totalQty > 0 && <span className={styles.titleBadge}>{totalQty}</span>}
          </h2>
          <button
            ref={closeBtnRef}
            type="button"
            className={styles.closeBtn}
            aria-label="Close shopping bag"
            onClick={closeCart}
          >
            <CloseIcon />
          </button>
        </div>

        <div className={styles.body}>
          {items.length === 0 ? (
            <div className={styles.empty}>
              <div className={styles.emptyIconWrap}>
                <BagIcon width={28} height={28} />
              </div>
              <p className={styles.emptyTitle}>Your bag is empty</p>
              <p className={styles.emptyHint}>
                Explore our eyeglasses, sunglasses, and contact lenses to add items to your bag.
              </p>
              <button
                type="button"
                className="btn-primary"
                onClick={() => {
                  closeCart();
                  onNavigate({ page: 'shop' });
                }}
              >
                Explore Collection
              </button>
            </div>
          ) : (
            <ul className={styles.list}>
              {items.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                const selectedColor = product.colors.find((c) => c.name === item.colorName);
                const image = selectedColor?.image ?? product.images[0];
                const lineTotal = product.priceInr * item.qty;
                const rxLines = formatPrescriptionSummary(item.prescription);

                return (
                  <li key={item.lineId} className={styles.lineItem}>
                    <button
                      type="button"
                      className={styles.thumbBtn}
                      onClick={() => {
                        closeCart();
                        onNavigate({ page: 'product', productId: product.id });
                      }}
                      aria-label={`View ${product.name}`}
                    >
                      <img src={image} alt={product.name} className={styles.thumb} />
                    </button>

                    <div className={styles.lineInfo}>
                      <div className={styles.lineTop}>
                        <div>
                          <button
                            type="button"
                            className={styles.lineNameBtn}
                            onClick={() => {
                              closeCart();
                              onNavigate({ page: 'product', productId: product.id });
                            }}
                          >
                            {product.name}
                          </button>
                          <p className={styles.lineMeta}>
                            {product.categoryLabel} · {item.colorName}
                          </p>
                          {rxLines.length > 0 && (
                            <ul className={styles.rxSummary} aria-label="Prescription summary">
                              {rxLines.map((line) => (
                                <li key={line}>{line}</li>
                              ))}
                            </ul>
                          )}
                        </div>
                        <button
                          type="button"
                          className={styles.removeBtn}
                          aria-label={`Remove ${product.name} (${item.colorName}) from bag`}
                          onClick={() => {
                            removeItem(item.lineId);
                            onShowToast(`Removed ${product.name} from your bag`);
                          }}
                        >
                          <TrashIcon />
                        </button>
                      </div>

                      <div className={styles.lineBottom}>
                        <div className={styles.qtyControl} aria-label="Quantity selector">
                          <button
                            type="button"
                            className={styles.qtyBtn}
                            aria-label={`Decrease quantity of ${product.name}`}
                            onClick={() => updateQty(item.lineId, item.qty - 1)}
                          >
                            <MinusIcon width={14} height={14} />
                          </button>
                          <span className={`${styles.qtyValue} tabular`} aria-live="polite">
                            {item.qty}
                          </span>
                          <button
                            type="button"
                            className={styles.qtyBtn}
                            aria-label={`Increase quantity of ${product.name}`}
                            onClick={() => updateQty(item.lineId, item.qty + 1)}
                          >
                            <PlusIcon width={14} height={14} />
                          </button>
                        </div>
                        <span className={`${styles.linePrice} tabular`}>
                          {formatINR(lineTotal)}
                        </span>
                      </div>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        {items.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.totalRow}>
              <span>Subtotal</span>
              <span className={`${styles.totalAmount} tabular`}>{formatINR(subtotal)}</span>
            </div>
            <p className={styles.taxNote}>
              Taxes &amp; shipping calculated during checkout. Prices are shown in INR.
            </p>
            <button
              type="button"
              className={`btn-primary ${styles.checkoutBtn}`}
              onClick={() => {
                closeCart();
                setIsCheckoutOpen(true);
              }}
            >
              Proceed to Checkout
            </button>
          </div>
        )}
      </div>

      <CheckoutModal
        open={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
      />
    </>
  );
}
