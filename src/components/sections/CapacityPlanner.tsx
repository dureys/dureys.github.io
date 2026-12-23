'use client';
import { useEffect, useMemo, useRef, useState } from 'react';
import {
  compute,
  suggest,
  hangsOn,
  hireHelpsFrom,
  type Cell,
  type Move,
  type Stage,
  type View,
} from '@/lib/capacity/engine';
import { WeekGrid, teamName as poolLabel } from '@/components/ui/WeekGrid';
import { assumptions as A, consultants, deals, planStart } from '@/lib/capacity/sample';

const STAGE: Record<Stage, string> = {
  signed: 'signed',
  contract: 'contract out',
  negotiation: 'in negotiation',
};

const VIEWS: { id: View; label: string; hint: string }[] = [
  { id: 'signed', label: 'Signed only', hint: 'The floor. Work that is certain.' },
  { id: 'weighted', label: 'By chance of closing', hint: 'Each open deal counts with its chance.' },
  { id: 'all', label: 'As if all close', hint: 'The ceiling. Every open deal lands.' },
];

/** The answer in one line, per way of counting. scripts/capacity-check.mjs fails if one stops being true. */
const ANSWER: Record<View, string> = {
  signed: 'What is signed fits, except two weeks in French, when the only person in that team is away.',
  weighted: 'What is signed fits, except two weeks in French. The open deals are what overload German payroll.',
  all: 'No. If every open deal closes, four teams run short and moving work is not enough.',
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

function weekDate(week: number): string {
  const d = new Date(planStart);
  d.setUTCDate(d.getUTCDate() + week * 7);
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`;
}

function list(items: string[]): string {
  if (items.length <= 1) return items.join('');
  return `${items.slice(0, -1).join(', ')} and ${items[items.length - 1]}`;
}

const pct = (load: number) => (Number.isFinite(load) ? `${Math.round(load * 100)}%` : 'no cover');
const hrs = (h: number) => `${Math.round(h)} h`;
const plural = (n: number, word: string) => `${n} ${word}${n === 1 ? '' : 's'}`;

const dealById = new Map(deals.map((d) => [d.id, d]));
const personById = new Map(consultants.map((c) => [c.id, c]));

const SHOWN = 8;

const HATCH = {
  backgroundImage:
    'repeating-linear-gradient(135deg, rgba(17,17,16,0.16) 0 1.5px, transparent 1.5px 7px)',
};

function cellClass(cell: Cell, selected: boolean): string {
  const base =
    'flex h-11 w-full min-w-[3.1rem] cursor-pointer items-center justify-center border-b border-r border-border-subtle text-[0.95rem] tabular-nums transition-colors duration-150';
  const ring = selected ? ' outline outline-2 -outline-offset-2 outline-ink' : '';
  if (cell.status === 'short') return `${base} bg-accent font-medium text-paper${ring}`;
  if (cell.status === 'none') return `${base} text-text-muted${ring}`;
  return `${base} hover:bg-surface-hover${ring}`;
}

export function CapacityPlanner() {
  const [view, setView] = useState<View>('weighted');
  const [applied, setApplied] = useState<string[]>([]);
  const [picked, setPicked] = useState<{ pool: string; week: number } | null>(null);

  const base = useMemo(() => compute(consultants, deals, A, view), [view]);
  const options = useMemo(() => suggest(consultants, deals, A, view), [view]);
  const moves: Move[] = useMemo(
    () => options.filter((o) => applied.includes(o.move.id)).map((o) => o.move),
    [options, applied],
  );
  const plan = useMemo(() => compute(consultants, deals, A, view, moves), [view, moves]);

  // The cell shown in the detail panel: the one picked, or the worst short week.
  const focus = useMemo(() => {
    if (picked) return picked;
    let worst: { pool: string; week: number } | null = null;
    let most = 0;
    plan.pools.forEach((pool) =>
      plan.cells[pool].forEach((cell, week) => {
        if (cell.short > most) {
          most = cell.short;
          worst = { pool, week };
        }
      }),
    );
    return worst ?? { pool: plan.pools[0], week: 0 };
  }, [picked, plan]);

  const focusCell = plan.cells[focus.pool][focus.week];
  const hinge = useMemo(
    () => hangsOn(consultants, deals, A, view, moves, focus.pool, focus.week),
    [view, moves, focus],
  );

  // On a phone the short weeks sit outside the screen, so bring the chosen week into view.
  const grid = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const box = grid.current;
    const cell = box?.querySelector<HTMLElement>('td [aria-pressed="true"]');
    const label = box?.querySelector<HTMLElement>('tbody th');
    if (!box || !cell || !label || box.scrollWidth <= box.clientWidth) return;
    const left = cell.getBoundingClientRect().left - box.getBoundingClientRect().left;
    if (left < label.offsetWidth || left + cell.offsetWidth > box.clientWidth) {
      box.scrollLeft += left - label.offsetWidth - cell.offsetWidth;
    }
  }, [focus]);

  // A link from the home page names a week, for example #DE-payroll-7.
  useEffect(() => {
    const m = window.location.hash.match(/^#([A-Z]{2}-[a-z]+)-(\d+)$/);
    if (!m || !base.cells[m[1]]?.[Number(m[2])]) return;
    setPicked({ pool: m[1], week: Number(m[2]) });
    document.getElementById('weeks')?.scrollIntoView();
    // Only on arrival.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // Moves that help the opened week come first.
  const helps = useMemo(() => {
    if (!picked) return new Set<string>();
    const now = base.cells[picked.pool][picked.week].short;
    return new Set(
      options
        .filter((o) => compute(consultants, deals, A, view, [o.move]).cells[picked.pool][picked.week].short < now - 0.5)
        .map((o) => o.move.id),
    );
  }, [picked, options, base, view]);
  const ordered = [...options].sort((x, y) => Number(helps.has(y.move.id)) - Number(helps.has(x.move.id)));
  const canClear = useMemo(
    () => compute(consultants, deals, A, view, options.map((o) => o.move)).shortCells === 0,
    [options, view],
  );

  // Facts for the brief
  const shortPools = plan.pools.filter((p) => plan.cells[p].some((c) => c.status === 'short'));
  const shortWeeks = new Set<number>();
  plan.pools.forEach((p) =>
    plan.cells[p].forEach((c, w) => {
      if (c.status === 'short') shortWeeks.add(w);
    }),
  );
  const lastShort = Math.max(-1, ...Array.from(shortWeeks));
  const peakTotal = Math.max(...plan.total.map((c) => c.load));
  const hireWeek = hireHelpsFrom(A);

  const headline =
    plan.shortCells === 0
      ? `No pool is short in the next ${A.weeks} weeks.`
      : `${list(shortPools.map(poolLabel))} ${shortPools.length === 1 ? 'is' : 'are'} short: ${plural(
          plan.shortCells,
          'week',
        )} in total.`;

  const totalLine =
    plan.shortCells > 0 && peakTotal < 1
      ? `The team as a whole never goes above ${pct(peakTotal)}. The total hides the shortage, because work is tied to a language and a product skill. Free hours in Spanish do not ${
          shortPools.includes('DE-payroll') ? 'run a German payroll' : 'help a customer in Lyon'
        }.`
      : plan.shortCells > 0
        ? `The team as a whole peaks at ${pct(peakTotal)}.`
        : `The team as a whole peaks at ${pct(peakTotal)}.`;

  const hireLine =
    plan.shortCells === 0
      ? ''
      : lastShort < hireWeek
        ? `A hire approved on ${weekDate(0)} reaches half speed in the week of ${weekDate(hireWeek)}. The last short week is the week of ${weekDate(
            lastShort,
          )}. Hiring comes too late. ${canClear ? 'Moving work can fix it.' : 'Moving work can close part of it.'}`
        : `A hire approved on ${weekDate(0)} reaches half speed in the week of ${weekDate(hireWeek)}. That is in time for the short weeks after that date, not for the ones before.`;

  const toggle = (id: string) =>
    setApplied((cur) => (cur.includes(id) ? cur.filter((x) => x !== id) : [...cur, id]));

  const describe = (m: Move): string => {
    if (m.kind === 'shift') {
      const d = dealById.get(m.dealId)!;
      return `${d.name}: start ${plural(m.by, 'week')} later, in the week of ${weekDate(
        d.kickoff + m.by,
      )} instead of ${weekDate(d.kickoff)}.`;
    }
    const c = personById.get(m.consultantId)!;
    const span =
      m.from === m.until
        ? `in the week of ${weekDate(m.from)}`
        : `from the week of ${weekDate(m.from)} to the week of ${weekDate(m.until)}`;
    return `Lend ${c.name} (${poolLabel(`${c.lang}-${c.track}`)}) to ${poolLabel(m.to)} for ${
      m.hours
    } hours a week, ${span}.`;
  };

  const needs = (m: Move): string =>
    m.kind === 'shift'
      ? 'Needs the customer to agree. No fixed date on record.'
      : 'Needs both team leads to agree.';

  return (
    <div>
      {/* The brief */}
      <section id="plan" aria-live="polite" aria-atomic="true" className="border-t border-ink pt-8">
        <p className="mono-label mb-4">
          Can the team take the customers sales is about to sign? The next {A.weeks} weeks
          {moves.length > 0 && `, with ${plural(moves.length, 'move')} applied`}
        </p>
        <p className="max-w-4xl text-3xl font-bold leading-[1.08] [font-stretch:80%] md:text-5xl">
          {moves.length === 0 ? ANSWER[view] : headline}
        </p>
        <p className="mt-5 max-w-2xl text-lg leading-relaxed text-text-secondary">
          {moves.length === 0 && `${headline} `}
          {totalLine}
        </p>
        {hireLine && <p className="mt-3 max-w-2xl leading-relaxed text-text-secondary">{hireLine}</p>}
        {moves.length > 0 && (
          <p className="mt-3 max-w-2xl leading-relaxed text-text-secondary">
            Before the moves: {plural(base.shortCells, 'short week')}, {hrs(base.shortHours)} missing. Now:{' '}
            {plural(plan.shortCells, 'short week')}, {hrs(plan.shortHours)} missing.
            {plan.shortCells > 0 &&
              ' What is left needs a decision this page cannot make: a partner, overtime, or a later first payroll for one customer.'}
          </p>
        )}
      </section>

      {/* Which deals count */}
      <section className="mt-12">
        <p className="mono-label mb-3">How to count deals that are not signed yet</p>
        <div role="group" aria-label="How to count unsigned deals" className="flex flex-wrap border-t border-ink">
          {VIEWS.map((v) => (
            <button
              key={v.id}
              type="button"
              aria-pressed={view === v.id}
              onClick={() => {
                setView(v.id);
                setApplied([]);
                setPicked(null);
              }}
              className={`flex min-h-[48px] cursor-pointer flex-col items-start justify-center border-b border-r border-ink px-5 py-3 text-left text-sm transition-colors duration-200 first:border-l ${
                view === v.id ? 'bg-ink text-paper' : 'hover:bg-surface-hover'
              }`}
            >
              <span className="font-medium">{v.label}</span>
              <span className="text-xs opacity-70">{v.hint}</span>
            </button>
          ))}
        </div>
      </section>

      {/* The grid */}
      <section id="weeks" className="mt-10">
        <div ref={grid} className="overflow-x-auto">
          <table className="w-full border-collapse text-sm">
            <caption className="sr-only">
              Load per pool and week. Load is planned project hours divided by available project hours.
            </caption>
            <thead>
              <tr>
                <th scope="col" className="sticky left-0 z-10 min-w-[6.6rem] md:min-w-[9.5rem] border-b border-ink bg-background py-2 pr-3 text-left">
                  <span className="mono-label">Week of</span>
                </th>
                {plan.total.map((_, w) => (
                  <th key={w} scope="col" className="border-b border-ink px-1 py-2 text-center text-xs font-normal tabular-nums text-text-muted">
                    {weekDate(w)}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              <tr>
                <th scope="row" className="sticky left-0 z-10 border-b border-ink bg-background py-2 pr-3 text-left font-medium">
                  Whole team
                </th>
                {plan.total.map((cell, w) => (
                  <td key={w} className="border-b border-ink p-0">
                    <div
                      className="flex h-11 items-center justify-center border-r border-border-subtle text-[0.95rem] tabular-nums text-text-secondary"
                      style={cell.status === 'tight' ? HATCH : undefined}
                    >
                      {pct(cell.load)}
                    </div>
                  </td>
                ))}
              </tr>
              {plan.pools.map((pool) => (
                <tr key={pool}>
                  <th scope="row" className="sticky left-0 z-10 border-b border-border-subtle bg-background py-2 pr-3 text-left font-normal">
                    {poolLabel(pool)}
                  </th>
                  {plan.cells[pool].map((cell, w) => {
                    const selected = focus.pool === pool && focus.week === w;
                    return (
                      <td key={w} className="p-0">
                        <button
                          type="button"
                          aria-pressed={selected}
                          aria-label={`${poolLabel(pool)}, week of ${weekDate(w)}, ${
                            cell.status === 'none' ? 'no work and no people' : `load ${pct(cell.load)}`
                          }${cell.status === 'short' ? `, short by ${hrs(cell.short)}` : ''}`}
                          title={`${poolLabel(pool)}, week of ${weekDate(w)}: ${hrs(cell.demand)} of work, ${hrs(
                            cell.capacity,
                          )} of people`}
                          onClick={() => setPicked({ pool, week: w })}
                          className={cellClass(cell, selected)}
                          style={cell.status === 'tight' ? HATCH : undefined}
                        >
                          {cell.status === 'none' ? '·' : pct(cell.load)}
                        </button>
                      </td>
                    );
                  })}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <ul className="mt-4 flex flex-wrap gap-x-6 gap-y-2 text-xs text-text-muted">
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="inline-block h-3.5 w-6 bg-accent" />
            Short: {A.noise} hours or more are missing
          </li>
          <li className="flex items-center gap-2">
            <span aria-hidden="true" className="inline-block h-3.5 w-6 border border-border-subtle" style={HATCH} />
            Tight: {Math.round(A.tight * 100)}% or more, or a gap too small to trust
          </li>
          <li>Load is planned project hours divided by available project hours. Pick any cell to see what is in it.</li>
        </ul>
      </section>

      {/* What is inside the picked week */}
      <section
        aria-live="polite"
        className="mt-10 grid grid-cols-1 gap-x-10 gap-y-8 border-y border-ink py-8 lg:grid-cols-12"
      >
        <div className="lg:col-span-12">
          <p className="mono-label mb-2">Inside one week</p>
          <h3 className="text-2xl leading-tight md:text-4xl">
            {poolLabel(focus.pool)}, week of {weekDate(focus.week)}
          </h3>
          <p className="mt-2 text-text-secondary">
            {hrs(focusCell.demand)} of work for {hrs(focusCell.capacity)} of people.{' '}
            {focusCell.status === 'short' && (
              <span className="font-medium text-accent">Short by {hrs(focusCell.short)}.</span>
            )}
            {focusCell.status === 'tight' && <span className="font-medium">Tight.</span>}
          </p>
          {hinge && (
            <p className="mt-3 max-w-2xl border-l-2 border-accent pl-4 leading-relaxed">
              Take out {dealById.get(hinge.id)!.name} and this week is back under the line. It is{' '}
              {STAGE[dealById.get(hinge.id)!.stage]}, so it is worth a question to sales.
              {hinge.count > 1 && ` The same is true for ${hinge.count - 1} other open ${hinge.count === 2 ? 'deal' : 'deals'} here.`}
            </p>
          )}
        </div>
        <div className="lg:col-span-7">
          <p className="mono-label mb-2">The work</p>
          {focusCell.deals.length === 0 ? (
            <p className="text-text-muted">No onboarding work in this week.</p>
          ) : (
            <ul>
              {focusCell.deals.slice(0, SHOWN).map((d) => {
                const deal = dealById.get(d.id)!;
                return (
                  <li key={d.id} className="flex items-baseline justify-between gap-4 border-b border-border-subtle py-2.5">
                    <span>
                      {deal.name}
                      <span className="ml-2 text-xs text-text-muted">
                        {STAGE[deal.stage]}
                        {deal.fromNote && `, ${list(deal.fromNote)} only in the handover note`}
                      </span>
                    </span>
                    <span className="shrink-0 text-sm tabular-nums text-text-secondary">{hrs(d.hours)}</span>
                  </li>
                );
              })}
              {focusCell.deals.length > SHOWN && (
                <li className="flex items-baseline justify-between gap-4 py-2.5 text-text-muted">
                  <span>and {focusCell.deals.length - SHOWN} smaller ones</span>
                  <span className="shrink-0 text-sm tabular-nums">
                    {hrs(focusCell.deals.slice(SHOWN).reduce((sum, d) => sum + d.hours, 0))}
                  </span>
                </li>
              )}
            </ul>
          )}
        </div>
        <div className="lg:col-span-5">
          <p className="mono-label mb-2">The people</p>
          {focusCell.staff.length === 0 ? (
            <p className="text-text-muted">Nobody in this pool.</p>
          ) : (
            <ul>
              {focusCell.staff.map((s, i) => (
                <li key={s.id + i} className="flex items-baseline justify-between gap-4 border-b border-border-subtle py-2.5">
                  <span>
                    {personById.get(s.id)!.name}
                    {s.note && <span className="ml-2 text-xs text-text-muted">{s.note}</span>}
                  </span>
                  <span className="shrink-0 text-sm tabular-nums text-text-secondary">{hrs(s.hours)}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
      </section>

      {/* Moves */}
      <section className="mt-10 grid grid-cols-1 gap-x-10 gap-y-6 lg:grid-cols-12 lg:grid-rows-[auto_1fr]">
        <div className="lg:col-span-4">
          <h3 className="text-2xl leading-tight md:text-4xl">What the planner can do</h3>
          <p className="mt-3 text-sm leading-relaxed text-text-secondary">
            The same code that counts the hours tests each move before it is shown. A move is listed only
            if it removes short hours and opens no new short week. Moves are tested one at a time, so watch
            the weeks when you combine them. Nothing is sent to a customer from here.
          </p>
        </div>
        {base.shortCells > 0 && (
          <div className="sticky top-0 z-20 -mx-6 bg-paper px-6 py-3 lg:col-span-4 lg:col-start-1 lg:row-start-2 lg:mx-0 lg:self-start lg:px-0 lg:py-5">
            <p aria-live="polite" className="mb-2 text-2xl font-bold leading-tight [font-stretch:80%]">
              {plan.shortCells === 0
                ? 'No short week left.'
                : `${plural(plan.shortCells, 'short week')} left, ${hrs(plan.shortHours)} missing.`}
            </p>
            <WeekGrid plan={plan} />
          </div>
        )}
        <div className="lg:col-span-8 lg:col-start-5 lg:row-span-2 lg:row-start-1">
          {options.length === 0 ? (
            <p className="border-t border-ink py-4 text-text-secondary">
              {base.shortCells === 0
                ? 'Nothing to move. No pool is short on this way of counting.'
                : 'No single move helps without opening a new short week.'}
            </p>
          ) : (
            <ul className="border-t border-ink">
              {ordered.map((o) => {
                const on = applied.includes(o.move.id);
                return (
                  <li key={o.move.id} className="flex items-start gap-4 border-b border-border-subtle py-4">
                    <button
                      type="button"
                      aria-pressed={on}
                      onClick={() => toggle(o.move.id)}
                      className={`mt-0.5 min-h-[44px] w-24 shrink-0 cursor-pointer border border-ink px-3 py-2 text-sm font-medium transition-colors duration-200 ${
                        on ? 'bg-ink text-paper' : 'hover:bg-surface-hover'
                      }`}
                    >
                      {on ? 'Applied' : 'Apply'}
                    </button>
                    <div>
                      <p className="leading-relaxed">{describe(o.move)}</p>
                      <p className="mt-1 text-sm text-text-muted">
                        {helps.has(o.move.id) && <span className="font-semibold text-text-primary">Helps the week you opened. </span>}
                        Takes {hrs(o.saves)} out of the short weeks on its own. {needs(o.move)}
                      </p>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </section>
    </div>
  );
}
