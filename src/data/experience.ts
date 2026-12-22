export interface Role {
  period: string;
  company: string;
  note?: string;
  role: string;
  line: string;
}

export const roles: Role[] = [
  {
    period: 'Dec 2025 to now',
    company: 'Dureys AI Studio',
    note: 'My own AI studio, Berlin',
    role: 'Founder, AI systems builder and integrator',
    line: 'Left Andercore to build with AI full time, alongside required support for the family textile business, Dodanlı and Prizma Tekstil. I run a team of AI agents every day, publish a weekly magazine with more than 30 issues out, and build the AI assisted sales desk for the family business.',
  },
  {
    period: 'Aug 2024 to Aug 2025',
    company: 'Andercore',
    note: 'B2B marketplace, five markets',
    role: 'AI Automation Architect and Salesforce Product Owner',
    line: 'Owned the sales and service platform and led a team of five: one admin, two in house developers and two external developers. Worked with every department: sales, customer support, logistics, supply chain and finance. Put AI into lead research and support routing.',
  },
  {
    period: 'Apr 2023 to Aug 2024',
    company: 'ubitricity',
    note: 'Shell subsidiary',
    role: 'Product Manager, Digitalization and Automation',
    line: 'Rebuilt Salesforce for 75 users in five departments in nine months, on time and within budget, with one admin and one developer. Product manager, product owner and part of the build.',
  },
  {
    period: 'Jul 2021 to Apr 2023',
    company: 'Accenture',
    role: 'Digital Business Integration Analyst',
    line: 'Client facing consulting for two global companies. Ran the requirement calls with more than 10 markets for a leading car manufacturer and delivered more than 20 Adobe Experience Manager forms, from requirements to go live and hypercare.',
  },
  {
    period: 'Jun 2019 to Jul 2021',
    company: 'Lemon One',
    role: 'Process Manager and Salesforce Product Manager',
    line: 'Owned the Salesforce backlog, the roadmap and the product metrics. Connected external tools to Salesforce and automated manual processes in every department.',
  },
];

export const education = [
  { period: '2017 to 2019', school: 'ESMT Berlin', degree: 'MSc Management, Business Analytics' },
  { period: '2011 to 2016', school: 'Koç University', degree: 'Bachelor of Business Administration' },
];
