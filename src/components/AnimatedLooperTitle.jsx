import { useEffect, useMemo, useRef, useState } from 'react';
import styles from './AnimatedLooperTitle.module.css';

const prefersReducedMotion = () =>
  typeof window !== 'undefined' &&
  window.matchMedia &&
  window.matchMedia('(prefers-reduced-motion: reduce)').matches;

export default function AnimatedLooperTitle({
  text = 'IEEE-DTC Student Branch',
  baseDelay = 70,
  loop = true,
  loopDelay = 1000,
  dropDuration = 520,
  as: Tag = 'h1',
}) {
  const reduced = prefersReducedMotion();
  const [playKey, setPlayKey] = useState(0);
  const rootRef = useRef(null);

  const chars = useMemo(() => Array.from(text), [text]);

  // Compute total animation time for all characters
  const totalTime = useMemo(() => chars.length * baseDelay + dropDuration, [chars.length, baseDelay, dropDuration]);

  useEffect(() => {
    if (reduced || !loop) return; // render once if no loop or reduced motion

    const timer = setTimeout(() => {
      // Reset by toggling key to restart animation from hidden state
      setPlayKey((k) => k + 1);
    }, totalTime + loopDelay);

    return () => clearTimeout(timer);
  }, [playKey, totalTime, loopDelay, loop, reduced]);

  if (reduced) {
    return (
      <Tag className={styles.title} role="heading" aria-level="1" aria-label={text}>
        {text}
      </Tag>
    );
  }

  return (
    <Tag key={playKey} ref={rootRef} className={styles.title} role="heading" aria-level="1" aria-label={text}
      style={{ ['--drop-duration']: `${dropDuration}ms` }}>
      <span className={styles.lettersRow}>
        {chars.map((ch, i) => (
          ch === ' '
            ? <span key={`s-${i}`} className={styles.space} aria-hidden="true" />
            : <span
                key={`c-${i}-${ch}`}
                className={styles.letter}
                style={{ animationDelay: `${i * baseDelay}ms` }}
              >
                {ch}
              </span>
        ))}
      </span>
    </Tag>
  );
}


