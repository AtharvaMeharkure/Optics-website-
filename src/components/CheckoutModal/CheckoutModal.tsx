import { useEffect, useRef, useState, type FormEvent } from 'react';
import { useCart } from '../../context/CartContext';
import { getProductById } from '../../data/products';
import { formatINR } from '../../utils/format';
import { formatPrescriptionSummary } from '../../utils/prescriptionValidation';
import { CloseIcon } from '../Icons/Icons';
import styles from './CheckoutModal.module.css';

interface CheckoutModalProps {
  open: boolean;
  onClose: () => void;
}

interface FormState {
  fullName: string;
  email: string;
  phone: string;
  address: string;
  city: string;
  pincode: string;
}

const EMPTY_FORM: FormState = {
  fullName: '',
  email: '',
  phone: '',
  address: '',
  city: '',
  pincode: '',
};

export function CheckoutModal({ open, onClose }: CheckoutModalProps) {
  const { items } = useCart();
  const [form, setForm] = useState<FormState>(EMPTY_FORM);
  const [submittedPreview, setSubmittedPreview] = useState(false);
  const [error, setError] = useState('');
  const firstRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setSubmittedPreview(false);
      setError('');
      setTimeout(() => firstRef.current?.focus(), 40);
    }
  }, [open]);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const subtotal = items.reduce((sum, item) => {
    const product = getProductById(item.productId);
    return sum + (product?.priceInr ?? 0) * item.qty;
  }, 0);

  const update = (field: keyof FormState) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (error) setError('');
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (
      form.fullName.trim().length < 2 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim()) ||
      !/^\d{10}$/.test(form.phone.trim()) ||
      form.address.trim().length < 5 ||
      form.city.trim().length < 2 ||
      !/^\d{6}$/.test(form.pincode.trim())
    ) {
      setError(
        'Please complete all shipping fields with a valid email, 10-digit phone number, and 6-digit pincode.'
      );
      return;
    }
    setError('');
    setSubmittedPreview(true);
  };

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label="Checkout preview">
      <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />
      <div className={styles.modal}>
        <div className={styles.header}>
          <div>
            <h2 className={styles.title}>Checkout Interface Preview</h2>
            <p className={styles.subtitle}>Integration-ready structure · Payments not connected</p>
          </div>
          <button
            type="button"
            className={styles.closeBtn}
            aria-label="Close checkout"
            onClick={onClose}
          >
            <CloseIcon />
          </button>
        </div>

        {submittedPreview ? (
          <div className={styles.previewState}>
            <div className={styles.noticeBanner}>
              <strong>No payment was processed.</strong> This storefront is a frontend preview —
              order submission and payment gateway integration are ready to be connected to your
              backend.
            </div>
            <div className={styles.summaryBox}>
              <h3>Order Payload Ready</h3>
              <p>
                Customer: {form.fullName} ({form.email})
              </p>
              <p>
                Destination: {form.address}, {form.city} — {form.pincode}
              </p>
              <p className="tabular">
                Items: {items.reduce((s, i) => s + i.qty, 0)} · Subtotal: {formatINR(subtotal)}
              </p>
            </div>
            <button type="button" className="btn-primary" onClick={onClose}>
              Return to Store
            </button>
          </div>
        ) : (
          <form className={styles.body} onSubmit={handleSubmit} noValidate>
            <div className={styles.noticeBanner}>
              Demo mode: No real transactions occur. Connect your preferred payment gateway (e.g.,
              Razorpay or Stripe) here when launching.
            </div>

            <div className={styles.summaryStrip}>
              {items.map((item) => {
                const product = getProductById(item.productId);
                if (!product) return null;
                const rxLines = formatPrescriptionSummary(item.prescription);
                return (
                  <div key={item.lineId} className={styles.summaryRow}>
                    <span>
                      {product.name} ({item.colorName}) × {item.qty}
                      {rxLines.length > 0 && (
                        <>
                          <br />
                          <small>{rxLines.join(' · ')}</small>
                        </>
                      )}
                    </span>
                    <span className="tabular">{formatINR(product.priceInr * item.qty)}</span>
                  </div>
                );
              })}
              <div className={styles.summaryTotal}>
                <span>Subtotal</span>
                <span className="tabular">{formatINR(subtotal)}</span>
              </div>
            </div>

            <div className={styles.grid}>
              <div className={styles.field}>
                <label htmlFor="co-name" className={styles.label}>
                  Full Name
                </label>
                <input
                  ref={firstRef}
                  id="co-name"
                  className={styles.input}
                  value={form.fullName}
                  onChange={update('fullName')}
                  placeholder="Enter full name"
                  autoComplete="name"
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="co-email" className={styles.label}>
                  Email Address
                </label>
                <input
                  id="co-email"
                  type="email"
                  className={styles.input}
                  value={form.email}
                  onChange={update('email')}
                  placeholder="name@example.com"
                  autoComplete="email"
                />
              </div>
            </div>

            <div className={styles.grid}>
              <div className={styles.field}>
                <label htmlFor="co-phone" className={styles.label}>
                  Phone Number (10 digits)
                </label>
                <input
                  id="co-phone"
                  type="tel"
                  maxLength={10}
                  className={styles.input}
                  value={form.phone}
                  onChange={update('phone')}
                  placeholder="10-digit mobile number"
                  autoComplete="tel"
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="co-pincode" className={styles.label}>
                  Pincode (6 digits)
                </label>
                <input
                  id="co-pincode"
                  maxLength={6}
                  className={styles.input}
                  value={form.pincode}
                  onChange={update('pincode')}
                  placeholder="6-digit pincode"
                  autoComplete="postal-code"
                />
              </div>
            </div>

            <div className={styles.grid}>
              <div className={styles.field}>
                <label htmlFor="co-address" className={styles.label}>
                  Delivery Address
                </label>
                <input
                  id="co-address"
                  className={styles.input}
                  value={form.address}
                  onChange={update('address')}
                  placeholder="House/Flat, Street, Locality"
                  autoComplete="street-address"
                />
              </div>
              <div className={styles.field}>
                <label htmlFor="co-city" className={styles.label}>
                  City
                </label>
                <input
                  id="co-city"
                  className={styles.input}
                  value={form.city}
                  onChange={update('city')}
                  placeholder="City"
                  autoComplete="address-level2"
                />
              </div>
            </div>

            {error && (
              <p className={styles.errorText} role="alert">
                {error}
              </p>
            )}

            <button type="submit" className={`btn-primary ${styles.submitBtn}`}>
              Validate &amp; Preview Order Summary
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
