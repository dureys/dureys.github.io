import type { SceneId } from '@/lib/dots';

export interface WorkItem {
  id: SceneId;
  /** The problem, the way a team would say it. */
  problem: string;
  title: string;
  where: string;
  body: string;
  call: string;
  value: string;
  about?: boolean;
  valueLabel: string;
  href: string;
  before: string;
  after: string;
  key: string;
  image?: { src: string; alt: string; caption: string; width: number; height: number };
}

export const work: WorkItem[] = [
  {
    id: 'lead-research',
    problem: 'New leads pile up and nobody has time to research them.',
    title: 'AI research for 50 sales reps',
    where: 'Andercore, 2024 to 2025',
    body: 'I sat with the reps and saw the same account research again and again, before anyone could decide who to call. So I put LLM research into Salesforce with Make, adapted it to each market, and added a feedback button next to every result so reps could say when it was wrong.',
    call: 'Keep the research inside the CRM the reps already had open, instead of giving them one more tool.',
    value: '40%',
    about: true,
    valueLabel: 'higher conversion from new lead to account',
    href: '/systems/#lead-qualification',
    before: 'Each rep got 50 new leads a week. At 30 minutes of research each, that is 25 hours.',
    after: 'Every lead arrives with the research done.',
    key: 'One dot is one lead in one rep’s week.',
  },
  {
    id: 'support-routing',
    problem: 'One person reads and sorts the whole support inbox.',
    title: 'Support requests that find their own desk',
    where: 'Andercore, 2024 to 2025',
    body: 'More than 300 emails a week, each one read, labelled and sent on by hand. I connected the mailbox to OpenAI through Make. The sorting then ran by itself with about 90% accuracy, and that person only checked the exceptions.',
    call: 'Start with a few pilot categories and widen the scope only once the routing held up.',
    value: '60%',
    about: true,
    valueLabel: 'less time spent on triage',
    href: '/systems/#case-management',
    before: 'More than 300 emails a week in one queue, for one person.',
    after: 'About 90 in 100 reach the right department. A person handles the rest.',
    key: 'One dot is three emails. White dots go to a person.',
  },
  {
    id: 'platform-rebuild',
    problem: 'Every department works in its own way.',
    title: 'One platform for five departments',
    where: 'ubitricity, a Shell subsidiary, 2023 to 2024',
    body: 'I owned the roadmap and the requirements for the Salesforce rebuild that brought five departments together, with a data migration and a phased rollout. We were three people: me, one admin and one developer. I took build work whenever delivery needed it.',
    call: 'Roll out in phases and train field and office users as each part went live.',
    value: '9',
    valueLabel: 'months for 75 users, on time and within budget',
    href: '/systems/#salesforce-rebuild',
    before: '75 people in five departments, five ways of working.',
    after: 'The same 75 people on one platform.',
    key: 'One dot is one person. The split between departments is simplified.',
  },
  {
    id: 'magazine',
    problem: 'Lots of data, and no story in it.',
    title: 'A weekly magazine built from league data',
    where: 'My own product, 2026',
    body: 'A fantasy football league makes a lot of numbers and no story. My pipeline pulls the official data, checks every score in code, freezes its forecasts before kickoff and only then lets AI write. All 12 managers in my league read it, and the site, sign up and checkout for the public edition are built.',
    call: 'Check the numbers before a single sentence is written. A good story cannot fix a wrong score.',
    value: '30+',
    valueLabel: 'issues so far, two every match week',
    href: '/systems/#fantasy-magazine',
    before: 'A season of scores, transfers and line ups.',
    after: 'More than 30 designed issues.',
    key: 'One page is one issue.',
    image: {
      src: '/images/magazine-chart.jpg',
      alt: 'Magazine page in Turkish with a chart that places the Premier League clubs by the chances they create and allow',
      caption: 'From the week 16 issue, in Turkish: who creates chances and who allows them.',
      width: 1200,
      height: 935,
    },
  },
];
