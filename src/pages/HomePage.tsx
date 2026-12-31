import { BrandStory } from '../components/BrandStory/BrandStory';
import { Hero } from '../components/Hero/Hero';
import { ProductCard } from '../components/ProductCard/ProductCard';
import { Reveal3D } from '../components/Reveal3D/Reveal3D';
import { SectionHead } from '../components/SectionHead/SectionHead';
import { ShopByCategory } from '../components/ShopByCategory/ShopByCategory';
import { Testimonials } from '../components/Testimonials/Testimonials';
import { TrendingCollections } from '../components/TrendingCollections/TrendingCollections';
import { WhyChooseUs } from '../components/WhyChooseUs/WhyChooseUs';
import { PRODUCTS } from '../data/products';
import type { Product, RouteState } from '../types/product';
import styles from './HomePage.module.css';

interface HomePageProps {
  onNavigate: (route: RouteState) => void;
  onQuickView: (product: Product) => void;
  onAddToCart: (product: Product, colorName: string) => void;
  onToggleWishlist: (product: Product, added: boolean) => void;
}

export function HomePage({
  onNavigate,
  onQuickView,
  onAddToCart,
  onToggleWishlist,
}: HomePageProps) {
  const featured = PRODUCTS.filter((p) => p.featured).slice(0, 8);

  return (
    <>
      <Hero onNavigate={onNavigate} />

      <ShopByCategory onNavigate={onNavigate} />

      <section className={styles.featuredSection} aria-labelledby="featured-heading">
        <div className={styles.greyRing} aria-hidden="true" />
        <div className={styles.greyOrb} aria-hidden="true" />
        <div className={`wrap ${styles.featuredInner}`}>
          <Reveal3D>
            <SectionHead
              headingId="featured-heading"
              eyebrow="Selected Pieces"
              title="Featured Eyewear"
              subtitle="Illustrative sample products combining refined optical proportions with clear INR pricing."
              actionLabel="View All Products"
              onAction={() => onNavigate({ page: 'shop' })}
            />
          </Reveal3D>

          <div className={styles.productGrid}>
            {featured.map((product, idx) => (
              <Reveal3D key={product.id} delay={(idx % 4) * 60}>
                <ProductCard
                  product={product}
                  onViewProduct={(id) => onNavigate({ page: 'product', productId: id })}
                  onQuickView={onQuickView}
                  onAddToCart={onAddToCart}
                  onToggleWishlist={onToggleWishlist}
                />
              </Reveal3D>
            ))}
          </div>
        </div>
      </section>

      <Reveal3D>
        <TrendingCollections
          onNavigate={onNavigate}
          onQuickView={onQuickView}
          onAddToCart={onAddToCart}
          onToggleWishlist={onToggleWishlist}
        />
      </Reveal3D>

      <Reveal3D>
        <WhyChooseUs />
      </Reveal3D>

      <Reveal3D>
        <BrandStory onNavigate={onNavigate} />
      </Reveal3D>

      <Reveal3D>
        <Testimonials />
      </Reveal3D>
    </>
  );
}
