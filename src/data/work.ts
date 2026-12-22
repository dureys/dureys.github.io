export interface WorkItem {
  id: string;
  title: string;
  where: string;
  body: string;
  flow: string[];
  call: string;
  value: string;
  valueLabel: string;
  href: string;
  image?: { src: string; alt: string; caption: string; width: number; height: number };
}

export const work: WorkItem[] = [
  {
    id: 'lead-research',
    title: 'AI research for 50 sales reps',
    where: 'Andercore · 2024 to 2025',
    body: 'The sales team handled about 2,500 new leads a week, 50 per rep. Researching one lead took about 30 minutes, so most leads were never researched and thousands were lost. I sat with the reps and saw it: the same account research, again and again, before they could decide who to call. I connected LLM account enrichment to Salesforce with Make, localised it for each market, and put a feedback button next to the result so reps could tell me when it was wrong.',
    flow: ['New lead', 'LLM enrichment through Make', 'Salesforce record', 'Rep feedback'],
    call: 'Keep the research inside the CRM the reps already had open, instead of giving them one more tool.',
    value: '40%',
    valueLabel: 'higher conversion from new lead to account',
    href: '/systems/#lead-qualification',
  },
  {
    id: 'support-routing',
    title: 'Support requests that find their own desk',
    where: 'Andercore · 2024 to 2025',
    body: 'More than 300 support requests a week came in by email. One person read each one, set category and subcategory and sent it to the responsible department. I connected the mailbox to OpenAI through Make, so the sorting runs by itself with about 90% accuracy, and that person only checks the exceptions.',
    flow: ['Support email', 'OpenAI classification', 'Category and subcategory', 'Right department'],
    call: 'Start with a few pilot categories and widen the scope only once the routing held up.',
    value: '60%',
    valueLabel: 'less time spent on triage',
    href: '/systems/#case-management',
  },
  {
    id: 'platform-rebuild',
    title: 'One platform for five departments',
    where: 'ubitricity, a Shell subsidiary · 2023 to 2024',
    body: 'Five departments, each with its own way of working. I owned the roadmap and the requirements for the Salesforce rebuild that brought them together: Sales Cloud, Service Cloud and Sitetracker, a data migration and a phased rollout. The whole team was three people, me, one admin and one developer, so I took build work whenever delivery needed it.',
    flow: ['Five ways of working', 'One roadmap', 'Data migration', 'Phased rollout', 'Trained users'],
    call: 'Roll out in phases and train field and office users as each part went live.',
    value: '75',
    valueLabel: 'users on one platform in nine months, on time and within budget',
    href: '/systems/#salesforce-rebuild',
  },
  {
    id: 'magazine',
    title: 'A weekly magazine built from league data',
    where: 'Own product · 2026',
    body: 'A fantasy football league produces a lot of numbers and no story. My pipeline pulls the official data, checks every score in code, freezes its forecasts before kickoff and only then lets AI write. Out comes a designed magazine, one preview and one review per match week. It is launched in my own league, where every manager reads it each week. The site, sign up and checkout for the public edition are built.',
    flow: ['Official league data', 'Scores checked in code', 'Forecast frozen', 'AI writes', 'Designed issue'],
    call: 'Numbers are checked before a single sentence is written. A good story cannot fix a wrong score.',
    value: '30+',
    valueLabel: 'issues published so far, two every match week',
    href: '/systems/#fantasy-magazine',
    image: {
      src: '/images/magazine-page.jpg',
      alt: 'Magazine page in Turkish with a chart that places all twenty Premier League clubs by the chances they create and allow',
      caption: 'A page from the week 16 issue, in Turkish: who creates chances and who allows them.',
      width: 1200,
      height: 1390,
    },
  },
];
