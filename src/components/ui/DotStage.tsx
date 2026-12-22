'use client';
import { useEffect, useRef, useState } from 'react';
import { BOX, layout, type Phase } from '@/lib/dots';
import type { WorkItem } from '@/data/work';

const SIZE = 13;

const tones = {
  open: { fill: 'transparent', stroke: '#8d8d88', opacity: 1 },
  done: { fill: '#f02a39', stroke: '#f02a39', opacity: 1 },
  person: { fill: '#ffffff', stroke: '#ffffff', opacity: 1 },
  hidden: { fill: '#f02a39', stroke: '#f02a39', opacity: 0 },
};

/** Shows the "before" picture for a moment and then lets the dots move to "after". */
export function DotStage({ item, className = '' }: { item: WorkItem; className?: string }) {
  const [phase, setPhase] = useState<Phase>('after');
  const box = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = box.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    setPhase('before');
    let timer: ReturnType<typeof setTimeout>;
    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        timer = setTimeout(() => setPhase('after'), 1500);
      },
      { threshold: 0.6 },
    );
    seen.observe(el);
    return () => {
      seen.disconnect();
      clearTimeout(timer);
    };
  }, [item.id]);

  return (
    <div ref={box} className={`flex flex-col bg-ink text-white ${className}`}>
      <div className="flex items-start justify-between gap-6 p-5 md:p-8">
        <p aria-live="polite" className="min-h-[5.2rem] max-w-md text-xl font-medium leading-snug md:text-2xl lg:min-h-[4.6rem]">
          {item[phase]}
        </p>
        <div role="group" aria-label="Show the state before or after" className="flex shrink-0 border border-white/40 text-sm font-medium">
          {(['before', 'after'] as const).map((p) => (
            <button
              key={p}
              type="button"
              aria-pressed={phase === p}
              onClick={() => setPhase(p)}
              className={`min-h-[44px] cursor-pointer px-3.5 capitalize transition-colors duration-200 ${
                phase === p ? 'bg-white text-ink' : 'hover:bg-white/15'
              }`}
            >
              {p}
            </button>
          ))}
        </div>
      </div>
      <svg viewBox={`0 0 ${BOX.w} ${BOX.h}`} aria-hidden="true" className="min-h-0 w-full flex-1 px-3 md:px-6">
        {layout(item.id, phase).map((d, i) => {
          const w = d.w ?? d.size ?? SIZE;
          const h = d.h ?? d.size ?? SIZE;
          return (
            <rect
              key={i}
              className="dot"
              style={{
                ...tones[d.tone],
                width: `${w}px`,
                height: `${h}px`,
                rx: d.w ? '1px' : `${w / 2}px`,
                transform: `translate(${(d.x - w / 2).toFixed(2)}px, ${(d.y - h / 2).toFixed(2)}px)`,
                transitionDelay: `${(i % 25) * 14}ms`,
              }}
            />
          );
        })}
      </svg>
      <p className="p-5 pt-3 text-sm text-white/70 md:px-8 md:pb-7">{item.key}</p>
    </div>
  );
}
