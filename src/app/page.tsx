import { ClassicNav } from '@/components/classic/ClassicNav';
import { Hero } from '@/components/classic/Hero';
import { About } from '@/components/classic/About';
import { Experience } from '@/components/classic/Experience';
import { Projects } from '@/components/classic/Projects';
import { SkillsAssembly } from '@/components/classic/SkillsAssembly';
import { Achievements } from '@/components/classic/Achievements';
import { Contact } from '@/components/classic/Contact';
import { Footer } from '@/components/classic/Footer';
import { ScrollProgress } from '@/components/classic/ScrollProgress';
import { InteractiveBackground } from '@/components/ui/InteractiveBackground';
import ThemeSwitcher from '@/components/ui/ThemeSwitcher';
import { profile, skillGroups } from '@/data/portfolio';

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: profile.name,
  jobTitle: profile.title,
  worksFor: { '@type': 'Organization', name: profile.company },
  address: { '@type': 'PostalAddress', addressLocality: profile.location },
  email: profile.email,
  knowsAbout: skillGroups.flatMap((g) => g.skills),
  alumniOf: 'Graphic Era Hill University',
  description: profile.summary,
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <InteractiveBackground />
      <ScrollProgress />
      <ThemeSwitcher />
      <ClassicNav />
      <main className="relative overflow-hidden">
        {/* Ambient glow over the interactive mesh background */}
        <div className="pointer-events-none fixed inset-0 -z-10 bg-radial-glow" />

        <Hero />
        <About />
        <Experience />
        <Projects />
        <SkillsAssembly />
        <Achievements />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
