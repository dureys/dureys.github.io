import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Contact } from '@/components/sections/Contact';
import { Card } from '@/components/ui/Card';
import { enterpriseProjects, personalProjects } from '@/data/projects';

export const metadata: Metadata = {
  title: 'Case studies | Oguzhan Durace',
  description:
    'Eight pieces of work in detail: the problem, what I built, the tradeoffs and what came out of it. Enterprise delivery and my own products.',
  alternates: { canonical: '/systems/' },
  openGraph: {
    title: 'Case studies | Oguzhan Durace',
    description: 'The problem, what I built, the tradeoffs and what came out of it.',
    url: 'https://dureys.github.io/systems/',
  },
};

const registry = [...enterpriseProjects, ...personalProjects]
  .filter((p) => p.systemNo !== undefined && p.deepDive && p.deepDive.status !== 'Reference design')
  .sort((a, b) => (a.systemNo ?? 0) - (b.systemNo ?? 0));

export default function SystemsPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <div className="wrap pb-6 pt-14 md:pt-20">
          <p className="mono-label mb-8">Case studies</p>
          <h1 className="max-w-4xl text-[clamp(2.6rem,6vw,5rem)] font-medium leading-[0.98] tracking-[-0.03em]">
            The work, with the tradeoffs left in.
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-text-secondary md:text-xl md:leading-relaxed">
            Each case says what the problem was, what I owned, what exists today and what came out
            of it. Results from my jobs belong to those jobs. My own projects carry their real
            status, and the code is written with AI support.
          </p>

          <nav aria-label="Jump to a case study" className="mt-12 border-t border-ink">
            <ol className="grid sm:grid-cols-2">
              {registry.map((p, i) => (
                <li key={p.id} className="border-b border-border-subtle">
                  <a
                    href={'#' + p.id}
                    className="flex gap-4 py-3.5 pr-4 transition-colors duration-200 hover:text-accent"
                  >
                    <span className="font-mono text-sm text-text-muted">{String(i + 1).padStart(2, '0')}</span>
                    <span>{p.title}</span>
                  </a>
                </li>
              ))}
            </ol>
          </nav>
        </div>

        <div className="wrap pb-16 pt-8">
          {registry.map((p, i) => (
            <section id={p.id} key={p.id} aria-label={p.title}>
              <Card project={p} index={i + 1} />
            </section>
          ))}
        </div>

        <Contact />
      </main>
      <Footer />
    </>
  );
}
