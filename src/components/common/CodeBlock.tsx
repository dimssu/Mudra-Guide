import React, { useState } from 'react';
import { Highlight, type PrismTheme } from 'prism-react-renderer';
import { PiCheckBold, PiCopyBold } from 'react-icons/pi';
import styles from '@/styles/components/CodeBlock.module.scss';

interface CodeBlockProps {
  code: string;
  language: string;
  showLineNumbers?: boolean;
  /** filename shown in the window tab */
  title?: string;
  copyable?: boolean;
  /** small label on the right of the title bar, e.g. an HTTP method */
  badge?: React.ReactNode;
}

// Custom Prism theme tuned to the Mudra dark palette.
const mudraTheme: PrismTheme = {
  plain: { color: '#cdd4e3', backgroundColor: 'transparent' },
  styles: [
    { types: ['comment', 'prolog', 'doctype', 'cdata'], style: { color: '#5a6173', fontStyle: 'italic' } },
    { types: ['punctuation'], style: { color: '#7e879b' } },
    { types: ['property', 'tag', 'boolean', 'number', 'constant', 'symbol'], style: { color: '#f5b95c' } },
    { types: ['selector', 'attr-name', 'string', 'char', 'builtin', 'inserted'], style: { color: '#41d39a' } },
    { types: ['operator', 'entity', 'url', 'variable'], style: { color: '#9db1ff' } },
    { types: ['atrule', 'attr-value', 'keyword'], style: { color: '#9db1ff' } },
    { types: ['function', 'class-name'], style: { color: '#6d8bff' } },
    { types: ['regex', 'important'], style: { color: '#ff6b6b' } },
  ],
};

const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language,
  showLineNumbers = true,
  title,
  copyable = false,
  badge,
}) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard
      .writeText(code.trim())
      .then(() => {
        setCopied(true);
        window.setTimeout(() => setCopied(false), 1800);
      })
      .catch(() => undefined);
  };

  return (
    <div className={styles.window}>
      <div className={styles.titlebar}>
        <span className={styles.dots} aria-hidden="true">
          <i /> <i /> <i />
        </span>
        {title && <span className={styles.filename}>{title}</span>}
        <span className={styles.right}>
          {badge}
          {copyable && (
            <button className={styles.copyBtn} onClick={handleCopy} aria-label="Copy code">
              {copied ? <PiCheckBold /> : <PiCopyBold />}
              <span>{copied ? 'Copied' : 'Copy'}</span>
            </button>
          )}
        </span>
      </div>

      <Highlight theme={mudraTheme} code={code.trim()} language={language as never}>
        {({ className, style, tokens, getLineProps, getTokenProps }) => (
          <pre className={`${className} ${styles.code}`} style={style}>
            {tokens.map((line, i) => (
              <div key={i} {...getLineProps({ line })} className={styles.line}>
                {showLineNumbers && <span className={styles.ln}>{i + 1}</span>}
                <span className={styles.content}>
                  {line.map((token, key) => (
                    <span key={key} {...getTokenProps({ token })} />
                  ))}
                </span>
              </div>
            ))}
          </pre>
        )}
      </Highlight>
    </div>
  );
};

export default CodeBlock;
