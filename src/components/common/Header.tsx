import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence, useScroll, useMotionValueEvent } from 'motion/react';
import { PiListBold, PiXBold, PiGithubLogoFill, PiArrowUpRightBold } from 'react-icons/pi';
import styles from '@/styles/components/Header.module.scss';

const NAV = [
  { to: '/', label: 'Home' },
  { to: '/apis', label: 'APIs' },
  { to: '/architecture', label: 'Architecture' },
  { to: '/troubleshooting', label: 'Troubleshooting' },
];

const Header: React.FC = () => {
  const location = useLocation();
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const { scrollY } = useScroll();

  // Toggle the condensed/glass state only when crossing the threshold -
  // no per-frame React updates, no raw scroll listener.
  useMotionValueEvent(scrollY, 'change', (y) => {
    const next = y > 12;
    setScrolled((prev) => (prev === next ? prev : next));
  });

  const isActive = (path: string) => location.pathname === path;

  return (
    <header className={`${styles.header} ${scrolled ? styles.scrolled : ''}`}>
      <div className={`container-wide ${styles.bar}`}>
        <Link to="/" className={styles.logo} aria-label="Mudra SSO home" onClick={() => setOpen(false)}>
          <img src="/assets/logo.svg" alt="" width={30} height={30} />
          <span className={styles.word}>
            Mudra<span className={styles.dim}>SSO</span>
          </span>
        </Link>

        <nav className={styles.nav} aria-label="Primary">
          {NAV.map((item) => (
            <Link
              key={item.to}
              to={item.to}
              className={`${styles.link} ${isActive(item.to) ? styles.active : ''}`}
            >
              {isActive(item.to) && (
                <motion.span layoutId="nav-pill" className={styles.pill} transition={{ type: 'spring', stiffness: 380, damping: 32 }} />
              )}
              <span className={styles.linkLabel}>{item.label}</span>
            </Link>
          ))}
        </nav>

        <div className={styles.actions}>
          <a
            href="https://github.com/dimssu/Mudra-Guide"
            target="_blank"
            rel="noopener noreferrer"
            className={`btn btn-secondary ${styles.ghBtn}`}
          >
            <PiGithubLogoFill /> GitHub
          </a>
          <button
            className={styles.menuBtn}
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <PiXBold /> : <PiListBold />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {open && (
          <motion.div
            className={styles.mobilePanel}
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            {NAV.map((item) => (
              <Link
                key={item.to}
                to={item.to}
                className={`${styles.mobileLink} ${isActive(item.to) ? styles.mobileActive : ''}`}
                onClick={() => setOpen(false)}
              >
                {item.label}
                <PiArrowUpRightBold />
              </Link>
            ))}
            <a
              href="https://github.com/dimssu/Mudra-Guide"
              target="_blank"
              rel="noopener noreferrer"
              className={styles.mobileLink}
              onClick={() => setOpen(false)}
            >
              GitHub <PiGithubLogoFill />
            </a>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
};

export default Header;
