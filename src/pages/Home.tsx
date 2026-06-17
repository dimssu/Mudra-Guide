import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'motion/react';
import {
  PiArrowRightBold,
  PiShieldCheckFill,
  PiKeyFill,
  PiPlugsConnectedFill,
  PiUsersThreeFill,
  PiLockKeyFill,
  PiCheckCircleFill,
  PiGithubLogoFill,
  PiArrowUpRightBold,
} from 'react-icons/pi';
import CodeBlock from '@/components/common/CodeBlock';
import Aurora from '@/components/motion/Aurora';
import SpotlightCard from '@/components/motion/SpotlightCard';
import MagneticButton from '@/components/motion/MagneticButton';
import { Reveal, Stagger, StaggerItem } from '@/components/motion/Reveal';
import styles from '@/styles/pages/Home.module.scss';

const STACK = [
  { slug: 'react', name: 'React' },
  { slug: 'nextdotjs', name: 'Next.js' },
  { slug: 'nodedotjs', name: 'Node.js' },
  { slug: 'python', name: 'Python' },
  { slug: 'go', name: 'Go' },
  { slug: 'rust', name: 'Rust' },
  { slug: 'svelte', name: 'Svelte' },
  { slug: 'flutter', name: 'Flutter' },
];

const STEPS = [
  {
    n: '01',
    title: 'Register your application',
    body: 'Create a Mudra app to get a client ID and whitelist your redirect URIs.',
  },
  {
    n: '02',
    title: 'Call the auth endpoints',
    body: 'Wire register, login, refresh, and verify into your backend with plain HTTP.',
  },
  {
    n: '03',
    title: 'Validate tokens and ship',
    body: 'Verify the signed JWT on every request and hand your users a single account.',
  },
];

const STANDARDS = [
  { label: 'OAuth 2.0', icon: <PiPlugsConnectedFill /> },
  { label: 'OpenID Connect', icon: <PiUsersThreeFill /> },
  { label: 'SAML 2.0', icon: <PiShieldCheckFill /> },
  { label: 'RS256 signed JWT', icon: <PiKeyFill /> },
  { label: 'Refresh rotation', icon: <PiLockKeyFill /> },
  { label: 'HTTP-only cookies', icon: <PiCheckCircleFill /> },
];

const HERO_CODE = `curl -X POST https://mudra.dimssu.com/mudra/auth/login \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "ava.mehta@northwind.dev",
    "password": "your-password"
  }'`;

const TABS = {
  Request: {
    lang: 'bash',
    file: 'login.sh',
    code: HERO_CODE,
  },
  Node: {
    lang: 'javascript',
    file: 'login.ts',
    code: `const res = await fetch(
  "https://mudra.dimssu.com/mudra/auth/login",
  {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password }),
  }
);

const { accessToken, refreshToken } = await res.json();`,
  },
  Response: {
    lang: 'json',
    file: '200 OK',
    code: `{
  "accessToken": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "rt_9f2c8b41ad6e4f07c3",
  "tokenType": "Bearer",
  "expiresIn": 900
}`,
  },
} as const;

type TabKey = keyof typeof TABS;

