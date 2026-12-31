import { HeartIcon } from '../components/Icons/Icons';
import { ProductCard } from '../components/ProductCard/ProductCard';
import { useWishlist } from '../context/WishlistContext';
import { PRODUCTS } from '../data/products';
import type { Product, RouteState } from '../types/product';
import styles from './SimplePages.module.css';

interface WishlistPageProps {
  onNavigate: (route: RouteState) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, colorName: string) => void;
  onToggleWishlist: (product: Product, added: boolean) => void;
}

export function WishlistPage({
  onNavigate,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
}: WishlistPageProps) {
  const { ids } = useWishlist();
  const savedProducts = PRODUCTS.filter((p) => ids.includes(p.id));

  return (
    <div className={styles.page}>
      <div className={styles.banner}>
        <div className="wrap">
          <h1 className={styles.title}>Saved Wishlist</h1>
          <p className={styles.subtitle}>
            Keep track of the eyeglasses, sunglasses, and lens packs you want to compare later.
          </p>
        </div>
      </div>

      <div className={`wrap ${styles.section}`}>
        {savedProducts.length === 0 ? (
          <div className={styles.emptyBox}>
            <HeartIcon width={32} height={32} />
            <h2>Your wishlist is empty</h2>
            <p>Tap the heart icon on any frame to save it here while you browse.</p>
            <button
              type="button"
              className="btn-primary"
              onClick={() => onNavigate({ page: 'shop' })}
            >
              Explore Eyewear
            </button>
          </div>
        ) : (
          <div className={styles.cardGrid}>
            {savedProducts.map((product) => (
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
