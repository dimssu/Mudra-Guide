import React, { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { PiCheckBold, PiCopyBold, PiTerminalWindowFill } from 'react-icons/pi';
import CodeBlock from '@/components/common/CodeBlock';
import Aurora from '@/components/motion/Aurora';
import { Reveal } from '@/components/motion/Reveal';
import styles from '@/styles/pages/Apis.module.scss';

const BASE_URL = 'https://mudra.dimssu.com/mudra/auth';

type Endpoint = {
  title: string;
  method: 'POST';
  path: string;
  description: string;
  request: string;
  response: string;
};

const ENDPOINTS: Record<string, Endpoint> = {
  register: {
    title: 'Register',
    method: 'POST',
    path: '/register',
    description: 'Create a new user account in the Mudra SSO directory.',
    request: `curl -X POST ${BASE_URL}/register \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "ava.mehta@northwind.dev",
    "password": "your-password",
    "firstName": "Ava",
    "lastName": "Mehta"
  }'`,
    response: `{
  "id": "usr_7Hd2bQ",
  "email": "ava.mehta@northwind.dev",
  "createdAt": "2026-06-17T09:24:11Z"
}`,
  },
  login: {
    title: 'Login',
    method: 'POST',
    path: '/login',
    description: 'Authenticate a user and receive an access and refresh token pair.',
    request: `curl -X POST ${BASE_URL}/login \\
  -H "Content-Type: application/json" \\
  -d '{
    "email": "ava.mehta@northwind.dev",
    "password": "your-password"
  }'`,
    response: `{
  "accessToken": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
  "refreshToken": "rt_9f2c8b41ad6e4f07c3",
  "tokenType": "Bearer",
  "expiresIn": 900
}`,
  },
  'refresh-token': {
    title: 'Refresh token',
    method: 'POST',
    path: '/refresh-token',
    description: 'Exchange a valid refresh token for a fresh access token.',
    request: `curl -X POST ${BASE_URL}/refresh-token \\
  -H "Content-Type: application/json" \\
  -d '{
    "refreshToken": "rt_9f2c8b41ad6e4f07c3"
  }'`,
    response: `{
  "accessToken": "eyJhbGciOiJSUzI1NiIsInR5cCI6IkpXVCJ9...",
  "tokenType": "Bearer",
  "expiresIn": 900
}`,
  },
  logout: {
    title: 'Logout',
    method: 'POST',
    path: '/logout',
    description: 'Invalidate the current session and revoke its refresh token.',
    request: `curl -X POST ${BASE_URL}/logout \\
  -H "Authorization: Bearer YOUR_ACCESS_TOKEN" \\
  -H "Content-Type: application/json"`,
    response: `{
  "revoked": true
}`,
  },
  'verify-token': {
    title: 'Verify token',
    method: 'POST',
    path: '/verify-token',
    description: 'Validate an access token and return the associated user claims.',
    request: `curl -X POST ${BASE_URL}/verify-token \\
  -H "Content-Type: application/json" \\
  -d '{
    "token": "YOUR_ACCESS_TOKEN"
  }'`,
    response: `{
  "valid": true,
  "sub": "usr_7Hd2bQ",
  "email": "ava.mehta@northwind.dev",
  "exp": 1781600000
}`,
  },
};

type ApiKey = keyof typeof ENDPOINTS;

const Apis: React.FC = () => {
  const [selected, setSelected] = useState<ApiKey>('register');
  const [copiedBase, setCopiedBase] = useState(false);
  const api = ENDPOINTS[selected];

  const copyBase = () => {
    navigator.clipboard.writeText(BASE_URL).then(() => {
      setCopiedBase(true);
      window.setTimeout(() => setCopiedBase(false), 1800);
    });
  };

  return (
    <div className={styles.page}>
      <section className={styles.head}>
        <Aurora intensity="soft" />
        <div className={`container-wide ${styles.headInner}`}>
          <Reveal>
            <span className="eyebrow"><PiTerminalWindowFill /> API reference</span>
          </Reveal>
          <Reveal delay={0.05}>
            <h1>Five endpoints. One integration.</h1>
          </Reveal>
          <Reveal delay={0.1}>
            <p className={styles.sub}>
              Every Mudra call is a JSON request over HTTPS. No SDK required, though one helps. Pick an
              endpoint to see the request and the shape of the response.
            </p>
          </Reveal>
          <Reveal delay={0.15}>
            <div className={styles.baseUrl}>
              <span className={styles.baseLabel}>BASE URL</span>
              <code>{BASE_URL}</code>
              <button onClick={copyBase} aria-label="Copy base URL">
                {copiedBase ? <PiCheckBold /> : <PiCopyBold />}
              </button>
            </div>
          </Reveal>
        </div>
      </section>

      <section className={styles.explorer}>
        <div className={`container-wide ${styles.explorerGrid}`}>
          <aside className={styles.menu} aria-label="Endpoints">
            <p className={styles.menuLabel}>Endpoints</p>
            <ul>
              {(Object.keys(ENDPOINTS) as ApiKey[]).map((key) => {
                const e = ENDPOINTS[key];
                const active = selected === key;
                return (
                  <li key={key}>
                    <button
                      className={`${styles.menuItem} ${active ? styles.menuActive : ''}`}
                      onClick={() => setSelected(key)}
                    >
                      {active && (
                        <motion.span
                          layoutId="api-rail"
                          className={styles.rail}
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                        />
                      )}
                      <span className={styles.mMethod}>{e.method}</span>
                      <span className={styles.mTitle}>{e.title}</span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </aside>

          <div className={styles.content}>
            <AnimatePresence mode="wait">
              <motion.div
                key={selected}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              >
                <div className={styles.endpointHead}>
                  <span className={styles.method}>{api.method}</span>
                  <code className={styles.endpointPath}>{api.path}</code>
                </div>
                <h2>{api.title}</h2>
                <p className={styles.endpointDesc}>{api.description}</p>

                <p className={styles.blockLabel}>Request</p>
                <CodeBlock
                  title={`${api.title} request`}
                  language="bash"
                  code={api.request}
                  copyable
                  showLineNumbers={false}
                />

                <p className={styles.blockLabel}>Response</p>
                <CodeBlock
                  title="200 OK"
                  language="json"
                  code={api.response}
                  badge={<span className={styles.ok}>200</span>}
                />
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Apis;
