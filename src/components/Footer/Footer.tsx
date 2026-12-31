import { useState, type FormEvent } from 'react';
import type { RouteState } from '../../types/product';
import { ArrowRightIcon, BrandMark, CheckIcon, MorPankhMark } from '../Icons/Icons';
import styles from './Footer.module.css';

interface FooterProps {
  onNavigate: (route: RouteState) => void;
  onShowToast: (message: string) => void;
}

export function Footer({ onNavigate, onShowToast }: FooterProps) {
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleLink = (e: React.MouseEvent<HTMLAnchorElement>, route: RouteState) => {
    e.preventDefault();
    onNavigate(route);
  };

  const handleNewsletter = (e: FormEvent) => {
    e.preventDefault();
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
    onShowToast('Demo signup recorded — newsletter integration coming soon.');
  };

  return (
    <footer className={styles.footer}>
      {/* Newsletter Band */}
      <div className={styles.newsletterBand}>
        <div className={`wrap ${styles.newsletterInner}`}>
          <div className={styles.newsletterCopy}>
            <span className={styles.eyebrow}>Stay in the frame</span>
            <h2 className={styles.newsletterTitle}>New releases &amp; optical journal.</h2>
            <p className={styles.newsletterText}>
              Receive occasional updates when new frames and seasonal eyewear collections are
              introduced. (Demonstration signup — no emails are sent.)
            </p>
          </div>
          <form className={styles.newsletterForm} onSubmit={handleNewsletter} noValidate>
            {subscribed ? (
              <div className={styles.subscribedBox} role="status">
                <CheckIcon />
                <span>Thank you — your email has been captured in demo mode.</span>
              </div>
            ) : (
              <>
                <div className={styles.inputRow}>
                  <label htmlFor="newsletter-email" className="sr-only">
                    Email address
                  </label>
                  <input
                    id="newsletter-email"
                    type="email"
                    placeholder="Enter your email address"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (error) setError('');
                    }}
                    className={styles.input}
                    autoComplete="email"
                  />
                  <button type="submit" className={styles.submitBtn}>
                    Subscribe <ArrowRightIcon />
                  </button>
                </div>
                {error && (
                  <p className={styles.errorText} role="alert">
                    {error}
                  </p>
                )}
              </>
            )}
          </form>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className={`wrap ${styles.mainGrid}`}>
        <div className={styles.brandCol}>
          <a
            href="#/"
            className={styles.logo}
            onClick={(e) => handleLink(e, { page: 'home' })}
            aria-label="SHREE SHYAM OPTICS — Home"
          >
            <BrandMark />
            <span className={styles.logoText}>SHREE SHYAM OPTICS</span>
          </a>
          <p className={styles.brandDesc}>
            Modern optical retail bringing together everyday clarity, considered frame design, and
            quiet confidence.
          </p>
          <p className={styles.blessingLine}>
            <MorPankhMark width={16} height={16} />
            <span>Guided by faith, crafted with care — Jai Shree Shyam.</span>
          </p>
          <p className={styles.demoNote}>
            Storefront preview featuring demonstration products and placeholder contact details.
          </p>
        </div>

        <div className={styles.col}>
          <h3 className={styles.colTitle}>Categories</h3>
          <ul className={styles.linkList}>
            <li>
              <a href="#/eyeglasses" onClick={(e) => handleLink(e, { page: 'eyeglasses' })}>
                Eyeglasses
              </a>
            </li>
            <li>
              <a href="#/sunglasses" onClick={(e) => handleLink(e, { page: 'sunglasses' })}>
                Sunglasses
              </a>
            </li>
            <li>
              <a
                href="#/contact-lenses"
                onClick={(e) => handleLink(e, { page: 'contact-lenses' })}
              >
                Contact Lenses
              </a>
            </li>
            <li>
              <a href="#/shop" onClick={(e) => handleLink(e, { page: 'shop' })}>
                All Products
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.col}>
          <h3 className={styles.colTitle}>Quick Links</h3>
          <ul className={styles.linkList}>
            <li>
              <a href="#/" onClick={(e) => handleLink(e, { page: 'home' })}>
                Home
              </a>
            </li>
            <li>
              <a href="#/about" onClick={(e) => handleLink(e, { page: 'about' })}>
                About Us
              </a>
            </li>
            <li>
              <a href="#/contact" onClick={(e) => handleLink(e, { page: 'contact' })}>
                Contact
              </a>
            </li>
            <li>
              <a href="#/wishlist" onClick={(e) => handleLink(e, { page: 'wishlist' })}>
                Wishlist
              </a>
            </li>
          </ul>
        </div>

        <div className={styles.col}>
          <h3 className={styles.colTitle}>Customer Support</h3>
          <ul className={styles.linkList}>
            <li>
              <a href="#/contact" onClick={(e) => handleLink(e, { page: 'contact' })}>
                Frame Sizing Guide
              </a>
            </li>
            <li>
              <a href="#/contact" onClick={(e) => handleLink(e, { page: 'contact' })}>
                Care &amp; Maintenance
              </a>
            </li>
            <li>
              <span className={styles.placeholderMeta}>Store Address: Placeholder — to be provided</span>
            </li>
            <li>
              <span className={styles.placeholderMeta}>Phone / Email: Placeholder — to be provided</span>
            </li>
            <li>
              <span className={styles.placeholderMeta}>Instagram &amp; Social: Coming soon</span>
            </li>
          </ul>
        </div>
      </div>

      {/* Bottom Legal Bar */}
      <div className={styles.bottomBar}>
        <div className={`wrap ${styles.bottomInner}`}>
          <p>© {new Date().getFullYear()} SHREE SHYAM OPTICS. All rights reserved.</p>
          <div className={styles.legalLinks}>
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                onShowToast('Privacy Policy placeholder — provide finalized legal copy.');
              }}
            >
              Privacy Policy
            </a>
            <a
              href="#/contact"
              onClick={(e) => {
                e.preventDefault();
                onShowToast('Terms & Conditions placeholder — provide finalized legal copy.');
              }}
            >
              Terms &amp; Conditions
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
