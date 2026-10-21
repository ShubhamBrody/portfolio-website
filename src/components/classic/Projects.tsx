import { ArrowUpRight, ExternalLink, Github } from 'lucide-react';
import { Reveal } from '@/components/ui/Reveal';
import { TiltCard } from '@/components/ui/TiltCard';
import { TechIcon } from '@/components/ui/TechIcon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { profile, projects, type ProjectItem } from '@/data/portfolio';
import { cn } from '@/lib/utils';

const featured = projects.filter((p) => p.featured);
const more = projects.filter((p) => !p.featured);

function RepoLinks({ project, compact }: { project: ProjectItem; compact?: boolean }) {
  return (
    <div className="flex flex-wrap gap-3">
      {project.links?.map((l) => {
        const LinkIcon = l.href.includes('github.com') ? Github : ExternalLink;
        return (
          <a
            key={l.href}
            href={l.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.name} — ${l.label}`}
            className={cn(
              'repo-btn group/repo relative z-20 inline-flex items-center gap-2 rounded-md font-display font-semibold uppercase tracking-wider transition-all duration-300 hover:-translate-y-0.5',
              compact ? 'px-3 py-1.5 text-[11px]' : 'px-4 py-2.5 text-xs'
            )}
          >
            <LinkIcon size={compact ? 14 : 16} />
            {l.label}
            <ArrowUpRight
              size={compact ? 12 : 14}
              className="transition-transform group-hover/repo:-translate-y-0.5 group-hover/repo:translate-x-0.5"
            />
          </a>
        );
      })}
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading index="03" subtitle="Build Log" title="Projects" />
        </Reveal>

        <div className="grid gap-6 md:grid-cols-2">
          {featured.map((p, i) => (
            <Reveal key={p.id} variant="blur" delay={(i % 2) * 0.08}>
              <TiltCard>
                <article
                  className="relative flex h-full flex-col overflow-hidden rounded-xl border border-white/10 bg-surface/60 p-7 transition-colors duration-300 hover:border-white/20"
                  style={{ ['--card-accent' as string]: p.accent }}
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
                    <span className="flex-shrink-0 font-mono text-sm text-white/40">{p.year}</span>
                  </div>

                  <p className="mb-5 font-sans text-base" style={{ color: p.accent }}>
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

                  <div className="mb-6 flex flex-wrap gap-2">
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

                  {p.links?.length ? (
                    <div className="mt-auto border-t border-white/10 pt-5">
                      <RepoLinks project={p} />
                    </div>
                  ) : null}
                </article>
              </TiltCard>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mb-6 mt-20 flex items-center gap-4">
            <h3 className="font-display text-xl font-semibold uppercase tracking-wide text-white md:text-2xl">
              More from the lab
            </h3>
            <span className="h-px flex-1 bg-gradient-to-r from-white/15 to-transparent" />
          </div>
        </Reveal>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {more.map((p, i) => (
            <Reveal key={p.id} delay={(i % 3) * 0.06} className="h-full">
              <article
                className="card relative flex h-full flex-col bg-surface/60 p-5 transition-colors duration-300 hover:border-white/20"
                style={{ ['--card-accent' as string]: p.accent }}
              >
                <div className="mb-2 flex items-start justify-between gap-3">
                  <h4 className="font-display text-base font-semibold leading-snug text-white">
                    {p.name}
                  </h4>
                  <span className="flex-shrink-0 font-mono text-xs text-white/40">{p.year}</span>
                </div>
                <p className="mb-2 font-sans text-sm" style={{ color: p.accent }}>
                  {p.tagline}
                </p>
                <p className="mb-4 font-sans text-sm leading-relaxed text-white/55">
                  {p.highlights[0]}
                </p>
                <div className="mb-5 flex flex-wrap gap-1.5">
                  {p.stack.map((s) => (
                    <span
                      key={s}
                      className="inline-flex items-center gap-1 rounded border border-white/10 bg-white/5 px-2 py-0.5 font-mono text-[11px] text-white/55"
                    >
                      <TechIcon name={s} size={11} />
                      {s}
                    </span>
                  ))}
                </div>
                {p.links?.length ? (
                  <div className="mt-auto">
                    <RepoLinks project={p} compact />
                  </div>
                ) : null}
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="mt-14 flex flex-col items-center gap-4 text-center">
            <p className="font-mono text-xs uppercase tracking-[0.3em] text-white/40">
              Experiments, prototypes &amp; everything in between
            </p>
            <a
              href={`${profile.github}?tab=repositories`}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-3 rounded-md border border-accent/50 bg-accent/10 px-8 py-4 font-display text-sm font-semibold uppercase tracking-wider text-accent transition-all hover:-translate-y-0.5 hover:shadow-accent-glow"
            >
              <Github size={20} />
              Explore all repositories on GitHub
              <ArrowUpRight
                size={18}
                className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
