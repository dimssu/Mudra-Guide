import React, { useRef } from 'react';
import { motion, useMotionValue, useMotionTemplate, useReducedMotion } from 'motion/react';
import styles from './SpotlightCard.module.scss';

type SpotlightCardProps = {
  children: React.ReactNode;
  className?: string;
};

/** Card whose border/surface lights up under the cursor. Pointer tracked via
 *  motion values (no React re-render per frame). Degrades to a static card. */
const SpotlightCard: React.FC<SpotlightCardProps> = ({ children, className }) => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const mx = useMotionValue(-200);
  const my = useMotionValue(-200);
  const background = useMotionTemplate`radial-gradient(220px circle at ${mx}px ${my}px, var(--accent-soft-2), transparent 65%)`;

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    mx.set(e.clientX - rect.left);
    my.set(e.clientY - rect.top);
  };
  const onLeave = () => {
    mx.set(-200);
    my.set(-200);
  };

  return (
    <div
      ref={ref}
      className={`${styles.card} ${className ?? ''}`}
      onMouseMove={reduce ? undefined : onMove}
      onMouseLeave={reduce ? undefined : onLeave}
    >
      {!reduce && <motion.span className={styles.spot} style={{ background }} aria-hidden="true" />}
      <div className={styles.inner}>{children}</div>
    </div>
  );
};

export default SpotlightCard;
