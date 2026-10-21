'use client';

import { motion } from 'framer-motion';
import { Download, ArrowDown, ArrowRight, ArrowUpRight, Github } from 'lucide-react';
import { profile } from '@/data/portfolio';
import { Icon } from '@/components/ui/Icon';
import { CountUp } from '@/components/ui/CountUp';

export function Hero() {
  return (
    <section
      id="top"
      className="relative flex min-h-screen items-center overflow-hidden"
    >
      {/* Animated backdrop */}
      <div className="pointer-events-none absolute inset-0 cyber-grid-bg [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" />
      <div className="pointer-events-none absolute inset-0 bg-radial-glow" />
      <div className="pointer-events-none absolute -left-40 top-1/4 h-96 w-96 rounded-full bg-neon-purple/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-1/4 h-96 w-96 rounded-full bg-neon-cyan/20 blur-[120px]" />

      <div className="mx-auto w-full max-w-6xl px-5 py-28">
        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-4 flex items-center gap-3 font-mono text-sm uppercase tracking-[0.4em] text-neon-cyan"
        >
          {profile.available ? (
            <>
              <span className="relative flex h-2.5 w-2.5">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-neon-green opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-neon-green" />
              </span>
              Open to new roles
            </>
          ) : (
            profile.title
          )}
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="font-display text-5xl font-black uppercase leading-[0.95] tracking-tight text-white sm:text-7xl md:text-8xl"
        >
          <span className="block">{profile.firstName}</span>
          <span className="block text-gradient-cyber">{profile.lastName}</span>
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="mt-6 max-w-2xl font-sans text-xl text-white/70 md:text-2xl"
        >
          {profile.title} <span className="text-neon-cyan">· ex-{profile.formerCompany}</span>.{' '}
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="mt-10 flex flex-wrap items-center gap-4"
        >
          <a
            href="#projects"
            className="group relative inline-flex items-center gap-2 overflow-hidden rounded-md border border-accent/50 bg-accent/10 px-7 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-accent transition-all hover:shadow-accent-glow"
          >
            View Work
            <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="group inline-flex items-center gap-2 rounded-md border border-white/25 bg-white/[0.06] px-7 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-white transition-all hover:border-white/50 hover:bg-white/10"
          >
            <Github size={18} />
            GitHub
            <ArrowUpRight
              size={16}
              className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
            />
          </a>
          <a
            href={profile.resumeUrl}
            download={profile.resumeDownloadName}
            className="inline-flex items-center gap-2 rounded-md border border-white/15 px-7 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-white/80 transition-all hover:border-neon-magenta/60 hover:text-white hover:shadow-neon-magenta"
          >
            <Download size={18} />
            Résumé
          </a>
        </motion.div>

        {/* Socials */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 0.45 }}
          className="mt-8 flex items-center gap-5"
        >
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              aria-label={s.label}
              className="text-white/50 transition-colors hover:text-neon-cyan"
            >
              <Icon name={s.icon} size={22} />
            </a>
          ))}
        </motion.div>

        {/* Stats band */}
        <motion.dl
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="mt-16 grid max-w-3xl grid-cols-2 gap-px overflow-hidden rounded-lg border border-white/10 bg-white/5 sm:grid-cols-4"
        >
          {profile.stats.map((stat) => (
            <div key={stat.label} className="bg-void-100/60 p-5 text-center">
              <dt className="font-display text-2xl font-bold text-glow-cyan md:text-3xl">
                <CountUp value={stat.value} />
              </dt>
              <dd className="mt-1 font-sans text-xs uppercase tracking-wide text-white/50">
                {stat.label}
              </dd>
            </div>
          ))}
        </motion.dl>
      </div>

      <a
        href="#about"
        aria-label="Scroll to about"
        className="absolute bottom-8 left-1/2 -translate-x-1/2 text-neon-cyan/60 transition-colors hover:text-neon-cyan"
      >
        <ArrowDown className="animate-bounce" />
      </a>
    </section>
  );
}
