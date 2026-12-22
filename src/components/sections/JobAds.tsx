'use client';
import { useEffect, useRef } from 'react';

/*
 * Counted in my job finder on 22 December 2026: 41,267 different ads from 191 job boards and feeds,
 * naming about 4,800 companies, since 9 November. The positions are the real ones, in the order the ads were found.
 */
const ADS = 41267;
const YES = [
  4219, 16932, 16955, 16956, 18441, 19868, 24620, 31054, 34128, 34655, 35502, 35948, 35952, 36918, 38094,
  38709, 38752, 39470,
];

export function JobAds() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current;
    if (!el) return;
    let width = 0;
    const draw = () => {
      const w = el.clientWidth;
      const ctx = el.getContext('2d');
      if (!ctx || w === width) return;
      width = w;
      const cols = Math.floor(w / Math.sqrt((w * (w < 700 ? 560 : 440)) / ADS));
      const step = w / cols;
      const h = Math.ceil(ADS / cols) * step;
      const dpr = Math.max(2, window.devicePixelRatio || 1);
      el.width = w * dpr;
      el.height = h * dpr;
      el.style.height = `${h}px`;
      ctx.scale(dpr, dpr);
      ctx.fillStyle = '#b9b9b4';
      for (let i = 0; i < ADS; i++) {
        ctx.fillRect((i % cols) * step, Math.floor(i / cols) * step, step * 0.55, step * 0.55);
      }
      const r = w < 700 ? 5 : 7;
      for (const i of YES) {
        const x = Math.min(w - r - 3, Math.max(r + 3, (i % cols) * step));
        const y = Math.min(h - r - 3, Math.floor(i / cols) * step);
        ctx.beginPath();
        ctx.arc(x, y, r + 3, 0, Math.PI * 2);
        ctx.fillStyle = '#ffffff';
        ctx.fill();
        ctx.beginPath();
        ctx.arc(x, y, r, 0, Math.PI * 2);
        ctx.fillStyle = '#f02a39';
        ctx.fill();
      }
    };
    draw();
    const resized = new ResizeObserver(draw);
    resized.observe(el);
    return () => resized.disconnect();
  }, []);

  return (
    <section id="jobads" aria-labelledby="jobads-title" className="wrap pt-20 md:pt-32">
      <h2 id="jobads-title" className="display max-w-5xl text-[clamp(2.7rem,6.6vw,6rem)]">
        My job finder went through 41,267 ads. It said yes to 18.
      </h2>
      <p className="mb-10 mt-6 max-w-3xl text-xl leading-relaxed text-text-secondary">
        Each dot is one job ad, from more than 4,000 companies since November. Code drops what cannot fit. A local AI
        model reads about 240 of them closely and has to give its reason. The red dots are the 18. It is
        strict, and sometimes wrong. If you are a grey dot, write to me anyway.
      </p>
      <canvas
        ref={canvas}
        role="img"
        aria-label="41,267 grey dots, one for each job ad, with 18 red ones"
        className="block w-full"
      />
      <p className="mt-5 text-sm leading-relaxed text-text-muted">
        Counted on 22 December 2026. It never applies on its own. That part stays with me.
      </p>
    </section>
  );
}
