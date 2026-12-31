import styles from './SectionHead.module.css';

interface SectionHeadProps {
  headingId?: string;
  eyebrow?: string;
  title: string;
  subtitle?: string;
  actionLabel?: string;
  onAction?: () => void;
  tone?: 'light' | 'dark';
}

export function SectionHead({
  headingId,
  eyebrow,
  title,
  subtitle,
  actionLabel,
  onAction,
  tone = 'light',
}: SectionHeadProps) {
  return (
    <div className={`${styles.head} ${tone === 'dark' ? styles.dark : ''}`}>
      <div className={styles.copy}>
        {eyebrow && <span className={styles.eyebrow}>{eyebrow}</span>}
        <h2 id={headingId} className={styles.title}>
          {title}
        </h2>
        {subtitle && <p className={styles.subtitle}>{subtitle}</p>}
      </div>
      {actionLabel && onAction && (
        <button type="button" className={styles.action} onClick={onAction}>
          {actionLabel} →
        </button>
      )}
    </div>
  );
}
