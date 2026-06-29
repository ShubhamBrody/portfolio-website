import { profile } from '@/data/portfolio';
import { Icon } from '@/components/ui/Icon';

export function Footer() {
  return (
    <footer className="relative border-t border-white/10 py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-6 px-5 md:flex-row">
        <div className="text-center md:text-left">
          <p className="font-display text-lg font-bold uppercase tracking-widest text-white">
            {profile.firstName}
            <span className="text-accent">.</span>
          </p>
          <p className="mt-1 font-mono text-xs text-white/40">
            © {new Date().getFullYear()} {profile.name}. Built with Next.js · TypeScript · Tailwind.
          </p>
        </div>

        <div className="flex items-center gap-4">
          {profile.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target={s.href.startsWith('http') ? '_blank' : undefined}
              rel="noopener noreferrer"
              aria-label={s.label}
              className="text-white/50 transition-colors hover:text-neon-cyan"
            >
              <Icon name={s.icon} size={20} />
            </a>
          ))}
        </div>

        <a
          href="#top"
          className="font-mono text-xs uppercase tracking-wider text-accent/70 transition-colors hover:text-accent"
        >
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
