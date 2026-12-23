/**
 * Sample data for the capacity planner. Everything here is invented.
 * The shape follows how SME software onboarding is usually run: one specialist
 * per customer for the core setup, and payroll as a separate, longer project
 * with its own specialists. The numbers are assumptions, listed on the page.
 */
import type { Assumptions, Consultant, Deal, Lang, Size, Stage } from './engine';

/** Monday of the first planned week. */
export const planStart = '2027-01-04T00:00:00Z';

export const assumptions: Assumptions = {
  weeks: 16,
  utilisation: 0.7,
  prob: { signed: 1, contract: 0.8, negotiation: 0.4 },
  core: {
    S: [3, 3, 2, 2, 1],
    M: [4, 4, 4, 3, 3, 2, 1],
    L: [6, 6, 6, 5, 5, 4, 3, 2],
  },
  payroll: {
    S: [1, 1, 2, 2, 3, 3, 3, 2, 2],
    M: [2, 2, 2, 3, 4, 4, 4, 4, 3, 3, 2],
    L: [3, 3, 3, 4, 5, 6, 6, 6, 5, 5, 3],
  },
  ramp: [0, 0, 0, 0, 0.5, 0.5, 0.5, 0.5],
  hireLeadWeeks: 12,
  tight: 0.9,
  noise: 4,
};

export const consultants: Consultant[] = [
  { id: 'c01', name: 'Anna K.', lang: 'DE', track: 'core', also: [], hours: 40, off: [] },
  { id: 'c02', name: 'Jonas B.', lang: 'DE', track: 'core', also: [], hours: 40, off: [9] },
  { id: 'c03', name: 'Miriam S.', lang: 'DE', track: 'core', also: [], hours: 32, off: [] },
  { id: 'c04', name: 'Felix W.', lang: 'DE', track: 'core', also: ['EN'], hours: 40, off: [13, 14] },
  { id: 'c05', name: 'Lena H.', lang: 'DE', track: 'core', also: [], hours: 40, joined: -3, off: [] },
  { id: 'c06', name: 'Katrin L.', lang: 'DE', track: 'payroll', also: [], hours: 40, off: [] },
  { id: 'c07', name: 'Tobias R.', lang: 'DE', track: 'payroll', also: [], hours: 40, off: [1] },
  { id: 'c08', name: 'Priya N.', lang: 'EN', track: 'core', also: [], hours: 40, off: [10] },
  { id: 'c09', name: 'Liam O.', lang: 'EN', track: 'core', also: ['FR'], hours: 40, off: [] },
  { id: 'c10', name: 'Lucía G.', lang: 'ES', track: 'core', also: ['EN'], hours: 40, off: [] },
  { id: 'c11', name: 'Diego F.', lang: 'ES', track: 'core', also: [], hours: 40, off: [] },
  { id: 'c12', name: 'Marta V.', lang: 'ES', track: 'payroll', also: [], hours: 40, off: [] },
  { id: 'c13', name: 'Camille D.', lang: 'FR', track: 'core', also: ['EN'], hours: 40, off: [5, 6] },
  { id: 'c14', name: 'Sanne J.', lang: 'NL', track: 'core', also: ['EN', 'DE'], hours: 40, off: [] },
];

/** Small seeded generator, so the sample is the same on every load. */
function rng(seed: number) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

const MARKETS: {
  lang: Lang;
  perWeek: number;
  payrollShare: number;
  cities: string[];
}[] = [
  { lang: 'DE', perWeek: 5.0, payrollShare: 0.27, cities: ['Hamburg', 'Munich', 'Cologne', 'Leipzig', 'Stuttgart', 'Vienna', 'Zurich', 'Bremen'] },
  { lang: 'EN', perWeek: 2.2, payrollShare: 0, cities: ['Dublin', 'Manchester', 'Leeds', 'Bristol', 'Cork'] },
  { lang: 'ES', perWeek: 1.9, payrollShare: 0.17, cities: ['Madrid', 'Valencia', 'Bilbao', 'Seville', 'Málaga'] },
  { lang: 'FR', perWeek: 1.0, payrollShare: 0, cities: ['Lyon', 'Nantes', 'Lille', 'Toulouse'] },
  { lang: 'NL', perWeek: 1.0, payrollShare: 0, cities: ['Utrecht', 'Rotterdam', 'Eindhoven', 'Groningen'] },
];

