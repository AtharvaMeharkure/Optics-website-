import { useCallback, useEffect, useRef, useState } from 'react';
import { useCart } from '../../context/CartContext';
import { useWishlist } from '../../context/WishlistContext';
import type { RouteState } from '../../types/product';
import {
  BagIcon,
  BrandMark,
  CloseIcon,
  HeartIcon,
  SearchIcon,
  UserIcon,
} from '../Icons/Icons';
import styles from './Navbar.module.css';

interface NavbarProps {
  currentPage: RouteState['page'];
  onNavigate: (route: RouteState) => void;
  onOpenSearch: () => void;
  onOpenAccount: () => void;
}

const NAV_LINKS: Array<{ page: RouteState['page']; label: string; href: string }> = [
  { page: 'home', label: 'Home', href: '#/' },
  { page: 'eyeglasses', label: 'Eyeglasses', href: '#/eyeglasses' },
  { page: 'sunglasses', label: 'Sunglasses', href: '#/sunglasses' },
  { page: 'contact-lenses', label: 'Contact Lenses', href: '#/contact-lenses' },
  { page: 'about', label: 'About Us', href: '#/about' },
  { page: 'contact', label: 'Contact', href: '#/contact' },
];

export function Navbar({
  currentPage,
  onNavigate,
  onOpenSearch,
  onOpenAccount,
}: NavbarProps) {
  const { totalQty, toggleCart } = useCart();
  const { count: wishlistCount } = useWishlist();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  const closeMenu = useCallback(() => setMenuOpen(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        closeMenu();
        toggleRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [menuOpen, closeMenu]);

  useEffect(() => {
    document.body.style.overflow = menuOpen ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [menuOpen]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, page: RouteState['page']) => {
    e.preventDefault();
    closeMenu();
    onNavigate({ page });
  };

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`wrap ${styles.inner}`}>
        {/* Brand Logo */}
        <a
          href="#/"
          className={styles.logo}
          onClick={(e) => handleLinkClick(e, 'home')}
          aria-label="SHREE SHYAM OPTICS — Home"
        >
          <BrandMark className={styles.logoMark} />
          <span className={styles.logoText}>
            SHREE SHYAM <span className={styles.logoSub}>OPTICS</span>
          </span>
        </a>

        {/* Desktop Nav */}
        <nav className={styles.desktopNav} aria-label="Main navigation">
          <ul className={styles.links}>
            {NAV_LINKS.map(({ page, label, href }) => {
              const isActive = currentPage === page;
              return (
                <li key={page}>
                  <a
                    href={href}
                    className={`${styles.link} ${isActive ? styles.linkActive : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => handleLinkClick(e, page)}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Functional Icons */}
        <div className={styles.actions}>
          <button
            type="button"
            className={styles.iconBtn}
            aria-label="Search eyewear"
            onClick={onOpenSearch}
          >
            <SearchIcon />
          </button>

          <button
            type="button"
            className={`${styles.iconBtn} ${styles.hideMobileIcon}`}
            aria-label="Account"
            onClick={onOpenAccount}
          >
            <UserIcon />
          </button>

          <button
            type="button"
            className={`${styles.iconBtn} ${styles.hideMobileIcon}`}
            aria-label={`Wishlist, ${wishlistCount} item${wishlistCount !== 1 ? 's' : ''}`}
            onClick={() => onNavigate({ page: 'wishlist' })}
          >
            <HeartIcon filled={wishlistCount > 0} />
            {wishlistCount > 0 && (
              <span className={styles.badge} aria-hidden="true">
                {wishlistCount}
              </span>
            )}
          </button>

          <button
            id="open-cart-btn"
            type="button"
            className={`${styles.iconBtn} ${styles.hideMobileIcon}`}
            aria-label={`Shopping bag, ${totalQty} item${totalQty !== 1 ? 's' : ''}`}
            onClick={toggleCart}
          >
            <BagIcon />
            {totalQty > 0 && (
              <span className={styles.badge} aria-hidden="true">
                {totalQty}
              </span>
            )}
          </button>

          {/* Mobile Hamburger */}
          <button
            ref={toggleRef}
            type="button"
            className={styles.hamburger}
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span className={`${styles.bar} ${menuOpen ? styles.barOpen1 : ''}`} />
            <span className={`${styles.bar} ${menuOpen ? styles.barOpen2 : ''}`} />
            <span className={`${styles.bar} ${menuOpen ? styles.barOpen3 : ''}`} />
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          className={styles.mobileBackdrop}
          onClick={closeMenu}
          aria-hidden="true"
        />
      )}
      {menuOpen && (
        <div
          id="mobile-menu"
          ref={menuRef}
          className={styles.mobileMenu}
          role="dialog"
          aria-modal="true"
          aria-label="Mobile navigation"
        >
          <div className={styles.mobileHeader}>
            <span className={styles.logoText}>
              SHREE SHYAM <span className={styles.logoSub}>OPTICS</span>
            </span>
            <button
              type="button"
              className={styles.iconBtn}
              aria-label="Close navigation menu"
              onClick={closeMenu}
            >
              <CloseIcon />
            </button>
          </div>
          <ul className={styles.mobileLinks}>
            {NAV_LINKS.map(({ page, label, href }) => {
              const isActive = currentPage === page;
              return (
                <li key={page}>
                  <a
                    href={href}
                    className={`${styles.mobileLink} ${isActive ? styles.mobileLinkActive : ''}`}
                    aria-current={isActive ? 'page' : undefined}
                    onClick={(e) => handleLinkClick(e, page)}
                  >
                    {label}
                  </a>
                </li>
              );
            })}
          </ul>
          <div className={styles.mobileFooter}>
            <button
              type="button"
              className={styles.mobileAction}
              onClick={() => {
                closeMenu();
                onOpenSearch();
              }}
            >
              <SearchIcon /> Search catalogue
            </button>
            <button
              type="button"
              className={styles.mobileAction}
              onClick={() => {
                closeMenu();
                onOpenAccount();
              }}
            >
              <UserIcon /> Account
            </button>
            <button
              type="button"
              className={styles.mobileAction}
              onClick={() => {
                closeMenu();
                onNavigate({ page: 'wishlist' });
              }}
            >
              <HeartIcon /> Wishlist ({wishlistCount})
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
