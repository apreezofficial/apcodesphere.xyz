'use client';

import { useEffect, useState } from 'react';

const MODE_KEY = 'ap-mode';
const COLOR_KEY = 'ap-page-bg';

/** Floating controls under the support button: T switches the portfolio to plain, the palette sets the page colour. */
export default function ThemeDock() {
  // Paper is the default. Plain only applies if the visitor turned it on.
  const [plain, setPlain] = useState(false);
  const [color, setColor] = useState<string | null>(null);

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

  function toggleMode() {
    const next = !plain;
    setPlain(next);
    try {
      localStorage.setItem(MODE_KEY, next ? 'plain' : 'paper');
    } catch {}
  }

  function pickColor(value: string) {
    setColor(value);
    try {
      localStorage.setItem(COLOR_KEY, value);
    } catch {}
  }

  return (
    <div className="dock">
      <a href="https://myhappr.com/apcodesphere" target="_blank" rel="noopener noreferrer" className="dock-support" aria-label="Support Me">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="https://myhappr.com/icons/myhappr-icon-transparent.png" alt="Support Me" width={56} height={56} />
      </a>
      <button
        type="button"
        className="dock-btn dock-text"
        onClick={toggleMode}
        aria-pressed={plain}
        aria-label={plain ? 'Switch to the paper theme' : 'Switch to the plain theme'}
        title={plain ? 'Paper theme' : 'Plain theme'}
      >
        T
      </button>
      <label className="dock-btn" title="Page background colour" aria-label="Page background colour">
        <span aria-hidden="true">🎨</span>
        <input type="color" value={color ?? (plain ? '#ffffff' : '#f7f1e1')} onChange={(e) => pickColor(e.target.value)} />
      </label>
    </div>
  );
}
