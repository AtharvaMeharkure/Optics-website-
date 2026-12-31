import { CATEGORY_CARDS } from '../../data/content';
import type { RouteState } from '../../types/product';
import { ArrowRightIcon } from '../Icons/Icons';
import { SectionHead } from '../SectionHead/SectionHead';
import styles from './ShopByCategory.module.css';

interface ShopByCategoryProps {
  onNavigate: (route: RouteState) => void;
}

export function ShopByCategory({ onNavigate }: ShopByCategoryProps) {
  const [eyeglasses, sunglasses, contacts] = CATEGORY_CARDS;

  return (
    <section className={styles.section} aria-labelledby="categories-heading">
      <div className="wrap">
        <SectionHead
          headingId="categories-heading"
          eyebrow="Explore"
          title="Shop by Category"
          subtitle="Organized for clarity — optical frames, sun silhouettes, and everyday lens essentials in an editorial bento grid."
        />

        {/* Editorial Bento Grid */}
        <div className={styles.bentoGrid}>
          {/* Primary Tall Feature Tile: Eyeglasses */}
          {eyeglasses && (
            <article className={`${styles.tile} ${styles.tilePrimary}`}>
              <img
                src={eyeglasses.image}
                alt={eyeglasses.imageAlt}
                loading="lazy"
                className={styles.bgImage}
              />
              <div className={styles.tileScrim} aria-hidden="true" />
              <div className={styles.tileContent}>
                <span className={styles.tileIndex}>01 · Core Collection</span>
                <h3 className={styles.tileTitle}>{eyeglasses.title}</h3>
                <p className={styles.tileDesc}>{eyeglasses.description}</p>
                <button
                  type="button"
                  className={styles.tileCta}
                  onClick={() => onNavigate({ page: eyeglasses.id })}
                >
                  {eyeglasses.ctaLabel}
                  <ArrowRightIcon />
                </button>
              </div>
            </article>
          )}

          {/* Stacked Secondary Tile: Sunglasses */}
          {sunglasses && (
            <article className={`${styles.tile} ${styles.tileWide}`}>
              <img
                src={sunglasses.image}
                alt={sunglasses.imageAlt}
                loading="lazy"
                className={styles.bgImage}
              />
              <div className={styles.tileScrim} aria-hidden="true" />
              <div className={styles.tileContent}>
                <span className={styles.tileIndex}>02 · Sun Protection</span>
                <h3 className={styles.tileTitle}>{sunglasses.title}</h3>
                <p className={styles.tileDesc}>{sunglasses.description}</p>
                <button
                  type="button"
                  className={styles.tileCta}
                  onClick={() => onNavigate({ page: sunglasses.id })}
                >
                  {sunglasses.ctaLabel}
                  <ArrowRightIcon />
                </button>
              </div>
            </article>
          )}

          {/* Split Bottom Tile: Contact Lenses */}
          {contacts && (
            <article className={`${styles.tile} ${styles.tileCompact}`}>
              <img
                src={contacts.image}
                alt={contacts.imageAlt}
                loading="lazy"
                className={styles.bgImage}
              />
              <div className={styles.tileScrim} aria-hidden="true" />
              <div className={styles.tileContent}>
                <span className={styles.tileIndex}>03 · Everyday Care</span>
                <h3 className={styles.tileTitle}>{contacts.title}</h3>
                <p className={styles.tileDesc}>{contacts.description}</p>
                <button
                  type="button"
                  className={styles.tileCta}
                  onClick={() => onNavigate({ page: contacts.id })}
                >
                  {contacts.ctaLabel}
                  <ArrowRightIcon />
                </button>
              </div>
            </article>
          )}

          {/* Accent Info Tile: Full Catalogue Shortcut */}
          <article className={`${styles.tile} ${styles.tileAccent}`}>
            <div className={styles.accentInner}>
              <span className={styles.accentEyebrow}>All Editions</span>
              <h3 className={styles.accentTitle}>Compare all 12 sample styles</h3>
              <p className={styles.accentDesc}>
                Filter by frame shape, material, and price in INR across the entire collection.
              </p>
              <button
                type="button"
                className={styles.accentCta}
                onClick={() => onNavigate({ page: 'shop' })}
              >
                Open Full Catalogue
                <ArrowRightIcon />
              </button>
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
