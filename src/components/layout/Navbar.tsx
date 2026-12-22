import { personalInfo } from '@/data/personal';

const links = [
  { label: 'Studio', href: '/#studio', always: false },
  { label: 'Work', href: '/#work', always: true },
  { label: 'Why hire me', href: '/#how', always: false },
  { label: 'Experience', href: '/#experience', always: false },
  { label: 'Case studies', href: '/systems/', always: false },
  { label: 'Contact', href: '/#contact', always: true },
];

export function Navbar({ onRed = false }: { onRed?: boolean }) {
  return (
    <header className={onRed ? 'relative z-20 -mb-px bg-poster' : 'border-b border-ink'}>
      <nav aria-label="Main" className="wrap flex items-center justify-between gap-4 py-3 md:py-4">
        <a href="/" className="inline-block py-2 text-xl font-extrabold [font-stretch:78%] md:text-2xl">
          {personalInfo.name}
        </a>
        <ul className="flex items-center gap-4 text-[0.95rem] font-medium md:gap-7">
          {links.map((l) => (
            <li key={l.href} className={l.always ? '' : 'hidden md:block'}>
              <a href={l.href} className={`inline-block py-3 transition-colors duration-200 ${onRed ? 'hover:text-white' : 'hover:text-accent'}`}>
                {l.label}
              </a>
            </li>
          ))}
          <li>
            <a
              href={personalInfo.cvUrl}
              className="inline-block border border-ink px-3.5 py-2.5 font-medium transition-colors duration-200 hover:bg-ink hover:text-paper"
            >
              CV
            </a>
          </li>
        </ul>
      </nav>
    </header>
  );
}
