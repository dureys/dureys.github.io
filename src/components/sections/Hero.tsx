import { personalInfo, ledger } from '@/data/personal';

export function Hero() {
  return (
    <section aria-labelledby="hero-title">
      <div className="relative overflow-hidden bg-poster">
        <div className="wrap relative z-10 pt-6 lg:pt-8">
          {/* His story in one line: seven years of systems, and what he does with them now. */}
          <h1
            id="hero-title"
            className="display rise text-[clamp(2.6rem,11.9vw,6rem)] leading-[0.9] lg:text-[clamp(4.4rem,7.35vw,6.9rem)]"
          >
            For seven years I built the systems that sales, support and operations teams work in.{' '}
            <span className="block text-white">Now I upgrade them with AI.</span>
          </h1>

          <div className="mt-5 grid grid-cols-1 lg:mt-9 lg:grid-cols-12 lg:gap-x-6">
            <div className="rise pb-8 [animation-delay:120ms] lg:col-span-7 lg:pb-14">
              <p className="text-[1.15rem] font-medium leading-snug md:text-[1.55rem] md:leading-[1.38]">
                I learned how companies really run at a global consulting firm, an EV charging company
                owned by an energy major, and a B2B marketplace selling in five countries. Today I turn an idea into a working tool in days, with a
                team of AI agents, and I stay until people use it.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                <a
                  href="#agent"
                  className="bg-ink px-6 py-4 text-lg font-semibold text-white transition-colors duration-200 hover:bg-white hover:text-ink"
                >
                  See an agent at work
                </a>
                <a
                  href="/#cv"
                  className="py-3 text-lg font-semibold underline decoration-ink/50 decoration-2 underline-offset-4 hover:decoration-ink"
                >
                  Get my CV
                </a>
              </div>
              <p className="mt-6 font-medium leading-snug">
                {personalInfo.title}, Berlin. German and Turkish citizen, full EU work rights. Available now.
              </p>
            </div>
          </div>
        </div>
        {/* Bottom right on wide screens, small enough to leave the headline alone. */}
        <img
          src="/images/hero.jpg"
          alt="Portrait of Oguzhan Durace"
          width={1200}
          height={984}
          fetchPriority="high"
          className="hero-photo mx-auto block h-auto w-full max-w-[32rem] lg:absolute lg:bottom-0 lg:right-0 lg:w-[33vw] lg:max-w-[37rem]"
        />
      </div>

      <div className="relative z-10 -mt-px bg-ink text-white">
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
