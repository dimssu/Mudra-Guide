import React from 'react';
import { Link } from 'react-router-dom';
import { PiArrowLeftBold, PiBookOpenTextFill } from 'react-icons/pi';
import Aurora from '@/components/motion/Aurora';
import { Reveal } from '@/components/motion/Reveal';
import styles from '@/styles/pages/NotFound.module.scss';

const NotFound: React.FC = () => (
  <div className={styles.page}>
    <Aurora />
    <div className={`container-wide ${styles.inner}`}>
      <Reveal>
        <span className={styles.code}>404</span>
      </Reveal>
      <Reveal delay={0.05}>
        <h1>This page never authenticated.</h1>
      </Reveal>
      <Reveal delay={0.1}>
        <p>The route you asked for is not in the registry. Let us point you back to something real.</p>
      </Reveal>
      <Reveal delay={0.15} className={styles.actions}>
        <Link to="/" className="btn btn-primary btn-lg">
          <PiArrowLeftBold /> Back home
        </Link>
        <Link to="/apis" className="btn btn-secondary btn-lg">
          <PiBookOpenTextFill /> API reference
        </Link>
      </Reveal>
    </div>
  </div>
);

export default NotFound;
