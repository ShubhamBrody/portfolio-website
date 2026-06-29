'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

type ThemeDef = { id: string; label: string; color: string };

const THEMES: ThemeDef[] = [
  { id: 'emerald', label: 'Emerald', color: '#34d399' },
  { id: 'sky', label: 'Sky', color: '#38bdf8' },
  { id: 'violet', label: 'Violet', color: '#a78bfa' },
  { id: 'amber', label: 'Amber', color: '#fbbf24' },
  { id: 'rose', label: 'Rose', color: '#fb7185' },
  { id: 'cyan', label: 'Cyan', color: '#22d3ee' },
];

const STORAGE_KEY = 'theme';

export default function ThemeSwitcher() {
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState('emerald');

  useEffect(() => {
    let stored = 'emerald';
    try {
      stored = localStorage.getItem(STORAGE_KEY) || 'emerald';
    } catch {
      /* ignore */
    }
    setActive(stored);
  }, []);

  // Close the popover on outside click / Escape.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (target && !target.closest('[data-theme-switcher]')) setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    window.addEventListener('mousedown', onClick);
    return () => {
      window.removeEventListener('keydown', onKey);
      window.removeEventListener('mousedown', onClick);
    };
  }, [open]);

  const applyTheme = (id: string) => {
    setActive(id);
    document.documentElement.setAttribute('data-theme', id);
    try {
      localStorage.setItem(STORAGE_KEY, id);
    } catch {
      /* ignore */
    }
    window.dispatchEvent(new CustomEvent('themechange', { detail: id }));
  };

  return (
    <div
      data-theme-switcher
      className="fixed bottom-5 right-5 z-50 flex flex-col items-end gap-3 print:hidden"
    >
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 320, damping: 26 }}
            className="glass-panel rounded-2xl p-3 shadow-card"
            role="listbox"
            aria-label="Color themes"
          >
            <p className="mb-2 px-1 font-mono text-[10px] uppercase tracking-[0.22em] text-ink-faint">
              Accent
            </p>
            <div className="grid grid-cols-3 gap-2">
              {THEMES.map((t) => {
                const isActive = active === t.id;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="option"
                    aria-selected={isActive}
                    aria-label={`${t.label} theme`}
                    title={t.label}
                    onClick={() => applyTheme(t.id)}
                    className="group grid h-9 w-9 place-items-center rounded-full border transition"
                    style={{
                      borderColor: isActive ? t.color : 'rgba(255,255,255,0.12)',
                      boxShadow: isActive ? `0 0 0 2px ${t.color}55` : 'none',
                    }}
                  >
                    <span
                      className="grid h-5 w-5 place-items-center rounded-full transition-transform group-hover:scale-110"
                      style={{ background: t.color }}
                    >
                      {isActive && (
                        <svg
                          width="11"
                          height="11"
                          viewBox="0 0 24 24"
                          fill="none"
                          stroke="#0a0c10"
                          strokeWidth="3.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          aria-hidden="true"
                        >
                          <path d="M20 6 9 17l-5-5" />
                        </svg>
                      )}
                    </span>
                  </button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        aria-label="Change accent color"
        aria-expanded={open}
        className="glass-panel grid h-12 w-12 place-items-center rounded-full text-accent-light shadow-card transition hover:scale-105 active:scale-95"
      >
        <svg
          width="21"
          height="21"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="M12 2.5c-5.2 0-9.5 3.9-9.5 8.7 0 4.3 3.3 6.8 6.7 6.8 1.4 0 1.9-.9 1.9-1.9 0-.6-.3-1-.6-1.4-.3-.4-.6-.8-.6-1.3 0-1 .8-1.7 1.8-1.7h1.4c3.2 0 5.9-2.3 5.9-5.4 0-2.6-3.4-3.8-7-3.8Z" />
          <circle cx="7.5" cy="11" r="1.05" fill="currentColor" stroke="none" />
          <circle cx="11" cy="7.8" r="1.05" fill="currentColor" stroke="none" />
          <circle cx="15.2" cy="9" r="1.05" fill="currentColor" stroke="none" />
        </svg>
      </button>
    </div>
  );
}
