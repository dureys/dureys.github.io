import { PersonalInfo } from '@/types';

export const personalInfo: PersonalInfo = {
  name: 'Oguzhan Durace',
  title: 'AI builder and product manager',
  tagline: 'For seven years I built the systems that sales, support and operations teams work in. Now I upgrade them with AI.',
  location: 'Berlin, Germany',
  email: 'durace.o@gmail.com',
  phone: '+49 176 8009 3317',
  linkedin: 'https://www.linkedin.com/in/oguzhandurace/',
  github: 'https://github.com/dureys',
  cvUrl: '/#cv',
};

/** Two CVs, one per kind of role. The old file name stays alive for links that still point to it. */
export const cvFiles: { label: string; href: string }[] = [
  { label: 'CV for AI and automation roles', href: '/OguzhanDurace_CV_AI.pdf' },
  { label: 'CV for product roles', href: '/OguzhanDurace_CV_Product.pdf' },
];

/** The numbers under the hero: two from companies, two from the agents. Estimates say "about". */
export const ledger: { value: string; label: string; about?: boolean }[] = [
  { value: '50', label: 'sales reps got AI research inside the CRM they already used, in five markets' },
  { value: '60%', about: true, label: 'less time spent sorting a support inbox of more than 300 emails a week' },
  { value: '5 min', label: 'for one of my agents to research a business question, with eight sources' },
  { value: '601', label: 'documents summarised in six minutes by local models, at no API cost' },
];
