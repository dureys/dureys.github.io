'use client';
import { useEffect, useState } from 'react';

/*
 * A recorded run, not a live demo: card DUR-294 on the agent board, 22 December 2026.
 * Times, tool calls and cost are from the board's own log (Berlin time). The quote is word for word
 * from the agent's fact sheet. The two dates shown were checked against pages of the Commission.
 */
const steps = [
  { time: '18:00', title: 'A question goes on the board', note: 'One card with a brief: what is needed, and the rules.' },
  { time: '18:01', title: 'An agent takes it', note: 'It opens official pages and reads. Nobody steers.' },
  { time: '18:05', title: 'The answer is on the card', note: 'Dates, sources, and what it could not confirm.' },
  { time: 'Last', title: 'A person decides', note: 'The card stays open until I approve it or send it back.' },
];

const STEP_MS = 4500;

function Panel({ step }: { step: number }) {
  if (step === 0) {
    return (
      <>
        <p className="text-2xl font-semibold leading-snug md:text-3xl">
          Which EU rules for textiles are coming, from which date, and does each one already apply to a
          small company?
        </p>
        <p className="mb-3 mt-8 text-white/65">Three of the rules in the brief</p>
        <ul className="space-y-3 text-lg leading-relaxed">
          <li className="border-l-4 border-poster pl-4">A plan is not a law. If a date comes from a work plan, say so.</li>
          <li className="border-l-4 border-poster pl-4">Open every link you cite.</li>
          <li className="border-l-4 border-poster pl-4">Do not fill gaps.</li>
        </ul>
      </>
    );
  }
  if (step === 1) {
    return (
      <dl className="grid grid-cols-2 gap-x-8 gap-y-9">
        {[
          ['4:19', 'minutes of work'],
          ['47', 'tool calls'],
          ['8', 'sources, all from the European Union itself'],
          ['4 cents', 'of model time, estimated'],
        ].map(([value, label]) => (
          <div key={label}>
            <dt className="sr-only">{label}</dt>
            <dd>
              <span className="display block text-6xl text-poster md:text-7xl">{value}</span>
              <span className="mt-2 block text-lg leading-snug">{label}</span>
            </dd>
          </div>
        ))}
      </dl>
    );
  }
  if (step === 2) {
    return (
      <>
        <dl>
          {[
            ['Ban on destroying unsold clothes, large companies', '19 July 2026', 'in the law'],
            ['Digital passport for every textile product', 'No date in law', 'only a plan for late 2027'],
            ['Will that passport cover fabric sold by the roll?', 'Not verified', 'the rule is not written yet'],
          ].map(([claim, shown, note]) => (
            <div
              key={claim}
              className="grid grid-cols-1 gap-x-6 gap-y-1 border-b border-white/25 py-4 first:pt-0 sm:grid-cols-[1fr_auto] sm:items-center"
            >
              <dt className="max-w-[17rem] leading-snug text-white/80">{claim}</dt>
              <dd className="sm:text-right">
                <span className="display block text-3xl">{shown}</span>
                <span className="text-sm text-white/65">{note}</span>
              </dd>
            </div>
          ))}
        </dl>
        <blockquote className="mt-6 text-2xl font-semibold leading-snug">
          &ldquo;&hellip; don&rsquo;t buy a DPP system based on a purported mandatory date.&rdquo;
        </blockquote>
        <p className="mt-3 leading-relaxed text-white/80">
          DPP is that digital passport. Where the agent did not know, it said so, and it warned against
          paying for something too early.
        </p>
      </>
    );
  }
  return (
    <>
      <p className="display text-4xl md:text-5xl">Good enough to plan with. Not yet good enough to act on.</p>
      <p className="mt-6 text-lg leading-relaxed text-white/80">
        A second check found the ban and passport dates on the Commission&rsquo;s own pages. The dates for
        the waste rules still have to be read in the law itself.
      </p>
      <p className="mt-4 text-lg leading-relaxed text-white/80">
        That is the split I build for: agents do the digging, a person owns the decision.
      </p>
    </>
  );
}

export function AgentRun() {
  // Opens on the result, because that is the point. The play button starts from the card.
  const [step, setStep] = useState(2);
  const [started, setStarted] = useState(false);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    if (step === steps.length - 1) {
      setPlaying(false);
      return;
    }
    const timer = setTimeout(() => setStep(step + 1), STEP_MS);
    return () => clearTimeout(timer);
  }, [playing, step]);

  const play = () => {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (!started || step === steps.length - 1) setStep(0);
    setStarted(true);
    setPlaying(true);
  };

  return (
    <section id="agent" aria-labelledby="agent-title" className="wrap pt-20 md:pt-32">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-6">
        <h2 id="agent-title" className="display max-w-5xl text-[clamp(2.7rem,6.6vw,6rem)]">
          A question goes in. Five minutes later I have an answer I can check.
        </h2>
        <p className="max-w-xl text-xl leading-relaxed text-text-secondary">
          A real question from the textile business, researched by one agent on its own. It also says what
          it could not confirm.
        </p>
        <button
          type="button"
          onClick={play}
          className="min-h-[52px] cursor-pointer bg-poster px-6 py-3.5 text-lg font-semibold transition-colors duration-200 hover:bg-ink hover:text-white"
        >
          {playing ? 'Pause' : 'Play the run'}
        </button>
      </div>

      <div className="-mx-6 bg-ink text-white md:mx-0 lg:grid lg:grid-cols-12">
        <ol className="lg:col-span-5">
          {steps.map((s, i) => (
            <li key={s.title}>
              <button
                type="button"
                aria-pressed={step === i}
                onClick={() => {
                  setPlaying(false);
                  setStarted(true);
                  setStep(i);
                }}
                className={`grid w-full cursor-pointer grid-cols-[3.6rem_1fr] gap-x-3 px-6 py-5 text-left transition-colors duration-200 lg:py-7 lg:pl-8 ${
                  step === i ? 'bg-poster text-ink' : 'hover:bg-white/10'
                }`}
              >
                <span className="pt-1 tabular-nums">{s.time}</span>
                <span>
                  <span className="block text-2xl font-bold leading-tight [font-stretch:80%]">{s.title}</span>
                  <span className={`mt-1 block leading-snug ${step === i ? '' : 'text-white/70'}`}>{s.note}</span>
                </span>
              </button>
              {/* Phone: the result opens right under the step that was tapped. */}
              {step === i && (
                <div className="px-6 py-7 lg:hidden">
                  <Panel step={i} />
                </div>
              )}
            </li>
          ))}
        </ol>
        <div
          aria-live={playing ? 'off' : 'polite'}
          className="hidden min-h-[31rem] p-12 lg:col-span-7 lg:flex lg:flex-col lg:justify-center"
        >
          <Panel step={step} />
        </div>
      </div>
      <p className="mt-4 text-sm leading-relaxed text-text-muted">
        A recorded run from 22 December 2026, Berlin time. Nothing runs live on this page.
      </p>
    </section>
  );
}
