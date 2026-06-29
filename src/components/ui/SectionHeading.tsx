import { cn } from '@/lib/utils';

export function SectionHeading({
  index,
  title,
  subtitle,
  className,
}: {
  index?: string;
  title: string;
  subtitle?: string;
  className?: string;
}) {
  return (
    <div className={cn('mb-10 md:mb-14', className)}>
      <div className="mb-3 flex items-center gap-3">
        {index && (
          <span className="font-mono text-sm text-neon-cyan/70">{index}</span>
        )}
        <span className="h-px w-12 bg-gradient-to-r from-neon-cyan to-transparent" />
        <span className="font-mono text-xs uppercase tracking-[0.3em] text-neon-cyan/60">
          {subtitle}
        </span>
      </div>
      <h2 className="font-display text-3xl font-bold uppercase tracking-wide text-white md:text-5xl">
        {title}
      </h2>
    </div>
  );
}
