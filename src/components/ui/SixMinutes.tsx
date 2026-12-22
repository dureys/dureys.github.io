'use client';
import { useEffect, useRef, useState } from 'react';

const DOCS = 601;
const COLS = 43;
const ROWS = Math.ceil(DOCS / COLS);
const RUN_MS = 6000;

/** 601 dots fill in six seconds: one second here was one minute on the machine. */
export function SixMinutes() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [count, setCount] = useState(DOCS);
  const [run, setRun] = useState(0);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    const ctx = el.getContext('2d');
    if (!ctx) return;
    const cell = 24;
    el.width = COLS * cell;
    el.height = ROWS * cell;

    const draw = (done: number) => {
      ctx.clearRect(0, 0, el.width, el.height);
      for (let i = 0; i < DOCS; i++) {
        ctx.beginPath();
        ctx.arc((i % COLS) * cell + cell / 2, Math.floor(i / COLS) * cell + cell / 2, 7.5, 0, Math.PI * 2);
        ctx.fillStyle = i < done ? '#f02a39' : '#d9d9d5';
        ctx.fill();
      }
    };

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      draw(DOCS);
      return;
    }
    draw(0);
    setCount(0);

    let frame = 0;
    const start = () => {
      const t0 = performance.now();
      const tick = (now: number) => {
        const done = Math.min(DOCS, Math.floor(((now - t0) / RUN_MS) * DOCS));
        draw(done);
        setCount(done);
        if (done < DOCS) frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const seen = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        seen.disconnect();
        start();
      },
      { threshold: 0.5 },
    );
    seen.observe(el);
    return () => {
      seen.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [run]);

  return (
    <figure>
      <canvas ref={canvas} role="img" aria-label="601 dots, one for each document" className="block h-auto w-full" />
      <figcaption className="mt-5 flex flex-wrap items-baseline justify-between gap-x-8 gap-y-2">
        <span className="text-xl font-medium leading-snug">
          <span className="inline-block min-w-[2.6rem] tabular-nums">{count}</span> documents summarised in
          six minutes by one desktop computer. No API cost, and no data left the machine.
        </span>
        <button
          type="button"
          onClick={() => setRun(run + 1)}
          className="link min-h-[44px] cursor-pointer text-sm font-medium"
        >
          Play it again, one second is one minute
        </button>
      </figcaption>
    </figure>
  );
}
