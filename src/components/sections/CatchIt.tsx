'use client';
import { useEffect, useRef, useState } from 'react';
import { holds, reports } from '@/data/caught';

interface Result {
  seconds: number;
  /** Time the code check needed for the same report, measured here, in milliseconds. */
  codeMs: number;
}

/** One run is too fast for the browser clock, so time a thousand and divide. */
function timeTheCheck(round: number) {
  const t0 = performance.now();
  for (let i = 0; i < 1000; i++) reports[round].forEach(holds);
  return (performance.now() - t0) / 1000;
}

function thousandths(ms: number) {
  const n = Math.round(ms * 1000);
  return n < 2 ? 'about a millionth of a second' : `${n} millionths of a second`;
}

export function CatchIt() {
  const [round, setRound] = useState(0);
  const [picked, setPicked] = useState<number[]>([]);
  const [result, setResult] = useState<Result | null>(null);
  const started = useRef(0);
  const panel = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = panel.current;
    if (!el) return;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        started.current = performance.now();
        seen.disconnect();
      },
      { threshold: 0.4 },
    );
    seen.observe(el);
    return () => seen.disconnect();
  }, []);

  const report = reports[round];
  const wrong = report.flatMap((l, i) => (holds(l) ? [] : [i]));
  const caught = wrong.filter((i) => picked.includes(i)).length;
  const falseAlarms = picked.filter((i) => !wrong.includes(i)).length;
  const last = round === reports.length - 1;

  const toggle = (i: number) =>
    setPicked((cur) => (cur.includes(i) ? cur.filter((x) => x !== i) : [...cur, i]));

  const check = () => {
    const from = started.current || performance.now();
    setResult({ seconds: Math.max(1, Math.round((performance.now() - from) / 1000)), codeMs: timeTheCheck(round) });
  };

  const next = () => {
    setRound(last ? 0 : round + 1);
    setPicked([]);
    setResult(null);
    started.current = performance.now();
  };

  const verdict =
    caught === wrong.length && falseAlarms === 0
      ? `You got ${wrong.length === 1 ? 'it' : 'both'}.`
      : caught === 0
        ? `It got past you: ${wrong.map((i) => report[i].city).join(' and ')}.`
        : caught < wrong.length
          ? `You caught ${caught} of ${wrong.length}. ${wrong.filter((i) => !picked.includes(i)).map((i) => report[i].city)} got past you.`
          : `You got ${wrong.length === 1 ? 'it' : 'both'}, but blamed a line that was right.`;

  return (
    <section id="catch" aria-labelledby="catch-title" className="wrap pt-20 md:pt-28">
      <div className="mb-9 grid grid-cols-1 gap-x-14 gap-y-5 lg:grid-cols-12 lg:items-end">
        <h2 id="catch-title" className="display text-[clamp(3rem,8vw,7rem)] lg:col-span-7">
          Can you catch the AI?
        </h2>
        <p className="text-xl leading-relaxed text-text-secondary lg:col-span-5">
          A real model wrote this sales report. The figures are right. At least one sentence is not, and it
          sounds as sure as the others. Tap every line you do not believe.
        </p>
      </div>

      <div ref={panel} className="-mx-6 bg-ink text-white md:mx-0 lg:grid lg:grid-cols-12">
        <div className="hidden lg:col-span-4 lg:block lg:border-r lg:border-white/20 lg:p-10">
          <table className="w-full text-left text-lg tabular-nums">
            <caption className="mb-3 text-left text-base text-white/65">The figures (orders)</caption>
            <thead className="text-base text-white/65">
              <tr>
                <th scope="col" className="pb-2 font-normal">City</th>
                <th scope="col" className="pb-2 text-right font-normal">November</th>
                <th scope="col" className="pb-2 text-right font-normal">December</th>
              </tr>
            </thead>
            <tbody>
              {report.map((l) => (
                <tr key={l.city} className="border-t border-white/20">
                  <th scope="row" className="py-2 font-medium lg:py-3">{l.city}</th>
                  <td className="py-2 text-right lg:py-3">{l.nov}</td>
                  <td className="py-2 text-right lg:py-3">{l.dec}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-7 lg:col-span-8 lg:p-10">
          <p className="mb-3 text-white/65">
            What the AI wrote. Report {round + 1} of {reports.length}
          </p>
          <ul>
            {report.map((l, i) => {
              const on = picked.includes(i);
              const isWrong = wrong.includes(i);
              const tone = !result
                ? on
                  ? 'bg-white text-ink'
                  : 'hover:bg-white/10'
                : isWrong
                  ? 'bg-poster text-ink'
                  : '';
              return (
                <li key={l.city} className="border-t border-white/20">
                  <button
                    type="button"
                    aria-pressed={on}
                    disabled={!!result}
                    onClick={() => toggle(i)}
                    className={`-mx-3 block w-[calc(100%+1.5rem)] px-3 py-3 text-left text-xl font-semibold leading-snug transition-colors duration-150 enabled:cursor-pointer md:text-2xl ${tone}`}
                  >
                    <span className="block text-base font-normal tabular-nums opacity-70 lg:hidden">
                      November {l.nov}, December {l.dec}
                    </span>
                    {l.text}
                    {result && (isWrong || on) && (
                      <span className="mt-0.5 block text-base font-medium">
                        {isWrong
                          ? `Wrong. It was ${Math.abs(l.dec - l.nov)} ${l.dec > l.nov ? 'more' : 'fewer'}. ${on ? 'You caught it.' : 'You let it through.'}`
                          : 'This one was right.'}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>

          <div aria-live="polite" className="mt-6 flex min-h-[4.5rem] flex-wrap items-center gap-x-7 gap-y-4">
            {result ? (
              <>
                <button
                  type="button"
                  onClick={next}
                  className="min-h-[52px] cursor-pointer bg-white px-6 py-3.5 text-lg font-semibold text-ink transition-colors duration-200 hover:bg-poster"
                >
                  {last ? 'Start again' : 'Next report'}
                </button>
                <p className="max-w-xl flex-1 basis-64 text-lg leading-snug">
                  <span className="font-bold">{verdict}</span> You needed {result.seconds}{' '}
                  {result.seconds === 1 ? 'second' : 'seconds'}. My check just did the same report in your
                  browser, in {thousandths(result.codeMs)}.
                </p>
              </>
            ) : (
              <button
                type="button"
                onClick={check}
                disabled={picked.length === 0}
                className="min-h-[52px] bg-poster px-6 py-3.5 text-lg font-semibold text-ink transition-colors duration-200 enabled:cursor-pointer enabled:hover:bg-white disabled:bg-white/15 disabled:text-white/60"
              >
                {picked.length === 0 ? 'Tap a line first' : 'Check me'}
              </button>
            )}
          </div>
        </div>
      </div>

      <div className="mt-10 grid grid-cols-1 gap-x-14 gap-y-8 md:grid-cols-3">
        <p className="text-lg leading-relaxed text-text-secondary">
          <span className="display block text-5xl text-text-primary md:text-6xl">9 of 72</span>
          <span className="mt-2 block">lines were wrong when the model got the whole table at once.</span>
        </p>
        <p className="text-lg leading-relaxed text-text-secondary">
          <span className="display block text-5xl text-text-primary md:text-6xl">2 of 72</span>
          <span className="mt-2 block">when I gave the same model one city at a time.</span>
        </p>
        <p className="text-lg leading-relaxed text-text-secondary">
          <span className="display block text-5xl text-accent md:text-6xl">0 of 72</span>
          <span className="mt-2 block">get past the check. Subtraction is a job for code, so code does it. The model only writes the sentence.</span>
        </p>
      </div>
      <p className="mt-5 text-sm leading-relaxed text-text-muted">
        My own test, 22 December 2026: 12 reports with 6 cities each, invented figures, real answers from a
        9 billion parameter model on my laptop.
      </p>
    </section>
  );
}
