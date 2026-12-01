import { personalInfo, ledger } from '@/data/personal';

const facts = 'Berlin · Full work permission in Germany · Available now';

function Portrait({ className }: { className: string }) {
  return (
    <div className={`overflow-hidden bg-[#e2222f] ${className}`}>
      <img
        src="/images/portrait.jpg"
        alt="Portrait of Oguzhan Durace"
        width={1040}
        height={1300}
        className="h-full w-full object-cover object-[center_15%]"
      />
    </div>
  );
}

export function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <div className="wrap pb-12 pt-8 md:pt-12 lg:pb-16">
        {/* Phone and tablet: a small portrait beside the label. */}
        <div className="grid grid-cols-5 items-end gap-x-4 lg:hidden">
          <Portrait className="col-span-1 aspect-[4/5]" />
          <div className="col-span-4">
            <p className="mono-label">AI product owner · Berlin</p>
            <p className="mt-1.5 text-xs leading-snug text-text-muted">
              Full work permission in Germany · Available now
            </p>
          </div>
        </div>

        <p className="mono-label hidden lg:block">AI product owner</p>

        {/*
          Desktop: the headline is three fixed lines and the portrait is exactly as tall as
          those three lines. --f is the headline size; the portrait is sized from it.
        */}
        <div className="mt-7 lg:mt-5 lg:flex lg:items-start lg:gap-10 lg:[--f:clamp(4.6rem,calc(10.1vw_-_8px),7.9rem)]">
          <h1
            id="hero-title"
            className="text-[clamp(2.75rem,8.6vw,5.5rem)] font-medium leading-[0.94] tracking-[-0.035em] lg:whitespace-nowrap lg:text-[length:var(--f)]"
          >
            I&rsquo;m a product <br className="hidden lg:block" />
            owner who <em className="text-accent">also</em> <br className="hidden lg:block" />
            <em className="text-accent">builds</em> the thing.
          </h1>
          <Portrait className="hidden min-w-0 lg:block lg:h-[calc(var(--f)*2.6)] lg:flex-1" />
        </div>

        <p className="mt-8 max-w-[46rem] text-xl leading-relaxed text-text-secondary md:text-2xl md:leading-relaxed lg:mt-12 lg:max-w-none lg:text-[1.72rem] lg:leading-[1.5]">
          Seven years of running business platforms at Accenture, a Shell subsidiary and a fast
          growing B2B marketplace. Since 2024 I have put AI into the daily work of sales and
          support teams. Today I build my own products, with AI agents as the build team.
        </p>

        <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 text-base">
          <a
            href="#work"
            className="bg-ink px-6 py-3.5 font-medium text-paper transition-colors duration-200 hover:bg-accent"
          >
            See the work
          </a>
          <a href={`mailto:${personalInfo.email}`} className="link py-3">
            {personalInfo.email}
          </a>
          <p className="ml-auto hidden text-sm text-text-muted lg:block">{facts}</p>
        </div>
      </div>

      <div className="bg-ink text-paper">
        <div className="wrap">
          <p className="flex flex-wrap items-baseline gap-x-9 gap-y-2 border-b border-paper/20 py-5">
            <span className="text-[11px] font-medium uppercase tracking-[0.14em] text-paper/60">Worked at</span>
            {['Accenture', 'ubitricity, a Shell subsidiary', 'Andercore', 'Lemon One'].map((name) => (
              <span key={name} className="font-display text-xl md:text-2xl">
                {name}
              </span>
            ))}
          </p>
          <dl className="grid grid-cols-2 lg:grid-cols-4">
            {ledger.map((item, i) => (
              <div
                key={item.value + item.label}
                className={[
                  'py-7 pr-4 md:py-11 md:pr-6',
                  i % 2 === 1 ? 'border-l border-paper/20 pl-4 md:pl-6' : '',
                  i >= 2 ? 'border-t border-paper/20 lg:border-t-0' : '',
                  i === 2 ? 'lg:border-l lg:pl-6' : '',
                ].join(' ')}
              >
                <dt className="sr-only">{item.label}</dt>
                <dd>
                  <span className="block font-display text-6xl font-medium leading-none tracking-tight md:text-8xl">
                    {item.value}
                  </span>
                  <span className="mt-4 block max-w-[17rem] text-[0.95rem] leading-snug text-paper/75">
                    {item.label}
                  </span>
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
