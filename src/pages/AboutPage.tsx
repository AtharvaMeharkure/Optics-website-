import { BrandStory } from '../components/BrandStory/BrandStory';
import { WhyChooseUs } from '../components/WhyChooseUs/WhyChooseUs';
import type { RouteState } from '../types/product';
import styles from './SimplePages.module.css';

export function AboutPage({ onNavigate }: { onNavigate: (route: RouteState) => void }) {
  return (
    <div className={styles.page}>
      <div className={styles.banner}>
        <div className="wrap">
          <h1 className={styles.title}>About SHREE SHYAM OPTICS</h1>
          <p className={styles.subtitle}>
            A modern optical boutique rooted in clarity, comfort, and timeless personal expression.
          </p>
        </div>
      </div>
      <BrandStory compact onNavigate={onNavigate} />
      <WhyChooseUs />
    </div>
  );
}
