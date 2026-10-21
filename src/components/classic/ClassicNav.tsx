'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Menu, X, Download } from 'lucide-react';
import { profile } from '@/data/portfolio';
import { cn } from '@/lib/utils';

const links = [
  { label: 'About', href: '#about' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Skills', href: '#skills' },
  { label: 'Contact', href: '#contact' },
];

export function ClassicNav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header
      className={cn(
        'fixed inset-x-0 top-0 z-50 transition-all duration-300',
        scrolled ? 'glass-panel py-3' : 'bg-transparent py-5'
      )}
    >
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-5">
        <Link
          href="#top"
          className="font-display text-lg font-bold uppercase tracking-widest text-white"
        >
          <span className="text-glow-cyan">{profile.firstName}</span>
          <span className="text-accent">.</span>
        </Link>

        <ul className="hidden items-center gap-8 md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <a
                href={l.href}
                className="font-sans text-sm uppercase tracking-wider text-white/70 transition-colors hover:text-neon-cyan"
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={profile.resumeUrl}
            download={profile.resumeDownloadName}
            className="hidden items-center gap-2 rounded-md border border-accent/50 bg-accent/10 px-4 py-2 font-display text-xs font-semibold uppercase tracking-wider text-accent transition-all hover:shadow-accent-glow sm:flex"
          >
            <Download size={16} />
            Résumé
          </a>
          <button
            type="button"
            aria-label="Toggle menu"
            onClick={() => setOpen((v) => !v)}
            className="text-white md:hidden"
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="glass-panel mx-5 mt-3 rounded-lg p-5 md:hidden">
          <ul className="flex flex-col gap-4">
            {links.map((l) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="font-sans text-base uppercase tracking-wider text-white/80"
                >
                  {l.label}
                </a>
              </li>
            ))}
            <li>
              <a
                href={profile.resumeUrl}
                download={profile.resumeDownloadName}
                className="font-display text-sm font-semibold uppercase tracking-wider text-accent"
              >
                Download Résumé
              </a>
            </li>
          </ul>
        </div>
      )}
    </header>
  );
}
