'use client';
import { useEffect, useState } from 'react';

/*
 * A recorded run, not a live demo: card DUR-38 on the agent board, 11 November 2026.
 * Times are from the board and the files on the server (Berlin time). Quotes are word for word
 * from the agent's fact sheet, shortened only where three dots stand.
 */
const steps = [
  { time: '17:15', title: 'A card goes on the board', note: 'It holds a brief: what I need, and the rules.' },
  { time: '17:20', title: 'An agent takes it', note: 'It had to wait for another job first. One runs at a time.' },
  { time: '17:25', title: 'The result is on the card', note: '1,206 words and 10 sources, after five minutes of work.' },
  { time: 'Last', title: 'A person decides', note: 'The board keeps the card open until I approve it or send it back.' },
];

const STEP_MS = 4500;

function Panel({ step }: { step: number }) {
  if (step === 0) {
    return (
      <>
        <p className="mono-label mb-3">The card</p>
        <p className="font-display text-2xl leading-snug md:text-3xl">
          Produce a sourced fact sheet for a short history video on the battle of Manzikert&nbsp;&hellip;
        </p>
        <p className="mono-label mb-3 mt-8">Three of the rules in the brief</p>
        <ul className="space-y-3 text-lg leading-relaxed text-text-secondary">
          <li>A number the sources disagree on is a range with its basis, never one confident value.</li>
          <li>Open every link you cite. Do not cite a page you did not open.</li>
          <li>Do not fill gaps.</li>
        </ul>
      </>
    );
  }
  if (step === 1) {
    return (
      <>
        <p className="mono-label mb-3">At work, with nobody steering</p>
        <dl className="grid grid-cols-2 gap-x-8 gap-y-7">
          {[
            ['5 min 4 s', 'of work'],
            ['46', 'tool calls'],
            ['10', 'sources listed, each with a link'],
            ['1', 'heavy job at a time, by design'],
          ].map(([value, label]) => (
            <div key={label} className="border-t border-border-strong pt-3">
              <dt className="sr-only">{label}</dt>
              <dd>
                <span className="block font-display text-4xl font-medium leading-none md:text-5xl">{value}</span>
                <span className="mt-2 block leading-snug text-text-secondary">{label}</span>
              </dd>
            </div>
          ))}
        </dl>
      </>
    );
  }
  if (step === 2) {
    return (
      <>
        <p className="mono-label mb-3">From the agent&rsquo;s fact sheet</p>
        <dl>
          {[
            ['Date of the battle', '26 August 1071', 'high confidence'],
            ['Byzantine army on campaign', '40,000 to 60,000', 'low confidence'],
            ['Byzantine army on the field', 'not verified', 'no number given'],
          ].map(([claim, shown, confidence]) => (
            <div
              key={claim}
              className="grid grid-cols-1 gap-x-6 gap-y-1 border-t border-border-strong py-3.5 sm:grid-cols-[1fr_auto] sm:items-baseline"
            >
              <dt className="text-text-secondary">{claim}</dt>
              <dd className="sm:text-right">
                <span className="font-display text-2xl font-medium">{shown}</span>
                <span className="ml-3 text-sm text-text-muted">{confidence}</span>
              </dd>
            </div>
          ))}
        </dl>
        <blockquote className="mt-5 border-l-2 border-accent pl-4 font-display text-2xl italic leading-snug">
          &ldquo;We do not know how many Byzantines were on the field.&rdquo;
        </blockquote>
        <p className="mt-4 leading-relaxed text-text-secondary">
          This is the part I care about. The agent had no solid source for that number, so it said so
          instead of making one up.
        </p>
      </>
    );
  }
  return (
    <>
      <p className="mono-label mb-3">What the review found</p>
      <p className="font-display text-2xl leading-snug md:text-3xl">
        Good enough to work from. Not good enough to publish.
      </p>
      <p className="mt-5 text-lg leading-relaxed text-text-secondary">
        Four of the ten sources came from one book. And when the same brief ran twice, one run gave
        a number for the army on the field and the other refused to.
      </p>
      <p className="mt-4 text-lg leading-relaxed text-text-secondary">
        So a person decides what leaves the board, and numbers the sources argue about get a second
        check.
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
    <section id="agent" aria-labelledby="agent-title" className="wrap pt-16 md:pt-24">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-x-10 gap-y-5">
        <div>
          <p className="mono-label mb-4">One of my agents at work</p>
          <h2 id="agent-title" className="max-w-4xl text-4xl font-medium leading-[1.03] md:text-6xl">
            A card goes in. Ten minutes later <em className="text-accent">the research is on it.</em>
          </h2>
          <p className="mt-5 max-w-3xl text-xl leading-relaxed text-text-secondary">
            The topic is a history video. What matters is what the agent does when it does not know
            something.
          </p>
        </div>
        <button
          type="button"
          onClick={play}
          className="min-h-[48px] cursor-pointer border border-ink px-5 py-3 font-medium transition-colors duration-200 hover:bg-ink hover:text-paper"
        >
          {playing ? 'Pause' : 'Play the run'}
        </button>
      </div>

      <div className="grid grid-cols-1 border-y-2 border-ink lg:grid-cols-12">
        <ol className="lg:col-span-5 lg:border-r lg:border-ink">
          {steps.map((s, i) => (
            <li key={s.title} className="border-b border-border-strong last:border-b-0">
              <button
                type="button"
                aria-pressed={step === i}
                onClick={() => {
                  setPlaying(false);
                  setStarted(true);
                  setStep(i);
                }}
                className={`grid w-full cursor-pointer grid-cols-[4rem_1fr] gap-x-3 px-4 py-4 text-left transition-colors duration-200 md:py-5 ${
                  step === i ? 'bg-ink text-paper' : 'hover:bg-surface-hover'
                }`}
              >
                <span className="pt-1 font-mono text-sm opacity-70">{s.time}</span>
                <span>
                  <span className="block font-display text-2xl font-medium leading-tight">{s.title}</span>
                  <span className={`mt-1 block leading-snug ${step === i ? 'text-paper/75' : 'text-text-secondary'}`}>
                    {s.note}
                  </span>
                </span>
              </button>
              {/* Phone: the result opens right under the step that was tapped. */}
              {step === i && (
                <div className="border-t border-ink bg-surface p-5 lg:hidden">
                  <Panel step={i} />
                </div>
              )}
            </li>
          ))}
        </ol>
        <div
          aria-live={playing ? 'off' : 'polite'}
          className="hidden min-h-[29rem] bg-surface p-10 lg:col-span-7 lg:block"
        >
          <Panel step={step} />
        </div>
      </div>
      <p className="mt-4 max-w-3xl text-sm leading-relaxed text-text-muted">
        A recorded run from 11 November 2026, Berlin times. Nothing runs live on this page. I connected
        the board to the agents that same afternoon.
      </p>
    </section>
  );
}
