import { Reveal } from '@/components/ui/Reveal';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Icon } from '@/components/ui/Icon';
import { skillGroups } from '@/data/portfolio';

export function Skills() {
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading index="04" subtitle="Arsenal" title="Skills & Stack" />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group, i) => (
            <Reveal key={group.category} delay={i * 0.08}>
              <div className="glass-panel h-full rounded-lg p-6">
                <div className="mb-5 flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-md border border-neon-cyan/30 bg-neon-cyan/10 text-neon-cyan">
                    <Icon name={group.icon} size={20} />
                  </span>
                  <h3 className="font-display text-lg font-semibold uppercase tracking-wide text-white">
                    {group.category}
                  </h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-md border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-sm text-white/70 transition-colors hover:border-neon-cyan/40 hover:text-neon-cyan"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
