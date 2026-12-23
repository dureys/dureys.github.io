/**
 * Onboarding capacity planner: the counting.
 * Pure functions, no model calls. Demand and capacity are worked out per pool
 * (language and track) and per week, then compared.
 */

export type Lang = 'DE' | 'EN' | 'ES' | 'FR' | 'NL';
export type Track = 'core' | 'payroll';
export type Stage = 'signed' | 'contract' | 'negotiation';
export type View = 'signed' | 'weighted' | 'all';
export type Size = 'S' | 'M' | 'L';
export type Status = 'short' | 'tight' | 'ok' | 'none';

export interface Consultant {
  id: string;
  name: string;
  lang: Lang;
  track: Track;
  /** Other languages this person can deliver in. */
  also: Lang[];
  /** Contract hours per week. */
  hours: number;
  /** Week they joined, when still ramping. Negative means before the plan starts. */
  joined?: number;
  /** Weeks they are away. */
  off: number[];
}

export interface Deal {
  id: string;
  name: string;
  lang: Lang;
  size: Size;
  payroll: boolean;
  /** Week the onboarding starts. Negative means it is already running. */
  kickoff: number;
  stage: Stage;
  /** True when the customer has no fixed first payroll or fixed start. */
  flexible: boolean;
  /** Fields that were read from the sales handover note, not from a CRM field. */
  fromNote?: string[];
}

export interface Assumptions {
  weeks: number;
  /** Share of contract hours that goes into customer projects. */
  utilisation: number;
  prob: Record<Stage, number>;
  /** Hours per week from kickoff, core track. */
  core: Record<Size, number[]>;
  /** Extra hours per week from kickoff, payroll track. */
  payroll: Record<Size, number[]>;
  /** Share of full output in each week after joining. */
  ramp: number[];
  /** Weeks from approving a hire to the first day. */
  hireLeadWeeks: number;
  /** Load from which a week counts as tight. */
  tight: number;
  /** Missing hours below this are inside the error of the estimates and count as tight, not short. */
  noise: number;
}

export type Move =
  | { kind: 'shift'; id: string; dealId: string; by: number }
  | {
      kind: 'lend';
      id: string;
      consultantId: string;
      to: string;
      from: number;
      until: number;
      hours: number;
    };

export interface Cell {
  demand: number;
  capacity: number;
  load: number;
  short: number;
  status: Status;
  deals: { id: string; hours: number; stage: Stage }[];
  staff: { id: string; hours: number; note: string }[];
}

export interface Plan {
  pools: string[];
  cells: Record<string, Cell[]>;
  total: Cell[];
  shortHours: number;
  shortCells: number;
}

export interface Suggestion {
  move: Move;
  /** Short hours this move removes when applied alone. */
  saves: number;
}

export const poolOf = (lang: Lang, track: Track) => `${lang}-${track}`;

const emptyCell = (): Cell => ({
  demand: 0,
  capacity: 0,
  load: 0,
  short: 0,
  status: 'none',
  deals: [],
  staff: [],
});

function weight(stage: Stage, view: View, a: Assumptions): number {
  if (stage === 'signed') return 1;
  if (view === 'signed') return 0;
  if (view === 'all') return 1;
  return a.prob[stage];
}

function rampShare(c: Consultant, week: number, a: Assumptions): number {
  if (c.joined === undefined) return 1;
  const i = week - c.joined;
  if (i < 0) return 0;
  return i < a.ramp.length ? a.ramp[i] : 1;
}

/** Project hours one person brings in one week, before any lending. */
export function ownHours(c: Consultant, week: number, a: Assumptions): number {
  if (c.off.includes(week)) return 0;
  return c.hours * a.utilisation * rampShare(c, week, a);
}

function finish(cell: Cell, a: Assumptions) {
  cell.short = Math.max(0, cell.demand - cell.capacity);
  if (cell.demand === 0 && cell.capacity === 0) {
    cell.status = 'none';
    cell.load = 0;
    return;
  }
  cell.load = cell.capacity > 0 ? cell.demand / cell.capacity : Infinity;
  cell.status = cell.short >= a.noise ? 'short' : cell.load >= a.tight ? 'tight' : 'ok';
  cell.deals.sort((x, y) => y.hours - x.hours);
}

