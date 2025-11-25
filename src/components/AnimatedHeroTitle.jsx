import { useEffect, useMemo, useRef, useState } from 'react';
import styles from './AnimatedHeroTitle.module.css';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function splitText(text, brandPart) {
  if (!brandPart) return { brand: text, restWords: [] };
  const idx = text.indexOf(brandPart);
  if (idx === -1) return { brand: text, restWords: [] };
  const before = text.slice(0, idx).trim();
  const after = text.slice(idx + brandPart.length).trim();
  const rest = [before, after].filter(Boolean).join(' ').trim();
  const restWords = rest.length ? rest.split(/\s+/) : [];
  return { brand: brandPart, restWords };
}

export default function AnimatedHeroTitle({
  text = 'IEEE-DTC Student Branch',
  brandPart = 'IEEE-DTC',
  baseDelay = 70,
  wordDelay = 140,
  animateOnce = true,
  onComplete,
  brandDuration = 480,
  wordDuration = 560,
  sheenDuration = 900,
  as: Tag = 'h1',
}) {
  const reduced = prefersReducedMotion();
  const rootRef = useRef(null);
  const [done, setDone] = useState(false);
  const [started, setStarted] = useState(false);

  // Global session key per spec
  const sessionKey = 'animatedHeroSeen';
  const skip = useMemo(() => animateOnce && typeof window !== 'undefined' && sessionStorage.getItem(sessionKey) === '1', [animateOnce]);

  const { brand, restWords } = useMemo(() => splitText(text, brandPart), [text, brandPart]);

  // Start animations on mount (not tied to scroll)
  useEffect(() => {
    if (reduced || skip || started) return;
    setStarted(true);
  }, [reduced, skip, started]);

  // When started, schedule sheen and completion
  useEffect(() => {
    if (reduced || skip || !started) {
      if (reduced || skip) setDone(true);
      return;
    }

    const totalBrandTime = brand.length * baseDelay + brandDuration;
    const totalRestTime = restWords.length > 0
      ? totalBrandTime + (restWords.length - 1) * wordDelay + wordDuration
      : totalBrandTime;

    const sheenTimer = setTimeout(() => {
      if (!rootRef.current) return;
      rootRef.current.classList.add(styles.sheenActive, styles.glowActive);
      const finishTimer = setTimeout(() => {
        rootRef.current && rootRef.current.classList.remove(styles.glowActive);
        setDone(true);
        onComplete && onComplete();
        if (animateOnce) {
          try { sessionStorage.setItem(sessionKey, '1'); } catch {}
        }
      }, sheenDuration);
      return () => clearTimeout(finishTimer);
    }, totalRestTime);

    return () => clearTimeout(sheenTimer);
  }, [reduced, skip, started, brand, restWords, baseDelay, wordDelay, brandDuration, wordDuration, sheenDuration, animateOnce, onComplete, sessionKey]);

  // If reduced motion or skip, render static title
  if (reduced || skip || !started) {
    return (
      <Tag ref={rootRef} className={`${styles.heroTitle} ${styles.brandGlow}`} role="heading" aria-level="1" aria-label={text} style={{
        ['--sheen-duration']: `${sheenDuration}ms`,
      }}>
        <span className={styles.brandWrap}>{brand}</span>
        {restWords.length > 0 && (
          <span className={styles.restWrap}> {restWords.join(' ')} </span>
        )}
      </Tag>
    );
  }

  return (
    <Tag ref={rootRef} className={`${styles.heroTitle}`} role="heading" aria-level="1" aria-label={text} style={{
      ['--brand-duration']: `${brandDuration}ms`,
      ['--word-duration']: `${wordDuration}ms`,
      ['--sheen-duration']: `${sheenDuration}ms`,
    }}>
      <span className={`${styles.brandWrap} ${styles.brandGlow}`} aria-label={brand}>
        {Array.from(brand).map((ch, i) => (
          <span
            key={`b-${i}-${ch}`}
            className={styles.brandChar}
            style={{ animationDelay: `${i * baseDelay}ms` }}
          >
            {ch}
          </span>
        ))}
      </span>
      {restWords.length > 0 && (
        <span className={styles.restWrap} aria-label={restWords.join(' ')}>
          {restWords.map((w, i) => (
            <span
              key={`w-${i}-${w}`}
              className={styles.restWord}
              style={{ animationDelay: `${brand.length * baseDelay + brandDuration + i * wordDelay}ms` }}
            >
              {w}
            </span>
          ))}
        </span>
      )}
    </Tag>
  );
}


