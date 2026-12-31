import { useCallback, useEffect, useState } from 'react';
import { AccountModal } from './components/AccountModal/AccountModal';
import { CartDrawer } from './components/CartDrawer/CartDrawer';
import { Footer } from './components/Footer/Footer';
import { MobileBottomNav } from './components/MobileBottomNav/MobileBottomNav';
import { Navbar } from './components/Navbar/Navbar';
import { QuickViewModal } from './components/QuickViewModal/QuickViewModal';
import { SearchOverlay } from './components/SearchOverlay/SearchOverlay';
import { Toast } from './components/Toast/Toast';
import { CartProvider, useCart } from './context/CartContext';
import { WishlistProvider } from './context/WishlistContext';
import { useHashRoute } from './hooks/useHashRoute';
import { useToast } from './hooks/useToast';
import { AboutPage } from './pages/AboutPage';
import { CatalogPage } from './pages/CatalogPage';
import { ContactPage } from './pages/ContactPage';
import { HomePage } from './pages/HomePage';
import { ProductDetailPage } from './pages/ProductDetailPage';
import { WishlistPage } from './pages/WishlistPage';
import type { PrescriptionConfig } from './types/prescription';
import type { Product } from './types/product';

function AppShell() {
  const { route, navigate } = useHashRoute();
  const { addItem } = useCart();
  const { toast, showToast } = useToast();

  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [searchOpen, setSearchOpen] = useState(false);
  const [accountOpen, setAccountOpen] = useState(false);

  /* Dynamic SEO page titles per route */
  useEffect(() => {
    const titles: Record<string, string> = {
      home: 'SHREE SHYAM OPTICS — Modern Eyewear & Optical Boutique',
      eyeglasses: 'Eyeglasses | SHREE SHYAM OPTICS',
      sunglasses: 'Sunglasses | SHREE SHYAM OPTICS',
      'contact-lenses': 'Contact Lenses | SHREE SHYAM OPTICS',
      shop: 'All Eyewear & Lenses | SHREE SHYAM OPTICS',
      product: 'Product Details | SHREE SHYAM OPTICS',
      about: 'About Us | SHREE SHYAM OPTICS',
      contact: 'Contact | SHREE SHYAM OPTICS',
      wishlist: 'Saved Wishlist | SHREE SHYAM OPTICS',
    };
    document.title = titles[route.page] ?? titles.home;
  }, [route.page]);

  const handleAddToCart = useCallback(
    (product: Product, colorName: string, prescription?: PrescriptionConfig) => {
      addItem(product.id, colorName, 1, prescription);
      showToast(`Added ${product.name} (${colorName}) to your bag`);
    },
    [addItem, showToast]
  );

  const handleToggleWishlist = useCallback(
    (product: Product, added: boolean) => {
      showToast(
        added
          ? `Saved ${product.name} to your wishlist`
          : `Removed ${product.name} from your wishlist`
      );
    },
    [showToast]
  );

  const pageKey = `${route.page}-${route.productId ?? ''}-${route.collection ?? ''}-${route.searchQuery ?? ''}`;

  return (
    <>
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>

      <div key={`sweep-${pageKey}`} className="route-sweep" aria-hidden="true" />

      <Navbar
        currentPage={route.page}
        onNavigate={navigate}
        onOpenSearch={() => setSearchOpen(true)}
        onOpenAccount={() => setAccountOpen(true)}
      />

      <main id="main-content" key={pageKey} className="page-slide">
        {route.page === 'home' && (
          <HomePage
            onNavigate={navigate}
            onQuickView={setQuickViewProduct}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {route.page === 'eyeglasses' && (
          <CatalogPage
            key="eyeglasses"
            category="eyeglasses"
            initialSearch={route.searchQuery}
            onNavigate={navigate}
            onQuickView={setQuickViewProduct}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {route.page === 'sunglasses' && (
          <CatalogPage
            key="sunglasses"
            category="sunglasses"
            initialSearch={route.searchQuery}
            onNavigate={navigate}
            onQuickView={setQuickViewProduct}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {route.page === 'contact-lenses' && (
          <CatalogPage
            key="contact-lenses"
            category="contact-lenses"
            initialSearch={route.searchQuery}
            onNavigate={navigate}
            onQuickView={setQuickViewProduct}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {route.page === 'shop' && (
          <CatalogPage
            key={`shop-${route.collection ?? 'all'}-${route.searchQuery ?? ''}`}
            initialCollection={route.collection}
            initialSearch={route.searchQuery}
            onNavigate={navigate}
            onQuickView={setQuickViewProduct}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {route.page === 'product' && route.productId && (
          <ProductDetailPage
            productId={route.productId}
            onNavigate={navigate}
            onQuickView={setQuickViewProduct}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
          />
        )}

        {route.page === 'about' && <AboutPage onNavigate={navigate} />}

        {route.page === 'contact' && <ContactPage />}

        {route.page === 'wishlist' && (
          <WishlistPage
            onNavigate={navigate}
            onQuickView={setQuickViewProduct}
            onAddToCart={handleAddToCart}
            onToggleWishlist={handleToggleWishlist}
          />
        )}
      </main>

      <Footer onNavigate={navigate} onShowToast={showToast} />

      <MobileBottomNav currentPage={route.page} onNavigate={navigate} />

      <CartDrawer onNavigate={navigate} onShowToast={showToast} />

      <QuickViewModal
        product={quickViewProduct}
        onClose={() => setQuickViewProduct(null)}
        onAddToCart={handleAddToCart}
        onViewDetails={(id) => navigate({ page: 'product', productId: id })}
        onToggleWishlist={handleToggleWishlist}
      />

      <SearchOverlay
        open={searchOpen}
        onClose={() => setSearchOpen(false)}
        onNavigate={navigate}
      />

      <AccountModal
        open={accountOpen}
        onClose={() => setAccountOpen(false)}
        onOpenWishlist={() => navigate({ page: 'wishlist' })}
      />

      <Toast message={toast.message} visible={toast.visible} />
    </>
  );
}

export default function App() {
  return (
    <WishlistProvider>
      <CartProvider>
        <AppShell />
      </CartProvider>
    </WishlistProvider>
  );
}
