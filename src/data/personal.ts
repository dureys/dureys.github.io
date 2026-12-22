import { PersonalInfo } from '@/types';

export const personalInfo: PersonalInfo = {
  name: 'Oguzhan Durace',
  title: 'Product manager and AI builder',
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

/** The four numbers under the hero. Each one has its base next to it. */
export const ledger: { value: string; label: string }[] = [
  { value: '40%', label: 'higher conversion from new lead to account, in a team handling 2,500 leads a week' },
  { value: '60%', label: 'less support triage time, on more than 300 requests a week' },
  { value: '75', label: 'users in five departments moved onto one platform in nine months' },
  { value: '30+', label: 'issues of my own AI assisted magazine, two every match week' },
];
