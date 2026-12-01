import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Contact } from '@/components/sections/Contact';
import { WorkflowProof } from '@/components/sections/WorkflowProof';

export const metadata: Metadata = {
  title: 'Inside a working AI integration | Oguzhan Durace',
  description:
    'How a Telegram to calendar service handles unclear requests and failed writes, with recorded check results.',
  alternates: { canonical: '/workflows/task-intake/' },
};

export default function TaskIntake() {
  return (
    <>
      <Navbar />
      <main id="main">
        <div className="wrap pb-20 pt-14 md:pt-20">
          <p className="mono-label mb-8">Inside a working integration</p>
          <h1 className="max-w-4xl text-[clamp(2.6rem,6vw,5rem)] font-medium leading-[0.98] tracking-[-0.03em]">
            The request is easy. <em className="text-accent">The edges are the work.</em>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-text-secondary md:text-xl md:leading-relaxed">
            I send a message on Telegram and it becomes a task and a calendar entry. The interesting
            part is what happens when the date is unclear or a write fails halfway. Pick a scenario
            below to see how the service behaves.
          </p>
          <p className="mb-12 mt-4 max-w-2xl text-sm leading-relaxed text-text-muted">
            I own the workflow rules, the integration and the acceptance checks. Claude and Codex
            support the implementation.{' '}
            <a href="/systems/#task-calendar" className="link">
              Full case study
            </a>
          </p>

          <WorkflowProof />

          <section className="mt-16 grid grid-cols-1 gap-x-10 gap-y-4 border-t border-ink pt-8 lg:grid-cols-12">
            <h2 className="text-2xl font-medium leading-tight md:text-3xl lg:col-span-5">
              Taking the same pattern into a team
            </h2>
            <p className="leading-relaxed text-text-secondary lg:col-span-7">
              A team rollout would start with one process owner, a small set of allowed actions and
              a review of real failures. I would measure completed actions, corrections, duplicate
              incidents and the time people spend resolving exceptions before widening the scope.
            </p>
          </section>
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
