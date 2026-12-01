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
    company: 'Independent',
    note: 'Own products and family business systems',
    role: 'AI product builder',
    line: 'Left Andercore to build AI products full time, alongside required support for the family textile business, Dodanlı and Prizma Tekstil. A weekly magazine with 24 issues out, a task service I run every day, and an AI assisted sales desk for the family business in build.',
  },
  {
    period: 'Aug 2024 to Aug 2025',
    company: 'Andercore',
    note: 'B2B marketplace, five markets',
    role: 'AI Automation Architect and Salesforce Product Owner',
    line: 'Owned the sales and service platform, led the Salesforce admins and developers, and worked with every department: sales, customer support, logistics, supply chain and finance. Put AI into lead research and support routing.',
  },
  {
    period: 'Apr 2023 to Aug 2024',
    company: 'ubitricity',
    note: 'Shell subsidiary',
    role: 'Salesforce Product Manager',
    line: 'Rebuilt Salesforce for 75 users in five departments in nine months, on time and within budget, with one admin and one developer. Product manager, product owner and part of the build.',
  },
  {
    period: 'Jul 2021 to Apr 2023',
    company: 'Accenture',
    role: 'Digital Business Integration Analyst',
    line: 'Delivered more than 20 Adobe Experience Manager forms across more than 10 markets for global clients, from requirements to go live and hypercare.',
  },
  {
    period: 'Jul 2019 to Jun 2021',
    company: 'Lemon One',
    role: 'Process Manager and Salesforce Product Manager',
    line: 'Owned the Salesforce backlog and the operational workflows behind sales.',
  },
];

export const education = [
  { period: '2017 to 2019', school: 'ESMT Berlin', degree: 'MSc Management, Business Analytics' },
  { period: '2011 to 2016', school: 'Koç University', degree: 'Bachelor of Business Administration' },
];
