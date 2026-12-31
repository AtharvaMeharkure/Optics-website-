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
  const [depth, setDepth] = useState({ rx: 0, ry: 0, px: 0, py: 0, scroll: 0 });

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      video.pause();
    }
  }, []);

  /* Smooth 3D pointer & scroll-linked parallax */
  useEffect(() => {
    let rafId = 0;
    let targetX = 0;
    let targetY = 0;

    const update = () => {
      const y = window.scrollY;
      const max = Math.max(1, window.innerHeight * 0.85);
      const scroll = Math.min(1, Math.max(0, y / max));
      setDepth({
        rx: -targetY * 3.8 + scroll * 3.5,
        ry: targetX * 4.5,
        px: targetX * 18,
        py: targetY * 14,
        scroll,
      });
      rafId = 0;
    };

    const schedule = () => {
      if (!rafId) rafId = window.requestAnimationFrame(update);
    };

    const onPointerMove = (e: PointerEvent) => {
      targetX = (e.clientX / Math.max(1, window.innerWidth) - 0.5) * 2;
      targetY = (e.clientY / Math.max(1, window.innerHeight) - 0.5) * 2;
      schedule();
    };

    const onScroll = () => schedule();

    window.addEventListener('pointermove', onPointerMove, { passive: true });
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('scroll', onScroll);
      if (rafId) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section className={styles.hero} aria-labelledby="hero-heading">
      {/* 3D Perspective Full-Bleed Video Background */}
      <div className={styles.mediaWrap} aria-hidden="true">
        <div
          className={styles.videoPlane}
          style={{
            transform: `perspective(1200px) rotateX(${depth.rx.toFixed(2)}deg) rotateY(${depth.ry.toFixed(2)}deg) translate3d(${(-depth.px).toFixed(1)}px, ${(-depth.py + depth.scroll * 38).toFixed(1)}px, 0) scale(${(1.08 + depth.scroll * 0.05).toFixed(3)})`,
          }}
        >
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
        </div>
        <div className={styles.scrim} />
        <div className={styles.vignette} />
      </div>

      {/* Text anchored cleanly to the left side so the video animation stays unobstructed */}
      <div className={`wrap ${styles.inner}`}>
        <div
          className={styles.content}
          style={{
            transform: `translate3d(${(depth.px * 0.4).toFixed(1)}px, ${(depth.py * 0.3 + depth.scroll * 20).toFixed(1)}px, 0)`,
            opacity: Math.max(0.28, 1 - depth.scroll * 0.72),
          }}
        >
          <span className={styles.eyebrow}>|| श्री श्याम || · SHREE SHYAM OPTICS</span>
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
