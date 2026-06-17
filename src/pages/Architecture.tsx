import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useReducedMotion } from 'motion/react';
import {
  PiStackFill,
  PiFingerprintFill,
  PiKeyFill,
  PiUsersThreeFill,
  PiAppWindowFill,
  PiLockKeyFill,
  PiLockLaminatedFill,
  PiSealCheckFill,
  PiShieldChevronFill,
  PiArrowRightBold,
} from 'react-icons/pi';
import Aurora from '@/components/motion/Aurora';
import SpotlightCard from '@/components/motion/SpotlightCard';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal';
import styles from '@/styles/pages/Architecture.module.scss';

const COMPONENTS = [
  { icon: <PiFingerprintFill />, title: 'Authentication service', body: 'Validates credentials, runs the login flow, and issues the initial token pair.' },
  { icon: <PiKeyFill />, title: 'Token service', body: 'Signs, verifies, refreshes, and revokes JWTs using rotating RS256 keys.' },
  { icon: <PiUsersThreeFill />, title: 'User management', body: 'Owns registration, profiles, and the lifecycle of every account.' },
  { icon: <PiAppWindowFill />, title: 'Application registry', body: 'Tracks registered apps, client credentials, and allowed redirect URIs.' },
];

const FLOW = [
  { title: 'User initiates login', body: 'Your app sends the user to the Mudra login surface or posts credentials directly to the API.' },
  { title: 'Mudra authenticates', body: 'Credentials are verified against the directory. Social and federated options resolve here too.' },
  { title: 'Tokens are issued', body: 'On success, Mudra mints a short-lived access token and a rotating refresh token.' },
  { title: 'Your app receives them', body: 'The user returns to your app with the token pair, or an authorization code to exchange.' },
  { title: 'Every request is verified', body: 'Your backend checks the signed JWT locally and establishes the session.' },
];

const SECURITY = [
  { icon: <PiLockKeyFill />, title: 'Token storage', body: 'Keep tokens in HTTP-only cookies or a secure store, never in plain local storage.' },
  { icon: <PiLockLaminatedFill />, title: 'Transport', body: 'Every call between your app and Mudra runs over HTTPS, with no exceptions.' },
  { icon: <PiSealCheckFill />, title: 'Validation', body: 'Verify the JWT signature and claims server-side before trusting any request.' },
  { icon: <PiShieldChevronFill />, title: 'CSRF defense', body: 'Pair cookie sessions with CSRF tokens to block cross-site request forgery.' },
];

const FlowTimeline: React.FC = () => {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start 65%', 'end 60%'],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <div className={styles.timeline} ref={ref}>
      <span className={styles.tlTrack} aria-hidden="true" />
      <motion.span
        className={styles.tlProgress}
        style={{ scaleY: reduce ? 1 : scaleY }}
        aria-hidden="true"
      />
      {FLOW.map((step, i) => (
        <Reveal className={styles.tlStep} key={step.title} amount={0.5}>
          <span className={styles.tlDot}>
            <span className={styles.tlNum}>{i + 1}</span>
          </span>
          <div className={styles.tlBody}>
            <h3>{step.title}</h3>
            <p>{step.body}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
};

const Architecture: React.FC = () => {
  return (
    <div className={styles.page}>
      <section className={styles.head}>
        <Aurora intensity="soft" />
        <div className={`container-wide ${styles.headInner}`}>
          <Reveal><span className="eyebrow"><PiStackFill /> Architecture</span></Reveal>
          <Reveal delay={0.05}><h1>How Mudra works under the hood.</h1></Reveal>
          <Reveal delay={0.1}>
            <p className={styles.sub}>
              A small set of focused services behind one API. Each does one job, so the system scales
              and stays easy to reason about.
            </p>
          </Reveal>
        </div>
      </section>

      {/* Topology */}
      <section className={styles.section}>
        <div className="container-wide">
          <Reveal className={styles.topology}>
            <div className={styles.tier}>
              <span className={styles.tierLabel}>Your side</span>
              <div className={`${styles.node} ${styles.nodeApp}`}>
                <PiAppWindowFill />
                <strong>Your application</strong>
                <span>Web, mobile, or service</span>
              </div>
            </div>

            <PiArrowRightBold className={styles.topoArrow} />

            <div className={styles.tier}>
              <span className={styles.tierLabel}>Mudra core</span>
              <div className={`${styles.node} ${styles.nodeCore}`}>
                <PiFingerprintFill />
                <strong>Auth API</strong>
                <span>register · login · refresh · verify</span>
              </div>
            </div>

            <PiArrowRightBold className={styles.topoArrow} />

            <div className={styles.tier}>
              <span className={styles.tierLabel}>Backing services</span>
              <div className={styles.nodeStack}>
                <div className={styles.miniNode}><PiKeyFill /> Token service</div>
                <div className={styles.miniNode}><PiUsersThreeFill /> User directory</div>
                <div className={styles.miniNode}><PiAppWindowFill /> App registry</div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Components bento */}
      <section className={styles.section}>
        <div className="container-wide">
          <Reveal className={styles.sectionHead}>
            <h2>Key components</h2>
            <p>Four services do the work. The API is the only surface you touch.</p>
          </Reveal>
          <Stagger className={styles.componentsGrid}>
            {COMPONENTS.map((c) => (
              <StaggerItem className={styles.compItem} key={c.title}>
                <SpotlightCard className={styles.compFill}>
                  <div className={styles.compBody}>
                    <span className={styles.compIcon}>{c.icon}</span>
                    <h3>{c.title}</h3>
                    <p>{c.body}</p>
                  </div>
                </SpotlightCard>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* Auth flow timeline */}
      <section className={styles.section}>
        <div className="container-wide">
          <Reveal className={styles.sectionHead}>
            <h2>The authentication flow</h2>
            <p>Five moves from a login click to a verified session.</p>
          </Reveal>
          <FlowTimeline />
        </div>
      </section>

      {/* Security */}
      <section className={`${styles.section} ${styles.securitySection}`}>
        <div className="container-wide">
          <Reveal className={styles.sectionHead}>
            <h2>Security considerations</h2>
            <p>Handle the token, and you handle the trust. Four rules worth enforcing.</p>
          </Reveal>
          <Stagger className={styles.securityGrid}>
            {SECURITY.map((s) => (
              <StaggerItem className={styles.secItem} key={s.title}>
                <span className={styles.secIcon}>{s.icon}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.body}</p>
                </div>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>
    </div>
  );
};

export default Architecture;
