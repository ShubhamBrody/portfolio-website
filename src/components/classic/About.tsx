import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { about, education, profile } from '@/data/portfolio';

export function About() {
  return (
    <section id="about" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading index="01" subtitle="Identity" title="About Me" />
        </Reveal>

        <div className="grid gap-12 md:grid-cols-[1.4fr_1fr]">
          <div>
            <Reveal>
              <h3 className="mb-6 font-display text-2xl font-semibold text-glow-cyan">
                {about.headline}
              </h3>
            </Reveal>
            <div className="space-y-5">
              {about.paragraphs.map((p, i) => (
                <Reveal key={i} variant="left" delay={i * 0.08}>
                  <p className="font-sans text-lg leading-relaxed text-white/70">{p}</p>
                </Reveal>
              ))}
            </div>

            <Reveal delay={0.2}>
              <div className="mt-8 flex flex-wrap gap-3">
                {about.focus.map((f) => (
                  <span
                    key={f}
                    className="rounded-full border border-neon-cyan/30 bg-neon-cyan/5 px-4 py-1.5 font-mono text-xs uppercase tracking-wide text-neon-cyan/90"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          {/* Terminal-style identity card */}
          <Reveal variant="right" delay={0.15}>
            <div className="hud-corner glass-panel rounded-lg p-1">
              <div className="rounded-md bg-void-50/80 p-5 font-mono text-sm">
                <div className="mb-4 flex items-center gap-2 border-b border-white/10 pb-3">
                  <span className="h-3 w-3 rounded-full bg-neon-magenta" />
                  <span className="h-3 w-3 rounded-full bg-neon-yellow" />
                  <span className="h-3 w-3 rounded-full bg-neon-green" />
                  <span className="ml-2 text-white/40">~/shubham — zsh</span>
                </div>
                <p className="text-neon-green">
                  <span className="text-white/40">$</span> whoami
                </p>
                <p className="mb-3 text-white/80">{profile.name}</p>
                <p className="text-neon-green">
                  <span className="text-white/40">$</span> cat role.txt
                </p>
                <p className="mb-3 text-white/80">
                  {profile.title} · ex-{profile.formerCompany} · {profile.location}
                </p>
                {profile.available && (
                  <>
                    <p className="text-neon-green">
                      <span className="text-white/40">$</span> cat status.txt
                    </p>
                    <p className="mb-3 text-neon-cyan">● Open to new roles — SWE / AI engineering</p>
                  </>
                )}
                <p className="text-neon-green">
                  <span className="text-white/40">$</span> cat education.txt
                </p>
                {education.map((e) => (
                  <p key={e.institution} className="mb-1 text-white/80">
                    {e.degree}
                    <br />
                    <span className="text-neon-cyan">{e.institution}</span> · {e.start}–{e.end}
                  </p>
                ))}
                <p className="mt-3 text-neon-green">
                  <span className="text-white/40">$</span>{' '}
                  <span className="animate-flicker">▋</span>
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
