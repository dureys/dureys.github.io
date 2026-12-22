import { personalInfo, ledger } from '@/data/personal';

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
            <p className="mono-label">AI builder and product manager · Berlin</p>
            <p className="mt-1.5 text-xs leading-snug text-text-muted">
              German and Turkish citizen, full EU work rights · Available now
            </p>
          </div>
        </div>

        <p className="mono-label hidden lg:block">
          AI builder and product manager · Berlin · German and Turkish citizen, full EU work rights · Available now
        </p>

        {/* The story in one line: what I did for seven years, and what I do with it now. */}
        <h1
          id="hero-title"
          className="mt-7 text-[clamp(2.4rem,7.6vw,4.4rem)] font-medium leading-[0.98] tracking-[-0.03em] lg:mt-6 lg:text-[clamp(3.7rem,6.2vw,5.5rem)]"
        >
          For seven years I built the systems that sales, support and operations teams work in.{' '}
          <em className="block text-accent">Now I upgrade them with AI.</em>
        </h1>

        {/* Desktop: the portrait is exactly as tall as the text beside it. */}
        <div className="mt-8 grid grid-cols-1 gap-x-12 lg:mt-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <p className="text-xl leading-relaxed text-text-secondary md:text-2xl md:leading-relaxed lg:text-[1.6rem] lg:leading-[1.5]">
              I learned how companies really run at a global consulting firm, at an EV charging
              company owned by an energy major, and at a B2B marketplace selling in five countries.
              So I know where a team&rsquo;s hours go. What changed is that I no longer need a team
              to build the fix: I direct several AI agents at once, review everything that ships,
              and stay until people use it.
            </p>
            <p className="mt-5 text-xl font-medium leading-relaxed md:text-2xl lg:text-[1.6rem] lg:leading-[1.5]">
              You hire one person who knows what to build, builds it, and gets it adopted.
            </p>
            <div className="mt-9 flex flex-wrap items-center gap-x-7 gap-y-3 text-base">
              <a
                href="#agent"
                className="bg-ink px-6 py-3.5 font-medium text-paper transition-colors duration-200 hover:bg-accent"
              >
                See an agent at work
              </a>
              <a href="#work" className="link py-3">
                What I shipped
              </a>
              <a href={`mailto:${personalInfo.email}`} className="link py-3">
                {personalInfo.email}
              </a>
            </div>
          </div>
          <div className="relative hidden lg:col-span-4 lg:block">
            <Portrait className="absolute inset-0" />
          </div>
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
