import { useEffect, useRef, useState } from 'react';
import type { RouteState } from '../../types/product';
import { ArrowRightIcon } from '../Icons/Icons';
import styles from './Hero.module.css';

interface HeroProps {
  onNavigate: (route: RouteState) => void;
}

export function Hero({ onNavigate }: HeroProps) {
  const videoRef = useRef<HTMLVideoElement>(null);
  const [videoReady, setVideoReady] = useState(false);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause();
      return;
    }
    video.playbackRate = 0.85;
    void video.play().catch(() => {});
  }, []);

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      {/* Crisp Full-Bleed Background Video (no blurry 3D video transform) */}
      <div className={styles.mediaWrap} aria-hidden="true">
        <video
          ref={videoRef}
          className={`${styles.bgVideo} ${videoReady ? styles.bgVideoReady : ''}`}
          src="/videos/hero-eyewear.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          onLoadedData={() => setVideoReady(true)}
          onCanPlay={() => setVideoReady(true)}
        />
        <div className={styles.scrim} />
        <div className={styles.vignette} />
      </div>

      {/* Crisp Side-Anchored Foreground Copy */}
      <div className={`wrap ${styles.inner}`}>
        <div className={styles.content}>
          <span className={styles.eyebrow}>|| श्री राधे || · RADHE OPTICS</span>
          <h1 id="hero-heading" className={styles.heading}>
            See the world.
            <br />
            <em>Define your style.</em>
          </h1>
          <p className={styles.copy}>
            Eyewear uniting crisp vision, timeless design, and everyday confidence.
          </p>
          <div className={styles.ctas}>
            <button
              type="button"
              className={styles.primaryBtn}
              onClick={() => onNavigate({ page: 'eyeglasses' })}
            >
              Explore Eyeglasses
              <ArrowRightIcon />
            </button>
            <button
              type="button"
              className={styles.secondaryBtn}
              onClick={() => onNavigate({ page: 'sunglasses' })}
            >
              Shop Sunglasses
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
