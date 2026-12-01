'use client';
import { useState } from 'react';
import evidence from '../../../public/evidence/task-service-checks.json';

export function WorkflowProof() {
  const [selected, setSelected] = useState(0);
  const current = evidence.examples[selected];

  return (
    <div>
      <div role="group" aria-label="Choose a scenario" className="flex flex-wrap border-t border-ink">
        {evidence.examples.map((example, i) => (
          <button
            key={example.id}
            type="button"
            aria-pressed={selected === i}
            onClick={() => setSelected(i)}
            className={`flex min-h-[48px] cursor-pointer items-center gap-3 border-b border-r border-ink px-5 py-3 text-left text-sm font-medium transition-colors duration-200 first:border-l ${
              selected === i ? 'bg-ink text-paper' : 'hover:bg-surface-hover'
            }`}
          >
            <span className="font-mono text-xs opacity-70">{String(i + 1).padStart(2, '0')}</span>
            {example.title}
          </button>
        ))}
      </div>

      <article
        aria-live="polite"
        aria-atomic="true"
        className="grid grid-cols-1 gap-x-10 gap-y-8 border-b border-ink py-10 lg:grid-cols-12"
      >
        <div className="lg:col-span-6">
          <p className="mono-label mb-3">What comes in</p>
          <p className="font-display text-2xl leading-snug md:text-3xl">{current.input}</p>
          <p className="mono-label mb-3 mt-8">What the service plans</p>
          <p className="border-l-2 border-ink pl-4 font-mono text-sm leading-relaxed text-text-secondary">
            {current.plan}
          </p>
        </div>
        <div className="lg:col-span-6">
          <p className="mono-label mb-3">What the check showed</p>
          <p className="font-display text-2xl italic leading-snug text-accent md:text-3xl">{current.result}</p>
          <p className="mt-4 leading-relaxed text-text-secondary">{current.detail}</p>
          <p className="mono-label mb-3 mt-8">Why it is built this way</p>
          <p className="leading-relaxed text-text-secondary">{current.decision}</p>
        </div>
      </article>

      <p className="mt-4 max-w-2xl text-xs leading-relaxed text-text-muted">
        Synthetic examples with recorded validator and integration test results. This walkthrough
        makes no model calls and writes no tasks or calendar events.
      </p>

      <section className="mt-16 grid grid-cols-1 gap-x-10 gap-y-4 border-t border-ink pt-8 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <h2 className="text-2xl font-medium leading-tight md:text-3xl">The checks behind it</h2>
          <p className="mt-3 text-sm leading-relaxed text-text-secondary">
            {evidence.passed} checks passed on 11 October 2026. {evidence.scope}
          </p>
          <a href="/evidence/task-service-checks.json" className="link mt-2 inline-block py-3 text-sm font-medium">
            Open the recorded results
          </a>
        </div>
        <ul className="lg:col-span-7">
          {evidence.checks.map((check) => (
            <li
              key={check}
              className="border-b border-border-subtle py-2.5 text-sm text-text-secondary first-letter:uppercase"
            >
              {check}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
