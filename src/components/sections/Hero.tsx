import { personalInfo, ledger } from '@/data/personal';

export function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <div className="relative overflow-hidden">
        <div className="wrap rise relative z-10 pt-8 lg:pb-14 lg:pt-10">
          {/* His story in one line: seven years of systems, and what he does with them now. */}
          <h1 id="hero-title" className="display text-[clamp(2.6rem,11.9vw,6rem)] leading-[0.92] lg:text-[clamp(4.2rem,7vw,6.7rem)]">
            For seven years I built the systems that sales, support and operations teams work in.{' '}
            <span className="block text-accent">Now I upgrade them with AI.</span>
          </h1>

          <div className="mt-6 lg:mt-9 lg:max-w-[58%]">
            <p className="text-[1.15rem] font-medium leading-snug md:text-[1.5rem] md:leading-[1.4]">
              I learned how companies really run at a global consulting firm, an EV charging company owned
              by an energy major, and a B2B marketplace selling in five countries. Today I turn an idea into
              a working tool in days, with a team of AI agents, and I stay until people use it.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
              <a
                href="#catch"
                className="bg-ink px-6 py-4 text-lg font-semibold text-white transition-colors duration-200 hover:bg-accent"
              >
                Catch my AI making a mistake
              </a>
              <a href={personalInfo.cvUrl} className="link py-3 text-lg font-semibold">
                Get my CV
              </a>
            </div>
            <p className="mt-6 font-medium leading-snug text-text-secondary">
              {personalInfo.title}, Berlin. German and Turkish citizen, full EU work rights. Available now.
            </p>
          </div>
        </div>
        {/* Cut out of its background, so he stands on the page and his sweater runs into the black band. */}
        <img
          src="/images/hero.webp"
          alt="Portrait of Oguzhan Durace"
          width={1200}
          height={1072}
          fetchPriority="high"
          className="-mb-px mx-auto mt-4 block h-auto w-full max-w-[24rem] lg:absolute lg:bottom-0 lg:mb-[-1px] lg:right-[max(0px,calc(50%-42rem))] lg:mt-0 lg:w-[29vw] lg:max-w-[27rem]"
        />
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
