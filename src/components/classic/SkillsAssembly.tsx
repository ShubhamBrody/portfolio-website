'use client';

import { motion, useReducedMotion, type Variants } from 'framer-motion';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';
import { Icon } from '@/components/ui/Icon';
import { TechIcon } from '@/components/ui/TechIcon';
import { skillGroups } from '@/data/portfolio';

const cardVariants: Variants = {
  hidden: { opacity: 0, y: 26 },
  show: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.45,
      ease: [0.22, 1, 0.36, 1],
      staggerChildren: 0.03,
      delayChildren: 0.08,
    },
  },
};

const chipVariants: Variants = {
  hidden: { opacity: 0, y: 10, scale: 0.82 },
  show: { opacity: 1, y: 0, scale: 1 },
};

export function SkillsAssembly() {
  const reduce = useReducedMotion();
  return (
    <section id="skills" className="relative py-24 md:py-32">
      <div className="mx-auto w-full max-w-6xl px-5">
        <Reveal>
          <SectionHeading index="04" subtitle="Arsenal" title="Skills & Stack" />
        </Reveal>

        <div className="grid gap-6 sm:grid-cols-2">
          {skillGroups.map((group) => (
            <motion.div
              key={group.category}
              initial={reduce ? false : 'hidden'}
              whileInView={reduce ? undefined : 'show'}
              animate={reduce ? 'show' : undefined}
              viewport={reduce ? undefined : { once: false, margin: '-60px' }}
              variants={cardVariants}
              className="card p-6"
            >
              <div className="mb-5 flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-md border border-accent/30 bg-accent/10 text-accent">
                  <Icon name={group.icon} size={20} />
                </span>
                <h3 className="font-display text-lg font-semibold tracking-wide text-white">
                  {group.category}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2.5">
                {group.skills.map((skill) => (
                  <motion.span
                    key={skill}
                    variants={chipVariants}
                    transition={{ type: 'spring', stiffness: 420, damping: 24 }}
                    className="inline-flex items-center gap-1.5 rounded-md border border-white/10 bg-white/5 px-3 py-1.5 font-mono text-sm text-ink-muted transition-colors hover:border-accent/40 hover:bg-accent/5 hover:text-accent"
                  >
                    <TechIcon name={skill} size={14} />
                    {skill}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