export function compute(
  consultants: Consultant[],
  deals: Deal[],
  a: Assumptions,
  view: View,
  moves: Move[] = [],
): Plan {
  const pools: string[] = [];
  const seen = new Set<string>();
  const addPool = (p: string) => {
    if (!seen.has(p)) {
      seen.add(p);
      pools.push(p);
    }
  };
  consultants.forEach((c) => addPool(poolOf(c.lang, c.track)));
  deals.forEach((d) => {
    addPool(poolOf(d.lang, 'core'));
    if (d.payroll) addPool(poolOf(d.lang, 'payroll'));
  });

  const cells: Record<string, Cell[]> = {};
  pools.forEach((p) => {
    cells[p] = Array.from({ length: a.weeks }, emptyCell);
  });

  // Demand
  const shiftBy = new Map<string, number>();
  moves.forEach((m) => {
    if (m.kind === 'shift') shiftBy.set(m.dealId, (shiftBy.get(m.dealId) ?? 0) + m.by);
  });
  deals.forEach((d) => {
    const w = weight(d.stage, view, a);
    if (w === 0) return;
    const start = d.kickoff + (shiftBy.get(d.id) ?? 0);
    const put = (pool: string, profile: number[]) => {
      profile.forEach((h, i) => {
        const week = start + i;
        if (week < 0 || week >= a.weeks || h === 0) return;
        const cell = cells[pool][week];
        cell.demand += h * w;
        cell.deals.push({ id: d.id, hours: h * w, stage: d.stage });
      });
    };
    put(poolOf(d.lang, 'core'), a.core[d.size]);
    if (d.payroll) put(poolOf(d.lang, 'payroll'), a.payroll[d.size]);
  });

  // Capacity
  consultants.forEach((c) => {
    const home = poolOf(c.lang, c.track);
    for (let week = 0; week < a.weeks; week++) {
      const own = ownHours(c, week, a);
      let left = own;
      moves.forEach((m) => {
        if (m.kind !== 'lend' || m.consultantId !== c.id) return;
        if (week < m.from || week > m.until) return;
        const given = Math.min(m.hours, left);
        if (given <= 0) return;
        left -= given;
        const target = cells[m.to][week];
        target.capacity += given;
        target.staff.push({ id: c.id, hours: given, note: 'borrowed' });
      });
      const cell = cells[home][week];
      cell.capacity += left;
      const note = c.off.includes(week)
        ? 'away'
        : left < own
          ? 'partly lent out'
          : rampShare(c, week, a) < 1
            ? 'still ramping'
            : '';
      cell.staff.push({ id: c.id, hours: left, note });
    }
  });

  const total = Array.from({ length: a.weeks }, emptyCell);
  let shortHours = 0;
  let shortCells = 0;
  pools.forEach((p) => {
    cells[p].forEach((cell, week) => {
      finish(cell, a);
      total[week].demand += cell.demand;
      total[week].capacity += cell.capacity;
      if (cell.status === 'short') {
        shortHours += cell.short;
        shortCells++;
      }
    });
  });
  total.forEach((cell) => finish(cell, a));

  return { pools, cells, total, shortHours, shortCells };
}

/** True when some week is short in `after` that was not short in `before`. */
export function opensNewShortWeek(before: Plan, after: Plan): boolean {
  return after.pools.some((p) =>
    after.cells[p].some((cell, week) => cell.status === 'short' && before.cells[p][week].status !== 'short'),
  );
}

/** Runs of short weeks in one pool. A single calm week in between does not split a run. */
function shortRuns(cells: Cell[]): [number, number][] {
  const runs: [number, number][] = [];
  cells.forEach((cell, week) => {
    if (cell.status !== 'short') return;
    const last = runs[runs.length - 1];
    if (last && week - last[1] <= 2) last[1] = week;
    else runs.push([week, week]);
  });
  return runs;
}

