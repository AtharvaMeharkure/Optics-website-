import { TRUST_PILLARS } from '../../data/content';
import {
  CompassIcon,
  FeatherIcon,
  HeadsetIcon,
  ShieldIcon,
  SparkleFrameIcon,
} from '../Icons/Icons';
import { SectionHead } from '../SectionHead/SectionHead';
import styles from './WhyChooseUs.module.css';

const ICONS = [ShieldIcon, FeatherIcon, SparkleFrameIcon, CompassIcon, HeadsetIcon];

export function WhyChooseUs() {
  return (
    <section className={styles.section} aria-labelledby="why-heading">
      <div className="wrap">
        <SectionHead
          headingId="why-heading"
          eyebrow="Our Standard"
          title="Why Choose Shree Shyam Optics?"
          subtitle="Thoughtful optical retail built on lasting materials, transparent specifications, and attentive customer guidance."
        />

        <div className={styles.grid}>
          {TRUST_PILLARS.map((pillar, idx) => {
            const Icon = ICONS[idx % ICONS.length];
            return (
              <div key={pillar.id} className={styles.item}>
                <div className={styles.iconWrap}>
                  <Icon />
                </div>
                <h3 className={styles.title}>{pillar.title}</h3>
                <p className={styles.desc}>{pillar.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
