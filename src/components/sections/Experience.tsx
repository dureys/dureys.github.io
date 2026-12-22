import { roles, education } from '@/data/experience';

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="wrap py-20 md:py-32">
      <h2 id="experience-title" className="display mb-10 max-w-3xl text-[clamp(2.7rem,6.6vw,6rem)]">
        Seven years, five seats.
      </h2>

      <ol>
        {roles.map((r) => (
          <li
            key={r.company}
            className="grid grid-cols-1 gap-x-10 gap-y-2 border-t border-border-strong py-7 lg:grid-cols-12"
          >
            <p className="text-text-muted lg:col-span-2 lg:pt-2">{r.period}</p>
            <div className="lg:col-span-4">
              <h3 className="text-3xl leading-tight md:text-4xl">{r.company}</h3>
              {r.note && <p className="mt-1 text-sm text-text-muted">{r.note}</p>}
            </div>
            <div className="lg:col-span-6">
              <p className="text-lg font-medium">{r.role}</p>
              <p className="mt-2 text-lg leading-relaxed text-text-secondary">{r.line}</p>
            </div>
          </li>
        ))}
      </ol>

      <div className="grid grid-cols-1 gap-x-10 gap-y-4 border-t border-border-strong py-7 lg:grid-cols-12">
        <p className="mono-label lg:col-span-2 lg:pt-1">Education</p>
        <ul className="space-y-2 lg:col-span-10">
          {education.map((e) => (
            <li key={e.school} className="leading-relaxed">
              <span className="font-medium">{e.school}</span>
              <span className="text-text-secondary">, {e.degree}, </span>
              <span className="text-text-muted">{e.period}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
