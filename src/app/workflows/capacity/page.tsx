import type { Metadata } from 'next';
import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Contact } from '@/components/sections/Contact';
import { CapacityPlanner } from '@/components/sections/CapacityPlanner';
import { assumptions as A, consultants, deals, noteExample } from '@/lib/capacity/sample';

export const metadata: Metadata = {
  title: 'A capacity forecast for an onboarding team | Oguzhan Durace',
  description:
    'Sixteen weeks of customer onboarding work against the people who can do it, per language and product. Sample data, real counting, and a clear line between integration, automation and AI.',
  alternates: { canonical: '/workflows/capacity/' },
};

const sum = (xs: number[]) => xs.reduce((a, b) => a + b, 0);

const layers = [
  {
    name: 'Plain integration',
    text: 'In a real rollout the pipeline would come from the CRM, absences from the HR system, running projects from the project tool. Three exports with three owners. This part needs agreed field names and a nightly pull. It needs no intelligence, and I expect most of the calendar time to go there.',
  },
  {
    name: 'Automation',
    text: 'The counting on this page. Hours per week and pool, against people. Rules a planner can read and change. With live data it would run every night and speak up only when a week changes from fine to short or back.',
  },
  {
    name: 'AI',
    text: 'Reading the sales handover note. The language, the payroll scope and whether a start date can move often live in free text and not in a field. A model fills those fields, marks what it is unsure about, and a person confirms. It could also draft the message that asks a customer to start later. A person sends it.',
  },
  {
    name: 'Not AI',
    text: 'The forecast itself. A model that estimates hours is right on average and wrong in the one week that matters, and nobody can open it to see why. Here every number adds up from a list of customers and a list of people.',
  },
];

const assumed: [string, string][] = [
  ['Project time', `${Math.round(A.utilisation * 100)}% of contract hours. The rest is meetings, training and internal work.`],
  [
    'Core setup',
    `Small ${sum(A.core.S)} h over ${A.core.S.length} weeks, medium ${sum(A.core.M)} h over ${A.core.M.length}, large ${sum(A.core.L)} h over ${A.core.L.length}. Heavier at the start.`,
  ],
  [
    'Payroll',
    `A second project with its own specialist. ${sum(A.payroll.S)} to ${sum(A.payroll.L)} h over ${A.payroll.S.length} to ${A.payroll.L.length} weeks, heaviest in the parallel runs before the first live payroll.`,
  ],
  [
    'Open deals',
    `Contract out counts ${Math.round(A.prob.contract * 100)}%, in negotiation ${Math.round(A.prob.negotiation * 100)}%.`,
  ],
  ['New colleague', `No project hours in the first ${A.ramp.findIndex((r) => r > 0)} weeks, then half, full after ${A.ramp.length}.`],
  ['Hiring', `${A.hireLeadWeeks} weeks from approval to first day, with notice periods.`],
  ['Noise', `A gap under ${A.noise} hours a week is inside the error of these estimates. It shows as tight, not short.`],
];

const checkFirst = [
  'Planned hours against logged hours for the last fifty finished projects. If the effort curve is wrong, everything after it is wrong.',
  'How often a start date in the CRM survives until the kickoff call.',
  'Win rate per stage, measured, per market. The percentages here are placeholders.',
  'Who can really deliver in a second language. Asked in person, not read from a profile.',
];

const leftOut = [
  'Who gets which customer. This page says whether there are enough people. Assignment is a second decision with a different owner.',
  'The hiring view. Sixteen weeks is the window where only moving work helps, because a new hire is not yet at half speed. A hiring decision needs a coarser view over two quarters.',
  'Partner capacity, overtime and money. All three are real levers. Each needs data I did not want to invent.',
];

