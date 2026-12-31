import type { RouteState } from '../../types/product';
import { ArrowRightIcon } from '../Icons/Icons';
import { SectionHead } from '../SectionHead/SectionHead';
import styles from './FrameAssemblyStudio.module.css';

interface FrameAssemblyStudioProps {
  onNavigate: (route: RouteState) => void;
}

export function FrameAssemblyStudio({ onNavigate }: FrameAssemblyStudioProps) {
  return (
    <section className={styles.section} aria-labelledby="assembly-studio-heading">
      <div className="wrap">
        <SectionHead
          headingId="assembly-studio-heading"
          eyebrow="Interactive 3D Studio"
          title="Inside the Browline Frame"
          subtitle="Explore every component of a browline silhouette — from lower rims and double bridge to barrel hinges, micro-screws, and acetate tips. Drag to orbit or switch studio views."
          actionLabel="Explore Eyeglasses"
          onAction={() => onNavigate({ page: 'eyeglasses' })}
        />

        <div className={styles.frameCard}>
          <iframe
            src="/assembly-studio.html"
            title="SHREE SHYAM OPTICS Interactive 3D Eyeglass Frame Assembly Studio"
            className={styles.iframe}
            loading="lazy"
            allow="accelerometer; gyroscope"
          />
        </div>

        <div className={styles.footerRow}>
          <p className={styles.caption}>
            Interactive 3D demonstration showcasing anatomical eyeglass construction. Use camera
            presets inside the studio to inspect hinge and nose pad details.
          </p>
          <button
            type="button"
            className={styles.ctaLink}
            onClick={() => onNavigate({ page: 'eyeglasses' })}
          >
            Browse Optical Frames
            <ArrowRightIcon />
          </button>
        </div>
      </div>
    </section>
  );
}

