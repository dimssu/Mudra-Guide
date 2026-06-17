import React from 'react';
import { Link } from 'react-router-dom';
import { PiGithubLogoFill, PiShieldCheckFill } from 'react-icons/pi';
import styles from '@/styles/components/Footer.module.scss';

const Footer: React.FC = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={`container-wide ${styles.inner}`}>
        <div className={styles.brandCol}>
          <Link to="/" className={styles.logo} aria-label="Mudra SSO home">
            <img src="/assets/logo.svg" alt="" width={30} height={30} />
            <span>
              Mudra<span className={styles.dim}>SSO</span>
            </span>
          </Link>
          <p className={styles.blurb}>
            One identity, every application. Secure single sign-on built for engineering teams who want
            auth to disappear into the background.
          </p>
          <a
            href="https://github.com/dimssu/Mudra-Guide"
            target="_blank"
            rel="noopener noreferrer"
            className={styles.social}
            aria-label="Mudra on GitHub"
          >
            <PiGithubLogoFill />
          </a>
        </div>

        <nav className={styles.linkCol} aria-label="Documentation">
          <h3>Documentation</h3>
          <Link to="/apis">API reference</Link>
          <Link to="/architecture">Architecture</Link>
          <Link to="/troubleshooting">Troubleshooting</Link>
        </nav>

        <nav className={styles.linkCol} aria-label="Resources">
          <h3>Resources</h3>
          <a href="https://github.com/dimssu/Mudra-Guide" target="_blank" rel="noopener noreferrer">
            GitHub repository
          </a>
          <Link to="/apis">Quickstart</Link>
          <a href="#" aria-disabled="true" className={styles.disabled}>
            Status
          </a>
        </nav>

        <div className={styles.statusCol}>
          <span className={styles.statusPill}>
            <PiShieldCheckFill /> All systems operational
          </span>
        </div>
      </div>

      <div className={`container-wide ${styles.bottom}`}>
        <p>&copy; {currentYear} Mudra SSO. All rights reserved.</p>
        <div className={styles.legal}>
          <a href="#">Privacy</a>
          <a href="#">Terms</a>
          <a href="#">Security</a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
