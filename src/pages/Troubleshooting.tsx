import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import { PiLifebuoyFill, PiPlusBold, PiGithubLogoFill, PiArrowUpRightBold } from 'react-icons/pi';
import Aurora from '@/components/motion/Aurora';
import { Reveal } from '@/components/motion/Reveal';
import styles from '@/styles/pages/Troubleshooting.module.scss';

const ISSUES = [
  {
    q: '401 Unauthorized on every request',
    a: 'The access token is missing, expired, or sent in the wrong shape. Send it as Authorization: Bearer <token>, and refresh it once expiresIn elapses. Access tokens are short-lived by design.',
  },
  {
    q: 'Invalid token signature',
    a: 'Your service is verifying against the wrong key, or server clocks have drifted. Verify the JWT with Mudra\'s current RS256 public key and allow a small leeway (around 60 seconds) for the exp and iat claims.',
  },
  {
    q: 'Refresh token rejected',
    a: 'Refresh tokens rotate. Once a refresh token is used, it is consumed and a new one is returned. Reusing an old refresh token is treated as a replay and revoked. Always store the latest token from the most recent response.',
  },
  {
    q: 'CORS errors in the browser',
    a: 'The origin making the request is not whitelisted. Add your exact origin (scheme, host, and port) to the application registry. Preflight requests need the origin to match precisely.',
  },
  {
    q: 'Redirect URI mismatch',
    a: 'Mudra compares redirect URIs by exact string. A trailing slash, http versus https, or a different port all count as a mismatch. Register every URI you intend to use, exactly as your app sends it.',
  },
  {
    q: 'User appears logged out right after login',
    a: 'The token is not being persisted, or the session cookie is not being sent. If you use HTTP-only cookies, set credentials: "include" on fetch. If you store the token yourself, write it before the next navigation.',
  },
];

const Item: React.FC<{ q: string; a: string }> = ({ q, a }) => {
  const [open, setOpen] = useState(false);
  return (
    <div className={`${styles.item} ${open ? styles.itemOpen : ''}`}>
      <button className={styles.itemHead} onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        <span>{q}</span>
        <motion.span className={styles.plus} animate={{ rotate: open ? 45 : 0 }} transition={{ duration: 0.2 }}>
          <PiPlusBold />
        </motion.span>
      </button>
      <AnimatePresence initial={false}>
        {open && (
          <motion.div
            className={styles.itemBodyWrap}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
          >
            <p className={styles.itemBody}>{a}</p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const Troubleshooting: React.FC = () => {
  return (
    <div className={styles.page}>
      <section className={styles.head}>
        <Aurora intensity="soft" />
        <div className={`container-wide ${styles.headInner}`}>
          <Reveal><span className="eyebrow"><PiLifebuoyFill /> Troubleshooting</span></Reveal>
          <Reveal delay={0.05}><h1>When auth misbehaves, start here.</h1></Reveal>
          <Reveal delay={0.1}>
            <p className={styles.sub}>
              The issues teams hit most often when wiring up Mudra, and the fix for each. If the answer
              is not here, the repository is the next stop.
            </p>
          </Reveal>
        </div>
      </section>

      <section className={styles.body}>
        <div className={`container-wide ${styles.bodyInner}`}>
          <div className={styles.list}>
            {ISSUES.map((it) => (
              <Reveal key={it.q} amount={0.4}>
                <Item q={it.q} a={it.a} />
              </Reveal>
            ))}
          </div>

          <Reveal className={styles.helpCard}>
            <h2>Still stuck?</h2>
            <p>Open an issue with your request, the response status, and what you expected. We read every one.</p>
            <a
              href="https://github.com/dimssu/Mudra-Guide/issues"
              target="_blank"
              rel="noopener noreferrer"
              className="btn btn-primary"
            >
              <PiGithubLogoFill /> Open an issue <PiArrowUpRightBold />
            </a>
            <p className={styles.altLinks}>
              Or revisit the <Link to="/apis">API reference</Link> and{' '}
              <Link to="/architecture">architecture</Link>.
            </p>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

export default Troubleshooting;
