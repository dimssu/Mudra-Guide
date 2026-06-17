import React from 'react';
import { motion, useReducedMotion, type Variants } from 'motion/react';

const EASE = [0.16, 1, 0.3, 1] as const;

type RevealProps = {
  children: React.ReactNode;
  className?: string;
  delay?: number;
  y?: number;
  as?: 'div' | 'section' | 'li' | 'span' | 'article';
  once?: boolean;
  amount?: number;
};

/** Fade + rise into view once it enters the viewport. Static under reduced-motion. */
export const Reveal: React.FC<RevealProps> = ({
  children,
  className,
  delay = 0,
  y = 24,
  as = 'div',
  once = true,
  amount = 0.25,
}) => {
  const reduce = useReducedMotion();
  const Comp = motion[as];

  if (reduce) {
    const Plain = as as React.ElementType;
    return <Plain className={className}>{children}</Plain>;
  }

  return (
    <Comp
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once, amount }}
      transition={{ duration: 0.7, ease: EASE, delay }}
    >
      {children}
    </Comp>
  );
};

const containerVariants: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 22 },
  show: { opacity: 1, y: 0, transition: { duration: 0.65, ease: EASE } },
};

type StaggerProps = {
  children: React.ReactNode;
  className?: string;
  amount?: number;
  as?: 'div' | 'ul' | 'section';
};

/** Container that cascades its <StaggerItem> children in as it enters view. */
export const Stagger: React.FC<StaggerProps> = ({ children, className, amount = 0.2, as = 'div' }) => {
  const reduce = useReducedMotion();
  const Comp = motion[as];

  if (reduce) {
    const Plain = as as React.ElementType;
    return <Plain className={className}>{children}</Plain>;
  }

  return (
    <Comp
      className={className}
      variants={containerVariants}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount }}
    >
      {children}
    </Comp>
  );
};

type StaggerItemProps = {
  children: React.ReactNode;
  className?: string;
  as?: 'div' | 'li' | 'article';
};

export const StaggerItem: React.FC<StaggerItemProps> = ({ children, className, as = 'div' }) => {
  const reduce = useReducedMotion();
  const Comp = motion[as];

  if (reduce) {
    const Plain = as as React.ElementType;
    return <Plain className={className}>{children}</Plain>;
  }

  return (
    <Comp className={className} variants={itemVariants}>
      {children}
    </Comp>
  );
};