function canServe(c: Consultant, pool: string): boolean {
  const [lang, track] = pool.split('-') as [Lang, Track];
  if (poolOf(c.lang, c.track) === pool) return false;
  // Same track in another language they speak
  if (c.track === track && c.also.includes(lang)) return true;
  // A payroll specialist can take core work in a language they speak. Not the other way round.
  if (c.track === 'payroll' && track === 'core' && (c.lang === lang || c.also.includes(lang))) return true;
  return false;
}

/**
 * Moves worth showing to the planner. Each one is tested alone against the plan
 * and kept only if it removes short hours without opening a new short week.
 */
export function suggest(
  consultants: Consultant[],
  deals: Deal[],
  a: Assumptions,
  view: View,
  max = 6,
): Suggestion[] {
  const base = compute(consultants, deals, a, view);
  if (base.shortHours === 0) return [];
  const out: Suggestion[] = [];

  const inShortCell = new Set<string>();
  base.pools.forEach((p) =>
    base.cells[p].forEach((cell) => {
      if (cell.status === 'short') cell.deals.forEach((d) => inShortCell.add(d.id));
    }),
  );

  // Move a start date. Only for customers without a fixed date, and with two weeks of notice.
  deals.forEach((d) => {
    if (!d.flexible || d.kickoff < 2 || !inShortCell.has(d.id)) return;
    let best: Suggestion | null = null;
    for (let by = 1; by <= 4; by++) {
      const move: Move = { kind: 'shift', id: `shift-${d.id}`, dealId: d.id, by };
      const plan = compute(consultants, deals, a, view, [move]);
      const saves = base.shortHours - plan.shortHours;
      if (opensNewShortWeek(base, plan)) continue;
      if (!best || saves > best.saves + 0.5) best = { move, saves };
    }
    if (best && best.saves >= 4) out.push(best);
  });

  // Lend a person across pools for the length of a short run.
  base.pools.forEach((pool) => {
    shortRuns(base.cells[pool]).forEach(([from, until]) => {
      const start = Math.max(1, from);
      if (start > until) return;
      const worst = Math.max(...base.cells[pool].slice(start, until + 1).map((c) => c.short));
      consultants.forEach((c) => {
        if (!canServe(c, pool)) return;
        const home = poolOf(c.lang, c.track);
        let spare = Infinity;
        for (let week = start; week <= until; week++) {
          const cell = base.cells[home][week];
          spare = Math.min(spare, cell.capacity - cell.demand, ownHours(c, week, a));
        }
        const hours = Math.floor(Math.min(spare, worst));
        if (hours < 4) return;
        const move: Move = {
          kind: 'lend',
          id: `lend-${c.id}-${pool}-${start}`,
          consultantId: c.id,
          to: pool,
          from: start,
          until,
          hours,
        };
        const plan = compute(consultants, deals, a, view, [move]);
        const saves = base.shortHours - plan.shortHours;
        if (opensNewShortWeek(base, plan) || saves < 4) return;
        out.push({ move, saves });
      });
    });
  });

  out.sort((x, y) => y.saves - x.saves);
  return out.slice(0, max);
}

/**
 * Would taking out one unsigned deal bring a short week back under the line?
 * Returns the largest such deal and how many there are, or null when no single deal does it.
 */
export function hangsOn(
  consultants: Consultant[],
  deals: Deal[],
  a: Assumptions,
  view: View,
  moves: Move[],
  pool: string,
  week: number,
): { id: string; count: number } | null {
  if (view === 'signed') return null;
  const now = compute(consultants, deals, a, view, moves).cells[pool][week];
  if (now.status !== 'short') return null;
  const unsigned = now.deals.filter((d) => d.stage !== 'signed');
  const hits = unsigned.filter((d) => {
    const without = compute(
      consultants,
      deals.filter((x) => x.id !== d.id),
      a,
      view,
      moves,
    ).cells[pool][week];
    return without.status !== 'short';
  });
  return hits.length > 0 ? { id: hits[0].id, count: hits.length } : null;
}

/** First week in which a hire approved today delivers at least half of full output. */
export function hireHelpsFrom(a: Assumptions): number {
  const half = a.ramp.findIndex((r) => r >= 0.5);
  return a.hireLeadWeeks + (half === -1 ? a.ramp.length : half);
}
