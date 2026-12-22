/*
 * One hundred dots that rearrange for each piece of work. Every dot stands for something real:
 * a lead, three support emails, a person or an issue. Positions are in a 400 by 300 box.
 */
export type SceneId = 'lead-research' | 'support-routing' | 'platform-rebuild' | 'magazine';
export type Phase = 'before' | 'after';
export type Tone = 'open' | 'done' | 'person' | 'hidden';

export interface Dot {
  x: number;
  y: number;
  tone: Tone;
  /** Diameter of a round dot, or width and height of a page. */
  size?: number;
  w?: number;
  h?: number;
}

export const DOTS = 100;
export const BOX = { w: 400, h: 300 };

/** Repeatable scatter, so server and browser draw the same picture. */
function noise(i: number, salt: number) {
  const v = Math.sin(i * 127.1 + salt * 311.7) * 43758.5453;
  return v - Math.floor(v);
}

const hidden = (x = 200, y = 150): Dot => ({ x, y, tone: 'hidden' });

function grid(i: number, cols: number, rows: number, gap: number, cx = 200, cy = 150) {
  const col = i % cols;
  const row = Math.floor(i / cols);
  return { x: cx + (col - (cols - 1) / 2) * gap, y: cy + (row - (rows - 1) / 2) * gap };
}

function leads(i: number, phase: Phase): Dot {
  if (i >= 50) return hidden();
  if (phase === 'after') return { ...grid(i, 10, 5, 37.5), tone: 'done', size: 27 };
  // A heap: wide at the bottom, narrow at the top.
  const level = Math.sqrt(noise(i, 1));
  return {
    x: 200 + (noise(i, 2) - 0.5) * 330 * level,
    y: 40 + level * 230 - noise(i, 3) * 24,
    tone: 'open',
    size: 19,
  };
}

function support(i: number, phase: Phase): Dot {
  if (phase === 'before') {
    // One queue that snakes through the box.
    const row = Math.floor(i / 20);
    const col = i % 20;
    return { x: 30 + (row % 2 === 0 ? col : 19 - col) * 17.9, y: 50 + row * 50, tone: 'open' };
  }
  if (i % 10 === 9) return { x: 200 + ((i - 9) / 10 - 4.5) * 24, y: 268, tone: 'person', size: 17 };
  const n = i - Math.floor(i / 10);
  const desk = n % 5;
  const place = grid(Math.floor(n / 5), 3, 6, 21, 48 + desk * 76, 108);
  return { x: place.x, y: 20 + Math.floor(n / 15) * 36, tone: 'done', size: 17 };
}

const corners = [
  { x: 72, y: 78 },
  { x: 328, y: 72 },
  { x: 200, y: 150 },
  { x: 70, y: 228 },
  { x: 330, y: 226 },
];

function rebuild(i: number, phase: Phase): Dot {
  if (i >= 75) return hidden();
  if (phase === 'after') return { ...grid(i, 15, 5, 26), y: 150 + (Math.floor(i / 15) - 2) * 40, tone: 'done', size: 20 };
  // Five departments, five ways of standing: ring, stairs, block, line, cloud.
  const dept = i % 5;
  const n = Math.floor(i / 5);
  const { x, y } = corners[dept];
  if (dept === 0) {
    const a = (n / 15) * Math.PI * 2;
    return { x: x + Math.cos(a) * 46, y: y + Math.sin(a) * 46, tone: 'open' };
  }
  if (dept === 1) return { x: x - 45 + (n % 5) * 21, y: y - 30 + (n % 5) * 9 + Math.floor(n / 5) * 22, tone: 'open' };
  if (dept === 2) return { ...grid(n, 5, 3, 17, x, y), tone: 'open' };
  if (dept === 3) return { x: x - 45 + Math.floor(n / 8) * 90, y: y - 48 + (n % 8) * 14, tone: 'open' };
  return { x: x + (noise(i, 6) - 0.5) * 104, y: y + (noise(i, 7) - 0.5) * 96, tone: 'open' };
}

function magazine(i: number, phase: Phase): Dot {
  if (phase === 'before') {
    return { x: 24 + noise(i, 8) * 352, y: 24 + noise(i, 9) * 252, tone: 'open' };
  }
  const page = i % 30;
  const col = page % 10;
  const row = Math.floor(page / 10);
  const spot = { x: 30 + col * 37.8, y: 78 + row * 72 };
  return i < 30 ? { ...spot, tone: 'done', w: 31, h: 44 } : hidden(spot.x, spot.y);
}

const scenes: Record<SceneId, (i: number, phase: Phase) => Dot> = {
  'lead-research': leads,
  'support-routing': support,
  'platform-rebuild': rebuild,
  magazine,
};

export function layout(scene: SceneId, phase: Phase): Dot[] {
  return Array.from({ length: DOTS }, (_, i) => scenes[scene](i, phase));
}
