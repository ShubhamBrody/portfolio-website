'use client';

import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/dist/ScrollTrigger';
import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { TechIcon } from '@/components/ui/TechIcon';
import { experience } from '@/data/portfolio';

export function Experience() {
  const spine = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = spine.current;
    if (!el) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    gsap.registerPlugin(ScrollTrigger);
    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: el, start: 'top 80%', end: 'bottom 60%', scrub: 1 },
        }
      );
    });
    return () => ctx.revert();
  }, []);

  return (
    <section id="experience" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading index="02" subtitle="Career" title="Experience" />
        </Reveal>

        <div className="relative">
          {/* Timeline spine */}
          <div
            ref={spine}
            className="absolute left-0 top-0 h-full w-px origin-top bg-gradient-to-b from-accent via-neon-blue to-transparent md:left-1/2"
          />

          <div className="space-y-12">
            {experience.map((job, i) => (
              <Reveal key={job.id} variant={i % 2 === 0 ? 'left' : 'right'} delay={0.05}>
                <article className="relative pl-8 md:pl-0">
                  {/* Node */}
                  <span
                    className="absolute left-[-5px] top-2 h-3 w-3 rounded-full md:left-1/2 md:-translate-x-1/2"
                    style={{
                      backgroundColor: job.accent,
                      boxShadow: `0 0 12px ${job.accent}`,
                    }}
                  />

                  <div
                    className={
                      i % 2 === 0
                        ? 'md:w-1/2 md:pr-12'
                        : 'md:ml-auto md:w-1/2 md:pl-12'
                    }
                  >
                    <div className="glass-panel rounded-lg p-6">
                      <div className="mb-2 flex flex-wrap items-center justify-between gap-2">
                        <h3 className="flex items-center gap-2 font-display text-xl font-bold text-white">
                          <span style={{ color: job.accent }}>
                            <TechIcon name={job.company} size={20} />
                          </span>
                          {job.company}
                        </h3>
                        {job.current && (
                          <span className="rounded-full bg-neon-green/15 px-3 py-0.5 font-mono text-xs uppercase tracking-wide text-neon-green">
                            ● Current
                          </span>
                        )}
                      </div>
                      <p
                        className="mb-1 font-sans text-base font-semibold"
                        style={{ color: job.accent }}
                      >
                        {job.role}
                      </p>
                      <p className="mb-4 font-mono text-xs uppercase tracking-wide text-white/40">
                        {job.start} — {job.end} · {job.location}
                      </p>
                      <p className="mb-4 font-sans text-white/70">{job.summary}</p>

                      <ul className="space-y-2">
                        {job.highlights.map((h, hi) => (
                          <li
                            key={hi}
                            className="flex gap-2 font-sans text-sm leading-relaxed text-white/60"
                          >
                            <span className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full bg-neon-cyan" />
                            {h}
                          </li>
                        ))}
                      </ul>

                      <div className="mt-4 flex flex-wrap gap-2">
                        {job.tech.map((t) => (
                          <span
                            key={t}
                            className="rounded border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-white/60"
                          >
                            {t}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
