'use client';
import { useEffect, useRef, useState } from 'react';
import { work } from '@/data/work';
import { DotStage } from '@/components/ui/DotStage';

export function Work() {
  const [active, setActive] = useState(0);
  const items = useRef<(HTMLLIElement | null)[]>([]);

  // Desktop: the stage on the right stays put and follows the story that crosses the middle.
  useEffect(() => {
    const watch = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(items.current.indexOf(e.target as HTMLLIElement));
        });
      },
      { rootMargin: '-50% 0px -50% 0px' },
    );
    items.current.forEach((el) => el && watch.observe(el));
    return () => watch.disconnect();
  }, []);

  return (
    <section id="work" aria-labelledby="work-title" className="wrap pt-20 md:pt-32">
      <h2 id="work-title" className="display max-w-5xl text-[clamp(2.7rem,6.6vw,6rem)]">
        Does one of these sound like your company?
      </h2>
      <p className="mt-6 max-w-2xl text-xl leading-relaxed text-text-secondary">
        Four problems I solved, and what changed.{' '}
        <a href="/systems/" className="link font-medium text-text-primary">
          All eight case studies
        </a>
      </p>

      <div className="mt-6 lg:grid lg:grid-cols-12 lg:gap-x-14">
        <ol className="lg:col-span-5">
          {work.map((item, i) => (
            <li
              key={item.id}
              id={item.id}
              ref={(el) => {
                items.current[i] = el;
              }}
              className="py-10 lg:flex lg:min-h-screen lg:flex-col lg:justify-center lg:py-16"
            >
              <h3 className="display text-[clamp(2.1rem,3.4vw,3.25rem)] leading-[1]">{item.problem}</h3>

              <DotStage item={item} className="-mx-6 mt-7 md:mx-0 lg:hidden" />

              <p className="mt-7 flex items-end gap-4">
                <span className="display text-[5.5rem] leading-[0.8] text-accent">
                  {item.about && <span className="mb-2 block text-xl leading-none">about</span>}
                  {item.value}
                </span>
                <span className="max-w-[13rem] font-medium leading-snug">{item.valueLabel}</span>
              </p>
              <p className="mt-7 text-lg leading-relaxed text-text-secondary">{item.body}</p>
              <p className="mt-4 text-lg leading-relaxed">
                <span className="font-semibold">The call I made:</span> {item.call}
              </p>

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

              <p className="mt-5 text-sm text-text-muted">
                {item.where}.{' '}
                <a href={item.href} className="link inline-block py-2 font-medium text-text-primary">
                  Read the case study
                </a>
              </p>
            </li>
          ))}
        </ol>

        <div className="hidden lg:col-span-7 lg:block">
          <div className="sticky top-0 flex h-screen items-center py-8">
            <DotStage item={work[active]} className="h-full max-h-[720px] w-full" />
          </div>
        </div>
      </div>
    </section>
  );
}
