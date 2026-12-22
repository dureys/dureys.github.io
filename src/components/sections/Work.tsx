import { work } from '@/data/work';

export function Work() {
  return (
    <section id="work" aria-labelledby="work-title" className="wrap pb-6 pt-16 md:pt-24">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
        <div>
          <p className="mono-label mb-4">Work</p>
          <h2 id="work-title" className="max-w-3xl text-4xl font-medium leading-[1.03] md:text-6xl">
            Four things I shipped, and the call I made on each.
          </h2>
        </div>
        <a href="/systems/" className="link inline-block py-3 text-sm font-medium">
          All eight case studies
        </a>
      </div>

      <ol>
        {work.map((item, i) => (
          <li key={item.id}>
            <article
              id={item.id}
              className="grid grid-cols-1 gap-x-10 gap-y-6 border-t-2 border-ink py-9 md:py-11 lg:grid-cols-12"
            >
              <div className="lg:col-span-3">
                <p className="font-display text-7xl font-medium leading-[0.85] tracking-tight text-accent md:text-[7.5rem]">
                  {item.value}
                </p>
                <p className="mt-4 max-w-[15rem] text-[0.95rem] font-medium leading-snug">{item.valueLabel}</p>
              </div>

              <div className="lg:col-span-6">
                <p className="text-sm text-text-muted">
                  <span className="font-mono">{String(i + 1).padStart(2, '0')}</span>
                  <span className="mx-2">/</span>
                  {item.where}
                </p>
                <h3 className="mt-3 text-3xl font-medium leading-[1.06] md:text-[2.75rem]">{item.title}</h3>
                <p className="mt-5 text-lg leading-relaxed text-text-secondary">{item.body}</p>

                <ol
                  aria-label="How it flows"
                  className="mt-6 flex flex-wrap items-center gap-x-2.5 gap-y-2 border-y border-border-subtle py-3.5 text-sm font-medium"
                >
                  {item.flow.map((step, n) => (
                    <li key={step} className="flex items-center gap-2.5">
                      {n > 0 && (
                        <span aria-hidden="true" className="text-accent">
                          →
                        </span>
                      )}
                      {step}
                    </li>
                  ))}
                </ol>

                {item.image && (
                  <figure className="mt-7">
                    <img
                      src={item.image.src}
                      alt={item.image.alt}
                      width={item.image.width}
                      height={item.image.height}
                      loading="lazy"
                      className="h-auto w-full border border-ink"
                    />
                    <figcaption className="mt-2 text-sm text-text-muted">{item.image.caption}</figcaption>
                  </figure>
                )}

                <a href={item.href} className="link mt-3 inline-block py-3 text-sm font-medium">
                  Read the case study
                </a>
              </div>

              <aside className="bg-surface p-6 lg:col-span-3 lg:self-start">
                <p className="mono-label mb-3">The call I made</p>
                <p className="font-display text-[1.45rem] italic leading-snug">{item.call}</p>
              </aside>
            </article>
          </li>
        ))}
      </ol>

      <p className="border-t-2 border-ink py-7 text-lg leading-relaxed text-text-secondary">
        Also running every day: a Telegram to calendar service that asks back when a request is
        unclear and recovers when a write fails.{' '}
        <a href="/workflows/task-intake/" className="link font-medium text-text-primary">
          Walk through how it behaves
        </a>
        .
      </p>
    </section>
  );
}