export default function CapacityPlannerPage() {
  return (
    <>
      <Navbar />
      <main id="main">
        <div className="wrap pb-20 pt-14 md:pt-20">
          <h1 className="display max-w-4xl text-[clamp(3rem,8vw,7rem)]">
            Enough people overall. <span className="text-accent">Not enough in the right place.</span>
          </h1>
          <p className="mt-8 max-w-2xl text-lg leading-relaxed text-text-secondary md:text-xl md:leading-relaxed">
            Every week an onboarding lead is asked the same thing: can we take the customers sales is
            about to sign? This planner answers it sixteen weeks ahead, from the deal pipeline, planned
            absences, languages and product mix.
          </p>
          <p className="mb-12 mt-4 max-w-2xl text-sm leading-relaxed text-text-muted">
            The data is invented: {deals.length} onboardings and {consultants.length} people at an HR
            software company that does not exist. The counting is real and runs in your browser. I own
            the planning rules, the sample design and the checks. Claude supports the implementation.{' '}
            <a href="/systems/#capacity-planner" className="link">
              Full case study
            </a>
          </p>

          <CapacityPlanner />

          <section className="mt-20 grid grid-cols-1 gap-x-10 gap-y-6 border-t border-ink pt-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-2xl leading-tight md:text-4xl">
                Integration, automation or AI
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                The first decision in a project like this is which of the three each part is. Most of
                it is not AI.
              </p>
            </div>
            <dl className="lg:col-span-8">
              {layers.map((l) => (
                <div key={l.name} className="grid grid-cols-1 gap-x-6 gap-y-1 border-b border-border-subtle py-4 sm:grid-cols-4">
                  <dt className="font-medium">{l.name}</dt>
                  <dd className="leading-relaxed text-text-secondary sm:col-span-3">{l.text}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-16 grid grid-cols-1 gap-x-10 gap-y-6 border-t border-ink pt-8 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <h2 className="text-2xl leading-tight md:text-4xl">The one AI step, shown</h2>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                The note is invented. A 9 billion parameter model on my laptop read it on 23 December 2026, and
                this is its first answer, word for word. The page itself makes no model calls.
              </p>
              <p className="mono-label mb-2 mt-8">The note</p>
              <p className="border-l-2 border-ink pl-4 text-xl font-medium leading-snug">{noteExample.note}</p>
            </div>
            <div className="lg:col-span-7">
              <p className="mono-label mb-2">What was read</p>
              <ul>
                {noteExample.read.map((f) => (
                  <li key={f.field} className="grid grid-cols-1 gap-x-6 gap-y-1 border-b border-border-subtle py-3 sm:grid-cols-12">
                    <span className="font-medium sm:col-span-4">{f.field}</span>
                    <span className="leading-relaxed text-text-secondary sm:col-span-5">{f.value}</span>
                    <span className={`text-sm sm:col-span-3 sm:text-right ${f.sure ? 'text-text-muted' : 'font-medium text-accent'}`}>
                      {f.sure ? 'It says: stated' : 'It says: a person must confirm'}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 max-w-xl text-sm leading-relaxed text-text-secondary">
                It found the fixed April payroll. It did not conclude that the start cannot move, and that
                one line decides which moves the planner is offered. So a person makes that call. I ran it
                three times. Once it put all 940 people at head office.
              </p>
            </div>
          </section>

          <section className="mt-16 grid grid-cols-1 gap-x-10 gap-y-6 border-t border-ink pt-8 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <h2 className="text-2xl leading-tight md:text-4xl">What I assumed</h2>
              <p className="mt-3 text-sm leading-relaxed text-text-secondary">
                Every number below is a placeholder that a real team replaces with its own in the first
                week.
              </p>
            </div>
            <dl className="lg:col-span-8">
              {assumed.map(([k, v]) => (
                <div key={k} className="grid grid-cols-1 gap-x-6 gap-y-1 border-b border-border-subtle py-3 sm:grid-cols-4">
                  <dt className="font-medium">{k}</dt>
                  <dd className="leading-relaxed text-text-secondary sm:col-span-3">{v}</dd>
                </div>
              ))}
            </dl>
          </section>

          <section className="mt-16 grid grid-cols-1 gap-x-10 gap-y-10 border-t border-ink pt-8 lg:grid-cols-2">
            <div>
              <h2 className="text-2xl leading-tight md:text-4xl">What I would check first with real data</h2>
              <ul className="mt-5">
                {checkFirst.map((c) => (
                  <li key={c} className="border-b border-border-subtle py-3 leading-relaxed text-text-secondary">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h2 className="text-2xl leading-tight md:text-4xl">What I left out on purpose</h2>
              <ul className="mt-5">
                {leftOut.map((c) => (
                  <li key={c} className="border-b border-border-subtle py-3 leading-relaxed text-text-secondary">
                    {c}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </div>
        <Contact />
      </main>
      <Footer />
    </>
  );
}
