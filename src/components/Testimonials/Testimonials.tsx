import { DEMO_TESTIMONIALS } from '../../data/content';
import { SectionHead } from '../SectionHead/SectionHead';
import styles from './Testimonials.module.css';

export function Testimonials() {
  return (
    <section className={styles.section} aria-labelledby="reviews-heading">
      <div className="wrap">
        <SectionHead
          headingId="reviews-heading"
          eyebrow="Client Reflections"
          title="Customer Perspectives"
          subtitle="Placeholder demonstration testimonials illustrating how verified customer feedback will appear."
        />

        <div className={styles.grid}>
          {DEMO_TESTIMONIALS.map((review) => (
            <figure key={review.id} className={styles.card}>
              <span className={styles.demoTag}>Sample Content</span>
              <blockquote className={styles.quote}>&ldquo;{review.quote}&rdquo;</blockquote>
              <figcaption className={styles.author}>
                <span className={styles.name}>{review.name}</span>
                <span className={styles.meta}>
                  {review.category} · {review.city}
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
