import { Github } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { TiltCard } from '@/components/ui/TiltCard';
import { TechIcon } from '@/components/ui/TechIcon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { projects } from '@/data/portfolio';

export function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading index="03" subtitle="Build Log" title="Projects" />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {projects.map((p, i) => (
            <Reveal key={p.id} variant="blur" delay={(i % 2) * 0.08}>
              <TiltCard>
                <article
                  className="relative h-full overflow-hidden rounded-xl border border-white/10 bg-surface/60 p-7 transition-colors duration-300 hover:border-white/20"
                  style={{ ['--accent' as string]: p.accent }}
                >
                  {/* Glow on hover */}
                  <div
                    className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full opacity-0 blur-[80px] transition-opacity duration-500 group-hover:opacity-40"
                    style={{ backgroundColor: p.accent }}
                  />

                <div className="mb-4 flex items-start justify-between gap-4">
                  <h3 className="font-display text-xl font-bold leading-tight text-white">
                    {p.name}
                  </h3>
                  <div className="flex flex-shrink-0 items-center gap-3">
                    {p.links?.map((l) => (
                      <a
                        key={l.href}
                        href={l.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${p.name} source code`}
                        className="relative z-20 text-white/40 transition-colors hover:text-accent"
                      >
                        <Github size={18} />
                      </a>
                    ))}
                    <span className="font-mono text-sm text-white/40">{p.year}</span>
                  </div>
                </div>

                <p
                  className="mb-5 font-sans text-base"
                  style={{ color: p.accent }}
                >
                  {p.tagline}
                </p>

                <ul className="mb-6 space-y-2">
                  {p.highlights.map((h, hi) => (
                    <li
                      key={hi}
                      className="flex gap-2 font-sans text-sm leading-relaxed text-white/60"
                    >
                      <span
                        className="mt-1.5 h-1 w-1 flex-shrink-0 rounded-full"
                        style={{ backgroundColor: p.accent }}
                      />
                      {h}
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-2">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="inline-flex items-center gap-1.5 rounded border border-white/10 bg-white/5 px-2.5 py-1 font-mono text-xs text-white/60"
                    >
                      <TechIcon name={s} size={12} />
                      {s}
                    </span>
                  ))}
                </div>
              </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
