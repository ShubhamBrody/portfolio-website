'use client';

import { useState } from 'react';
import { Send, Mail, Phone, MapPin } from 'lucide-react';
import { profile } from '@/data/portfolio';
import { Icon } from '@/components/ui/Icon';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { Reveal } from '@/components/ui/Reveal';

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name || 'someone'}`);
    const body = encodeURIComponent(
      `${form.message}\n\n— ${form.name}${form.email ? ` (${form.email})` : ''}`
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="relative py-24 md:py-32">
      <div className="mx-auto max-w-6xl px-5">
        <Reveal>
          <SectionHeading index="06" subtitle="Uplink" title="Get In Touch" />
        </Reveal>

        <div className="grid gap-10 md:grid-cols-2">
          <Reveal variant="left">
            <div>
              <h3 className="mb-4 font-display text-2xl font-semibold text-glow-cyan">
                Let&apos;s build something.
              </h3>
              <p className="mb-8 max-w-md font-sans text-lg text-white/70">
                Open to roles, collaborations, and conversations about AI systems,
                distributed platforms, and ambitious side projects.
              </p>

              <ul className="space-y-4">
                <li>
                  <a
                    href={`mailto:${profile.email}`}
                    className="flex items-center gap-3 font-sans text-white/70 transition-colors hover:text-neon-cyan"
                  >
                    <Mail size={18} className="text-neon-cyan" />
                    {profile.email}
                  </a>
                </li>
                <li>
                  <a
                    href={`tel:${profile.phone.replace(/\s/g, '')}`}
                    className="flex items-center gap-3 font-sans text-white/70 transition-colors hover:text-neon-cyan"
                  >
                    <Phone size={18} className="text-neon-cyan" />
                    {profile.phone}
                  </a>
                </li>
                <li className="flex items-center gap-3 font-sans text-white/70">
                  <MapPin size={18} className="text-neon-cyan" />
                  {profile.location}
                </li>
              </ul>

              <div className="mt-8 flex gap-4">
                {profile.socials.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target={s.href.startsWith('http') ? '_blank' : undefined}
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    className="flex h-11 w-11 items-center justify-center rounded-md border border-white/10 bg-white/5 text-white/60 transition-all hover:border-neon-cyan/50 hover:text-neon-cyan hover:shadow-neon-cyan"
                  >
                    <Icon name={s.icon} size={20} />
                  </a>
                ))}
              </div>
            </div>
          </Reveal>

          <Reveal variant="right" delay={0.1}>
            <form onSubmit={handleSubmit} className="glass-panel rounded-lg p-6">
              <div className="mb-4">
                <label className="mb-1.5 block font-mono text-xs uppercase tracking-wide text-white/50">
                  Name
                </label>
                <input
                  required
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="w-full rounded-md border border-white/10 bg-void-50/80 px-4 py-3 font-sans text-white outline-none transition-colors focus:border-neon-cyan/60"
                  placeholder="Ada Lovelace"
                />
              </div>
              <div className="mb-4">
                <label className="mb-1.5 block font-mono text-xs uppercase tracking-wide text-white/50">
                  Email
                </label>
                <input
                  type="email"
                  required
                  value={form.email}
                  onChange={(e) => setForm({ ...form, email: e.target.value })}
                  className="w-full rounded-md border border-white/10 bg-void-50/80 px-4 py-3 font-sans text-white outline-none transition-colors focus:border-neon-cyan/60"
                  placeholder="you@company.com"
                />
              </div>
              <div className="mb-6">
                <label className="mb-1.5 block font-mono text-xs uppercase tracking-wide text-white/50">
                  Message
                </label>
                <textarea
                  required
                  rows={4}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="w-full resize-none rounded-md border border-white/10 bg-void-50/80 px-4 py-3 font-sans text-white outline-none transition-colors focus:border-neon-cyan/60"
                  placeholder="Let's talk about…"
                />
              </div>
              <button
                type="submit"
                className="group flex w-full items-center justify-center gap-2 rounded-md border border-neon-cyan/50 bg-neon-cyan/10 px-6 py-3.5 font-display text-sm font-semibold uppercase tracking-wider text-neon-cyan transition-all hover:shadow-neon-cyan"
              >
                <Send size={18} />
                Transmit Message
              </button>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