const Home: React.FC = () => {
  const [tab, setTab] = useState<TabKey>('Request');

  return (
    <div className={styles.page}>
      {/* ── Hero ───────────────────────────────────────────── */}
      <section className={styles.hero}>
        <Aurora />
        <div className={`container-wide ${styles.heroInner}`}>
          <motion.div
            className={styles.heroCopy}
            initial="hidden"
            animate="show"
            variants={{ hidden: {}, show: { transition: { staggerChildren: 0.09, delayChildren: 0.05 } } }}
          >
            <motion.span className="eyebrow" variants={fade}>
              <PiShieldCheckFill /> Single sign-on for developers
            </motion.span>
            <motion.h1 variants={fade}>
              One identity across every app you build.
            </motion.h1>
            <motion.p className={styles.sub} variants={fade}>
              Mudra is a drop-in single sign-on API. Register your app, call a few endpoints, and your
              users authenticate everywhere with one account.
            </motion.p>
            <motion.div className={styles.cta} variants={fade}>
              <MagneticButton to="/apis" className="btn btn-primary btn-lg">
                Start integrating <PiArrowRightBold />
              </MagneticButton>
              <Link to="/architecture" className="btn btn-secondary btn-lg">
                Explore architecture
              </Link>
            </motion.div>
          </motion.div>

          <motion.div
            className={styles.heroVisual}
            initial={{ opacity: 0, y: 30, rotateX: 8 }}
            animate={{ opacity: 1, y: 0, rotateX: 0 }}
            transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            <CodeBlock
              title="login.sh"
              language="bash"
              code={HERO_CODE}
              showLineNumbers={false}
              badge={<span className={styles.methodPost}>POST</span>}
            />
            <motion.div
              className={styles.tokenChip}
              initial={{ opacity: 0, scale: 0.9, y: 10 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              transition={{ delay: 1.1, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            >
              <PiCheckCircleFill />
              <div>
                <strong>200 OK</strong>
                <span>Signed JWT issued, expires in 15m</span>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ── Stack strip ────────────────────────────────────── */}
      <section className={styles.stack}>
        <div className="container-wide">
          <Reveal>
            <p className={styles.stackLabel}>One HTTP API. Drop it into any stack.</p>
          </Reveal>
          <Reveal delay={0.05}>
            <div className={styles.logos}>
              {STACK.map((s) => (
                <img
                  key={s.slug}
                  src={`https://cdn.simpleicons.org/${s.slug}/aeb6c6`}
                  alt={s.name}
                  width={30}
                  height={30}
                  loading="lazy"
                />
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ── Features bento ─────────────────────────────────── */}
      <section className={styles.features}>
        <div className="container-wide">
          <Reveal className={styles.sectionHead}>
            <span className="eyebrow"><PiKeyFill /> Why Mudra</span>
            <h2>Auth that gets out of your way.</h2>
            <p>The boring parts of identity, handled correctly, so you can stay in your product code.</p>
          </Reveal>

          <Stagger className={styles.bento}>
            <StaggerItem className={styles.cellFeatured}>
              <SpotlightCard className={styles.fill}>
                <div className={styles.cellBody}>
                  <span className={styles.cellIcon}><PiKeyFill /></span>
                  <h3>Tokens that expire on time</h3>
                  <p>
                    Short-lived access tokens signed with RS256, plus refresh-token rotation. Verify a
                    token without a round trip to Mudra.
                  </p>
                  <div className={styles.miniCode}>
                    <span className={styles.k}>alg</span>: <span className={styles.s}>"RS256"</span><br />
                    <span className={styles.k}>exp</span>: <span className={styles.n}>900</span>
                    <span className={styles.cmt}> // 15 minutes</span>
                  </div>
                </div>
              </SpotlightCard>
            </StaggerItem>

            <StaggerItem className={styles.cellWide}>
              <SpotlightCard className={styles.fill}>
                <div className={styles.cellBody}>
                  <span className={styles.cellIcon}><PiUsersThreeFill /></span>
                  <h3>One account, every app</h3>
                  <p>Register multiple applications under a single identity domain. Users log in once.</p>
                </div>
              </SpotlightCard>
            </StaggerItem>

            <StaggerItem className={styles.cell}>
              <SpotlightCard className={styles.fill}>
                <div className={styles.cellBody}>
                  <span className={styles.cellIcon}><PiPlugsConnectedFill /></span>
                  <h3>Five endpoints</h3>
                  <p>Register, login, refresh, verify, logout. That is the whole surface area.</p>
                </div>
              </SpotlightCard>
            </StaggerItem>

            <StaggerItem className={styles.cell}>
              <SpotlightCard className={styles.fill}>
                <div className={styles.cellBody}>
                  <span className={styles.cellIcon}><PiShieldCheckFill /></span>
                  <h3>Standards, not lock-in</h3>
                  <p>OAuth 2.0, OpenID Connect, and SAML 2.0 under the hood.</p>
                </div>
              </SpotlightCard>
            </StaggerItem>
          </Stagger>
        </div>
      </section>

      {/* ── How it works (connected flow) ──────────────────── */}
      <section className={styles.how}>
        <div className="container-wide">
          <Reveal className={styles.sectionHead}>
            <h2>From zero to signed-in in three steps.</h2>
            <p>No SDK required. If you can make an HTTP request, you can integrate Mudra.</p>
          </Reveal>

          <Stagger className={styles.flow}>
            <span className={styles.flowLine} aria-hidden="true" />
            {STEPS.map((s) => (
              <StaggerItem className={styles.step} key={s.n}>
                <span className={styles.stepNum}>{s.n}</span>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── Code showcase (tabbed) ─────────────────────────── */}
      <section className={styles.showcase}>
        <div className="container-wide">
          <Reveal className={styles.sectionHead}>
            <h2>Read the request. That is the whole integration.</h2>
            <p>Send credentials, get back a signed token pair, attach it to your requests.</p>
          </Reveal>

          <Reveal delay={0.05} className={styles.showcasePanel}>
            <div className={styles.tabs} role="tablist" aria-label="Code example">
              {(Object.keys(TABS) as TabKey[]).map((k) => (
                <button
                  key={k}
                  role="tab"
                  aria-selected={tab === k}
                  className={`${styles.tab} ${tab === k ? styles.tabActive : ''}`}
                  onClick={() => setTab(k)}
                >
                  {tab === k && <motion.span layoutId="code-tab" className={styles.tabBg} transition={{ type: 'spring', stiffness: 360, damping: 30 }} />}
                  <span>{k}</span>
                </button>
              ))}
            </div>
            <AnimatePresence mode="wait">
              <motion.div
                key={tab}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
              >
                <CodeBlock
                  title={TABS[tab].file}
                  language={TABS[tab].lang}
                  code={TABS[tab].code}
                  copyable
                />
              </motion.div>
            </AnimatePresence>
          </Reveal>
        </div>
      </section>

      {/* ── Standards / security ───────────────────────────── */}
      <section className={styles.security}>
        <div className="container-wide">
          <Reveal className={styles.sectionHead}>
            <h2>Built on the protocols your security team already trusts.</h2>
          </Reveal>
          <Stagger className={styles.standards}>
            {STANDARDS.map((s) => (
              <StaggerItem className={styles.standard} key={s.label}>
                <span className={styles.standardIcon}>{s.icon}</span>
                {s.label}
              </StaggerItem>
            ))}
          </Stagger>
        </div>
      </section>

      {/* ── Final CTA ──────────────────────────────────────── */}
      <section className={styles.cta2}>
        <div className="container-wide">
          <Reveal className={styles.ctaPanel}>
            <Aurora intensity="soft" />
            <div className={styles.ctaContent}>
              <h2>Give your users one login. Today.</h2>
              <p>Open the API reference and make your first authenticated request in minutes.</p>
              <div className={styles.ctaActions}>
                <MagneticButton to="/apis" className="btn btn-primary btn-lg">
                  Read the API reference <PiArrowRightBold />
                </MagneticButton>
                <a
                  href="https://github.com/dimssu/Mudra-Guide"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn-secondary btn-lg"
                >
                  <PiGithubLogoFill /> View on GitHub <PiArrowUpRightBold />
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
};

const fade = {
  hidden: { opacity: 0, y: 20 },
  show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] as const } },
};

export default Home;
