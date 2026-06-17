import React from 'react';
import styles from './Aurora.module.scss';

type AuroraProps = {
  className?: string;
  /** dial down for calmer sections */
  intensity?: 'soft' | 'bold';
};

/** Ambient drifting mesh-gradient blobs. Decorative only; pointer-events none.
 *  Drift animation is disabled under prefers-reduced-motion via CSS. */
const Aurora: React.FC<AuroraProps> = ({ className, intensity = 'bold' }) => (
  <div
    className={`${styles.aurora} ${intensity === 'soft' ? styles.soft : ''} ${className ?? ''}`}
    aria-hidden="true"
  >
    <span className={`${styles.blob} ${styles.b1}`} />
    <span className={`${styles.blob} ${styles.b2}`} />
    <span className={`${styles.blob} ${styles.b3}`} />
    <span className={styles.grid} />
  </div>
);

export default Aurora;
