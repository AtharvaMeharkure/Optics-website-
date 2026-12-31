import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import type { RouteState } from '../../types/product';
import { BagIcon, HeartIcon, SparkleFrameIcon } from '../Icons/Icons';
import styles from './MobileBottomNav.module.css';

interface MobileBottomNavProps {
  currentPage: RouteState['page'];
  onNavigate: (route: RouteState) => void;
}

export function MobileBottomNav({ currentPage, onNavigate }: MobileBottomNavProps) {
  const { totalQty, toggleCart } = useCart();
  const { count: wishlistCount } = useWishlist();

  return (
    <nav className={styles.dock} aria-label="Mobile quick navigation">
      <button
        type="button"
        className={`${styles.item} ${currentPage === 'home' ? styles.active : ''}`}
        aria-current={currentPage === 'home' ? 'page' : undefined}
        onClick={() => onNavigate({ page: 'home' })}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m3 10.5 9-7 9 7V20a1 1 0 0 1-1 1h-5.5v-6h-5v6H4a1 1 0 0 1-1-1v-9.5Z" />
        </svg>
        <span>Home</span>
      </button>

      <button
        type="button"
        className={`${styles.item} ${currentPage === 'eyeglasses' ? styles.active : ''}`}
        aria-current={currentPage === 'eyeglasses' ? 'page' : undefined}
        onClick={() => onNavigate({ page: 'eyeglasses' })}
      >
        <SparkleFrameIcon width={20} height={20} />
        <span>Frames</span>
      </button>

      <button
        type="button"
        className={`${styles.item} ${currentPage === 'sunglasses' ? styles.active : ''}`}
        aria-current={currentPage === 'sunglasses' ? 'page' : undefined}
        onClick={() => onNavigate({ page: 'sunglasses' })}
      >
        <svg
          width="20"
          height="20"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.75"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2m0 16v2M4.9 4.9l1.4 1.4m11.4 11.4 1.4 1.4M2 12h2m16 0h2M4.9 19.1l1.4-1.4m11.4-11.4 1.4-1.4" />
        </svg>
        <span>Sun</span>
      </button>

      <button
        type="button"
        className={`${styles.item} ${currentPage === 'wishlist' ? styles.active : ''}`}
        aria-current={currentPage === 'wishlist' ? 'page' : undefined}
        onClick={() => onNavigate({ page: 'wishlist' })}
      >
        <span className={styles.iconWrap}>
          <HeartIcon width={20} height={20} filled={currentPage === 'wishlist' || wishlistCount > 0} />
          {wishlistCount > 0 && (
            <span className={styles.badge} aria-hidden="true">
              {wishlistCount}
            </span>
          )}
        </span>
        <span>Saved</span>
      </button>

      <button
        type="button"
        className={styles.item}
        onClick={toggleCart}
        aria-label={`Open shopping bag, ${totalQty} item${totalQty !== 1 ? 's' : ''}`}
      >
        <span className={styles.iconWrap}>
          <BagIcon width={20} height={20} />
          {totalQty > 0 && (
            <span className={styles.badge} aria-hidden="true">
              {totalQty}
            </span>
          )}
        </span>
        <span>Bag</span>
      </button>
    </nav>
  );
}
