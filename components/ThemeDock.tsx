'use client';

import { useEffect, useState } from 'react';

const MODE_KEY = 'ap-mode';
const COLOR_KEY = 'ap-page-bg';
const DEFAULT_PAPER = '#f7f1e1';
const DEFAULT_PLAIN = '#ffffff';

/** Floating controls under the support button: theme switch, page colour picker, and reset. */
export default function ThemeDock() {
  // Paper is the default. Plain only applies if the visitor turned it on.
  const [plain, setPlain] = useState(false);
  const [color, setColor] = useState<string | null>(null);
  const [showHex, setShowHex] = useState(false);

  useEffect(() => {
    try {
      setPlain(localStorage.getItem(MODE_KEY) === 'plain');
      setColor(localStorage.getItem(COLOR_KEY));
    } catch {
      // Private mode or blocked storage: keep the defaults.
    }
  }, []);

  useEffect(() => {
    document.documentElement.dataset.mode = plain ? 'plain' : 'paper';
  }, [plain]);

  useEffect(() => {
    const root = document.documentElement.style;
    if (color) root.setProperty('--page-bg', color);
    else root.removeProperty('--page-bg');
  }, [color]);

  function save(key: string, value: string | null) {
    try {
      if (value === null) localStorage.removeItem(key);
      else localStorage.setItem(key, value);
    } catch {}
  }

  function toggleMode() {
    const next = !plain;
    setPlain(next);
    save(MODE_KEY, next ? 'plain' : 'paper');
  }

  function pickColor(value: string) {
    setColor(value);
    save(COLOR_KEY, value);
  }

  function reset() {
    setPlain(false);
    setColor(null);
    save(MODE_KEY, null);
    save(COLOR_KEY, null);
    setShowHex(false);
  }

  const shownColor = color ?? (plain ? DEFAULT_PLAIN : DEFAULT_PAPER);

  return (
    <div className="dock">
      <a href="https://myhappr.com/apcodesphere" target="_blank" rel="noopener noreferrer" className="dock-support" aria-label="Support Me">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://myhappr.com/icons/myhappr-icon-transparent.png" alt="Support Me" width={56} height={56} />
      </a>

      <button
        type="button"
        className="dock-btn"
        onClick={toggleMode}
        aria-pressed={plain}
        aria-label={plain ? 'Switch to the paper theme' : 'Switch to the plain theme'}
        title={plain ? 'Paper theme' : 'Plain theme'}
      >
        {/* Sheet icon: the paper look. Filled when plain mode is on. */}
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8z" />
          <path d="M14 3v5h5" />
          <path d="M9 13h6M9 17h4" />
        </svg>
      </button>

      <div className="dock-picker">
        {showHex && <span className="dock-hex" role="status">{shownColor}</span>}
        <label className="dock-btn" title="Page background colour" aria-label="Page background colour">
          {/* Palette icon */}
          <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M12 22a10 10 0 1 1 10-10c0 2.2-1.8 3-3.5 3H16a2 2 0 0 0-1.5 3.3c.4.5.5 1.1.5 1.7 0 1.4-1 2-2 2z" />
            <circle cx="7.5" cy="11" r="1.3" fill="currentColor" />
            <circle cx="10.5" cy="7" r="1.3" fill="currentColor" />
            <circle cx="15" cy="7.5" r="1.3" fill="currentColor" />
            <circle cx="17.5" cy="11" r="1.3" fill="currentColor" />
          </svg>
          <input
            type="color"
            value={shownColor}
            onPointerDown={() => setShowHex(true)}
            onFocus={() => setShowHex(true)}
            onBlur={() => setShowHex(false)}
            onChange={(e) => pickColor(e.target.value)}
          />
        </label>
      </div>

      <button type="button" className="dock-btn" onClick={reset} aria-label="Reset theme and colour" title="Reset">
        {/* Reset icon */}
        <svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M3 12a9 9 0 1 0 2.6-6.4" />
          <path d="M3 4v5h5" />
        </svg>
      </button>
    </div>
  );
}
