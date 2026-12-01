import { roles, education } from '@/data/experience';

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="wrap py-16 md:py-24">
      <p className="mono-label mb-4">Experience</p>
      <h2 id="experience-title" className="mb-10 max-w-3xl text-4xl font-medium leading-[1.03] md:text-6xl">
        Seven years, five seats.
      </h2>

      <ol>
        {roles.map((r) => (
          <li
            key={r.company}
            className="grid grid-cols-1 gap-x-10 gap-y-2 border-t-2 border-ink py-7 lg:grid-cols-12"
          >
            <p className="font-mono text-sm text-text-muted lg:col-span-2 lg:pt-2">{r.period}</p>
            <div className="lg:col-span-4">
              <h3 className="text-3xl font-medium leading-tight md:text-4xl">{r.company}</h3>
              {r.note && <p className="mt-1 text-sm text-text-muted">{r.note}</p>}
            </div>
            <div className="lg:col-span-6">
              <p className="text-lg font-medium">{r.role}</p>
              <p className="mt-2 text-lg leading-relaxed text-text-secondary">{r.line}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="grid grid-cols-1 gap-x-10 gap-y-4 border-t border-ink py-7 lg:grid-cols-12">
        <p className="mono-label lg:col-span-2 lg:pt-1">Education</p>
        <ul className="space-y-2 lg:col-span-10">
          {education.map((e) => (
            <li key={e.school} className="leading-relaxed">
              <span className="font-medium">{e.school}</span>
              <span className="text-text-secondary">, {e.degree}, </span>
              <span className="font-mono text-sm text-text-muted">{e.period}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
