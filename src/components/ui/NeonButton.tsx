import Link from 'next/link';
import { cn } from '@/lib/utils';

type Variant = 'primary' | 'ghost';

const base =
  'group relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-md px-6 py-3 font-display text-sm font-semibold uppercase tracking-wider transition-all duration-300';

const variants: Record<Variant, string> = {
  primary:
    'bg-neon-cyan/10 text-neon-cyan border border-neon-cyan/50 hover:bg-neon-cyan/20 hover:shadow-neon-cyan',
  ghost:
    'text-white/80 border border-white/15 hover:border-neon-magenta/60 hover:text-white hover:shadow-neon-magenta',
};

interface Props {
  children: React.ReactNode;
  href?: string;
  onClick?: () => void;
  variant?: Variant;
  className?: string;
  external?: boolean;
  download?: boolean;
}

export function NeonButton({
  children,
  href,
  onClick,
  variant = 'primary',
  className,
  external,
  download,
}: Props) {
  const classes = cn(base, variants[variant], className);
  const inner = (
    <>
      <span className="relative z-10 flex items-center gap-2">{children}</span>
      <span className="absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
    </>
  );

  if (href) {
    return (
      <Link
        href={href}
        onClick={onClick}
        className={classes}
        target={external ? '_blank' : undefined}
        rel={external ? 'noopener noreferrer' : undefined}
        download={download}
      >
        {inner}
      </Link>
    );
  }

  return (
    <button type="button" onClick={onClick} className={classes}>
      {inner}
    </button>
  );
}
