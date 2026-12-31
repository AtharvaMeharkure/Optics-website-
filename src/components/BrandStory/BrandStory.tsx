import type { RouteState } from '../../types/product';
import { ArrowRightIcon, MorPankhMark } from '../Icons/Icons';
import styles from './BrandStory.module.css';

interface BrandStoryProps {
  onNavigate?: (route: RouteState) => void;
  compact?: boolean;
}

export function BrandStory({ onNavigate, compact = false }: BrandStoryProps) {
  return (
    <section className={styles.section} aria-labelledby="story-heading">
      <div className={`wrap ${styles.grid}`}>
        <div className={styles.mediaWrap}>
          <img
            src="/images/brand-story.jpg"
            alt="Optical craftsperson inspecting brushed silver eyeglasses hinge alignment on an ivory drafting mat"
            loading="lazy"
            className={styles.image}
          />
        </div>

        <div className={styles.content}>
          <span className={styles.eyebrow}>
            <MorPankhMark width={15} height={15} />
            || श्री श्याम || · Our Story
          </span>
          <h2 id="story-heading" className={styles.heading}>
            MORE THAN JUST EYEWEAR.
          </h2>
          <p className={styles.lead}>
            SHREE SHYAM OPTICS is a modern optical destination where clear vision, lasting comfort,
            and personal style come together in quiet harmony and devotion to honest service.
          </p>
          <p className={styles.body}>
            Every pair you wear shapes how you see the world — and how the world experiences you.
            We curate frames with honest proportions, smooth hinges, and restrained finishes so
            selecting your next pair feels calm, informed, and genuinely personal.
          </p>

          {!compact && onNavigate && (
            <div className={styles.actions}>
              <button
                type="button"
                className="btn-primary"
                onClick={() => onNavigate({ page: 'about' })}
              >
                Read Our Philosophy
                <ArrowRightIcon />
              </button>
              <button
                type="button"
                className="btn-secondary"
                onClick={() => onNavigate({ page: 'shop' })}
              >
                Browse All Frames
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
