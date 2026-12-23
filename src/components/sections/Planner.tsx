import { WeekGrid } from '@/components/ui/WeekGrid';
import { compute } from '@/lib/capacity/engine';
import { assumptions, consultants, deals } from '@/lib/capacity/sample';

/** The same forecast the planner page opens with, worked out when the site is built. */
const plan = compute(consultants, deals, assumptions, 'weighted');
const peak = Math.round(Math.max(...plan.total.map((c) => c.load)) * 100);

export function Planner() {
  return (
    <section id="planner" aria-labelledby="planner-title" className="wrap pt-20 md:pt-32">
      <div className="grid grid-cols-1 gap-x-14 gap-y-9 lg:grid-cols-12 lg:items-center">
        <div className="lg:col-span-5">
          <h2 id="planner-title" className="display text-[clamp(2.7rem,5.4vw,5rem)]">
            {peak}% busy at most. Still short of people.
          </h2>
          <p className="mt-6 text-xl leading-relaxed text-text-secondary">
            Can the team take the customers that sales is about to sign? The total says yes. The red weeks say
            no, because free hours in Spanish do not run a German payroll. Open a red week, see why it is
            short, and try to fix it.
          </p>
          <a
            href="/workflows/capacity/#plan"
            className="mt-7 inline-block bg-ink px-6 py-4 text-lg font-semibold text-white transition-colors duration-200 hover:bg-poster hover:text-ink"
          >
            Try to fix the plan
          </a>
        </div>

        <div className="lg:col-span-7">
          <WeekGrid plan={plan} linked />
          <p className="mt-4 text-sm leading-relaxed text-text-muted">
            Each row is one team, 16 weeks from left to right. Darker means busier, red means hours are missing.
            Working prototype for the people who set up new customers. The company is invented, the counting is
            real.
          </p>
        </div>
      </div>
    </section>
  );
}
