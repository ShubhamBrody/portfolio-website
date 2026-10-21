import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { CountUp } from '@/components/ui/CountUp';
import { achievements } from '@/data/portfolio';

export function Achievements() {
  return (
    <section id="achievements" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading index="05" subtitle="Trophy Wall" title="Achievements" />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {achievements.map((a, i) => (
            <Reveal key={a.id} variant="flip" delay={i * 0.12}>
              <div className="hud-corner group relative h-full rounded-lg border border-white/10 bg-void-100/50 p-7 text-center transition-all hover:border-neon-yellow/40">
                <p className="font-display text-5xl font-black text-gradient-cyber">
                  <CountUp value={a.metric} />
                </p>
                <h3 className="mt-4 font-display text-lg font-semibold uppercase tracking-wide text-white">
                  {a.title}
                </h3>
                <p className="mt-2 font-sans text-sm text-white/60">{a.detail}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
