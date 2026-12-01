import { PersonalInfo } from '@/types';

export const personalInfo: PersonalInfo = {
  name: 'Oguzhan Durace',
  title: 'AI product owner',
  tagline: 'Product owner who also builds the thing.',
  location: 'Berlin, Germany',
  email: 'durace.o@gmail.com',
  phone: '+49 176 8009 3317',
  linkedin: 'https://www.linkedin.com/in/oguzhandurace/',
  github: 'https://github.com/dureys',
  cvUrl: '/Oguzhan_Durace_CV.pdf',
};

/** The four numbers under the hero. Each one has its base next to it. */
export const ledger: { value: string; label: string }[] = [
  { value: '40%', label: 'higher conversion from new lead to account, in a team handling 2,500 leads a week' },
  { value: '60%', label: 'less support triage time, on about 300 requests a month' },
  { value: '75', label: 'users in five departments moved onto one platform in nine months' },
  { value: '24', label: 'issues of my own AI assisted magazine published so far' },
];
