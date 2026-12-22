import { personalInfo, ledger } from '@/data/personal';

export function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <div className="wrap rise pb-10 pt-8 lg:pb-12 lg:pt-10">
        {/* His story in one line: seven years of systems, and what he does with them now. */}
        <h1 id="hero-title" className="display text-[clamp(2.6rem,11.9vw,6rem)] leading-[0.92] lg:text-[clamp(4.2rem,7vw,6.7rem)]">
          For seven years I built the systems that sales, support and operations teams work in.{' '}
          <span className="block text-accent">Now I upgrade them with AI.</span>
        </h1>

        <div className="mt-6 grid grid-cols-1 gap-x-14 lg:mt-9 lg:grid-cols-[minmax(0,1fr)_auto]">
          <div>
            <p className="text-[1.15rem] font-medium leading-snug md:text-[1.5rem] md:leading-[1.4]">
              I learned how companies really run at a global consulting firm, an EV charging company owned
              by an energy major, and a B2B marketplace selling in five countries. Today I turn an idea into
              a working tool in days, with a team of AI agents, and I stay until people use it.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="#agent"
                className="bg-ink px-6 py-4 text-lg font-semibold text-white transition-colors duration-200 hover:bg-accent"
              >
                See an agent at work
              </a>
              <a href="/#cv" className="link py-3 text-lg font-semibold">
                Get my CV
              </a>
            </div>
            <div className="mt-7 flex items-center gap-4">
              <img
                src="/images/portrait.jpg"
                alt="Portrait of Oguzhan Durace"
                width={1040}
                height={1300}
                className="h-auto w-24 shrink-0 lg:hidden"
              />
              <p className="font-medium leading-snug text-text-secondary">
                {personalInfo.title}, Berlin. German and Turkish citizen, full EU work rights. Available now.
              </p>
            </div>
          </div>
          {/* Wide screens: a small picture, about as tall as the text beside it. */}
          <img
            src="/images/portrait.jpg"
            alt="Portrait of Oguzhan Durace"
            width={1040}
            height={1300}
            fetchPriority="high"
            className="hidden h-[16.5rem] w-auto lg:block"
          />
        </div>
      </div>

      <div className="bg-ink text-white">
        <div className="wrap py-8 md:py-10">
          <dl className="grid grid-cols-2 gap-x-6 gap-y-8 lg:grid-cols-4">
            {ledger.map((item) => (
              <div key={item.value + item.label}>
                <dt className="sr-only">{item.label}</dt>
                <dd>
                  <span className="display block text-5xl md:text-6xl">
                    {item.about && <span className="mr-2 text-xl md:text-2xl">about</span>}
                    {item.value}
                  </span>
                  <span className="mt-2 block max-w-[16rem] leading-snug text-white/75">{item.label}</span>
                </dd>
              </div>
            ))}
          </dl>
          <p className="mt-9 flex flex-wrap items-baseline gap-x-8 gap-y-2 border-t border-white/25 pt-6">
            <span className="text-white/65">Worked at</span>
            {['Accenture', 'ubitricity, a Shell subsidiary', 'Andercore', 'Lemon One'].map((name) => (
              <span key={name} className="text-xl font-bold [font-stretch:85%] md:text-2xl">
                {name}
              </span>
            ))}
          </p>
        </div>
      </div>
    </section>
  );
}