const TRADES = [
  'Logistics company',
  'Software studio',
  'Care provider',
  'Engineering office',
  'Retail chain',
  'Bakery group',
  'Law firm',
  'Solar installer',
  'Dental group',
  'Machine builder',
  'Hotel group',
  'Marketing agency',
  'Food wholesaler',
  'Architecture office',
  'Security service',
  'Language school',
];

function build(): Deal[] {
  const r = rng(20270104);
  const pick = <T,>(xs: T[]): T => xs[Math.floor(r() * xs.length)];
  const out: Deal[] = [];
  let n = 0;

  for (let week = -10; week < assumptions.weeks; week++) {
    for (const m of MARKETS) {
      const count = Math.floor(m.perWeek) + (r() < m.perWeek % 1 ? 1 : 0);
      for (let i = 0; i < count; i++) {
        const roll = r();
        const size: Size = roll < 0.5 ? 'S' : roll < 0.85 ? 'M' : 'L';
        const staff =
          size === 'S'
            ? 15 + Math.floor(r() * 35)
            : size === 'M'
              ? 50 + Math.floor(r() * 200)
              : 250 + Math.floor(r() * 900);
        // Customers who want their first payroll on 1 April start in January.
        const payrollBoost = week >= 1 && week <= 3 ? 2.1 : 1;
        const payroll = r() < m.payrollShare * payrollBoost;
        const far = r();
        const stage: Stage =
          week <= 2 ? 'signed' : week <= 7 ? (far < 0.6 ? 'signed' : 'contract') : far < 0.25 ? 'signed' : far < 0.6 ? 'contract' : 'negotiation';
        const flexible = payroll ? r() < 0.3 : r() < 0.45;
        const noteRead = stage !== 'signed' && r() < 0.3;
        n++;
        out.push({
          id: `d${String(n).padStart(3, '0')}`,
          name: `${pick(TRADES)}, ${staff} staff, ${pick(m.cities)}`,
          lang: m.lang,
          size,
          payroll,
          kickoff: week,
          stage,
          flexible,
          ...(noteRead ? { fromNote: payroll ? ['language', 'payroll scope'] : ['language', 'start date'] } : {}),
        });
      }
    }
  }

  // Four hand written deals that carry the story of the plan.
  out.push(
    {
      id: 'x001',
      name: 'Retail group, 940 staff, Cologne',
      lang: 'DE',
      size: 'L',
      payroll: true,
      kickoff: 4,
      stage: 'negotiation',
      flexible: false,
      fromNote: ['payroll scope', 'first payroll date'],
    },
    {
      id: 'x002',
      name: 'Clinic group, 610 staff, Lyon',
      lang: 'FR',
      size: 'L',
      payroll: false,
      kickoff: 3,
      stage: 'signed',
      flexible: true,
    },
    {
      id: 'x003',
      name: 'Facility services, 320 staff, Leipzig',
      lang: 'DE',
      size: 'L',
      payroll: true,
      kickoff: 2,
      stage: 'signed',
      flexible: true,
    },
    {
      id: 'x004',
      name: 'Insurance broker, 180 staff, Munich',
      lang: 'DE',
      size: 'M',
      payroll: true,
      kickoff: 3,
      stage: 'contract',
      flexible: true,
      fromNote: ['payroll scope'],
    },
  );
  return out;
}

export const deals: Deal[] = build();

/**
 * One invented handover note, and what qwen3.5 9B read from it on my laptop on 23 December 2026.
 * First of three runs, word for word.
 */
export const noteExample = {
  note:
    'Good call with their HR lead. Head office is in Cologne, 940 people, about 60 of them in a small Dutch branch that is not part of this for now. They want payroll with us and their current provider contract ends on 31 March, so the April run has to be ours. Works council wants to see the absence setup before go live.',
  read: [
    { field: 'Language of the customer', value: 'Not in the note', sure: false },
    { field: 'Company size', value: '940 people total, 60 in Dutch branch', sure: true },
    { field: 'Payroll wanted', value: 'Yes, they want payroll with us', sure: true },
    { field: 'First payroll', value: 'April run (current contract ends March 31)', sure: true },
    { field: 'Can the start move', value: 'Not in the note', sure: false },
    { field: 'Open points', value: 'Works council wants to see absence setup before go live', sure: true },
  ],
};
