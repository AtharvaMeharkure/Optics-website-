import { useEffect, useRef } from 'react';
import { CloseIcon, UserIcon } from '../Icons/Icons';
import styles from './AccountModal.module.css';

interface AccountModalProps {
  open: boolean;
  onClose: () => void;
  onOpenWishlist: () => void;
}

export function AccountModal({ open, onClose, onOpenWishlist }: AccountModalProps) {
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  return (
    <div className={styles.overlay} role="dialog" aria-modal="true" aria-label="Account preview">
      <div className={styles.backdrop} onClick={onClose} aria-hidden="true" />
      <div className={styles.modal}>
        <button
          ref={closeRef}
          type="button"
          className={styles.closeBtn}
          aria-label="Close account dialog"
          onClick={onClose}
        >
          <CloseIcon />
        </button>
        <div className={styles.iconCircle}>
          <UserIcon width={26} height={26} />
        </div>
        <h2 className={styles.title}>Customer Account</h2>
        <p className={styles.text}>
          Sign-in and order history are prepared for backend integration. Your shopping bag and
          saved wishlist are currently stored locally in your browser.
        </p>
        <div className={styles.actions}>
          <button
            type="button"
            className="btn-primary"
            onClick={() => {
              onClose();
              onOpenWishlist();
            }}
          >
            View Saved Wishlist
          </button>
          <button type="button" className="btn-secondary" onClick={onClose}>
            Continue Browsing
          </button>
        </div>
      </div>
    </div>
  );
}
