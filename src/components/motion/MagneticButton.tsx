import React, { useRef } from 'react';
import { Link } from 'react-router-dom';
import { motion, useMotionValue, useSpring, useReducedMotion } from 'motion/react';

type MagneticButtonProps = {
  to: string;
  children: React.ReactNode;
  className?: string;
  /** pull strength in px at the edges */
  strength?: number;
};

/** Link that drifts toward the cursor on hover. Motion-value driven, spring
 *  settled, and fully static under prefers-reduced-motion. */
const MagneticButton: React.FC<MagneticButtonProps> = ({ to, children, className, strength = 14 }) => {
  const ref = useRef<HTMLAnchorElement>(null);
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 16, mass: 0.4 });
  const sy = useSpring(y, { stiffness: 220, damping: 16, mass: 0.4 });

  const onMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = ref.current?.getBoundingClientRect();
    if (!rect) return;
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    x.set(px * strength * 2);
    y.set(py * strength * 2);
  };
  const reset = () => {
    x.set(0);
    y.set(0);
  };

  if (reduce) {
    return (
      <Link to={to} className={className}>
        {children}
      </Link>
    );
  }

  return (
    <motion.div style={{ x: sx, y: sy, display: 'inline-flex' }}>
      <Link ref={ref} to={to} className={className} onMouseMove={onMove} onMouseLeave={reset}>
        {children}
      </Link>
    </motion.div>
  );
};

export default MagneticButton;
