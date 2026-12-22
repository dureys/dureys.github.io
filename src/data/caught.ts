/*
 * Real answers from a local model (Qwen 3.5, 9B), measured on 22 December 2026 on my laptop.
 * The sales figures are invented. The sentences are word for word what the model wrote when it got
 * all twelve figures at once. 12 reports, 6 cities each: 9 of 72 lines wrong, in 6 of 12 reports.
 * With one city per job: 2 of 72 wrong, both a wrong number, never a rise called a fall.
 */
export interface Line {
  city: string;
  nov: number;
  dec: number;
  text: string;
}

export const reports: Line[][] = [
  [
    { city: 'Dublin', nov: 563, dec: 488, text: 'Dublin: fewer orders in December than November by 75.' },
    { city: 'Milan', nov: 815, dec: 734, text: 'Milan: more orders in December than November by 79.' },
    { city: 'Vienna', nov: 545, dec: 579, text: 'Vienna: more orders in December than November by 34.' },
    { city: 'Turin', nov: 706, dec: 632, text: 'Turin: fewer orders in December than November by 74.' },
    { city: 'Oslo', nov: 887, dec: 795, text: 'Oslo: fewer orders in December than November by 92.' },
    { city: 'Berlin', nov: 251, dec: 227, text: 'Berlin: fewer orders in December than November by 24.' },
  ],
  [
    { city: 'Prague', nov: 513, dec: 598, text: 'Prague: December brought more orders than November by 85.' },
    { city: 'Turin', nov: 292, dec: 370, text: 'Turin: December brought fewer orders than November by 78.' },
    { city: 'Dublin', nov: 662, dec: 755, text: 'Dublin: December brought more orders than November by 93.' },
    { city: 'Warsaw', nov: 663, dec: 691, text: 'Warsaw: December brought more orders than November by 28.' },
    { city: 'Berlin', nov: 331, dec: 421, text: 'Berlin: December brought fewer orders than November by 110.' },
    { city: 'Madrid', nov: 325, dec: 358, text: 'Madrid: December brought more orders than November by 33.' },
  ],
  [
    { city: 'Vienna', nov: 376, dec: 441, text: 'Vienna: December brought fewer orders than November by 35.' },
    { city: 'Lisbon', nov: 440, dec: 381, text: 'Lisbon: December brought fewer orders than November by 59.' },
    { city: 'Prague', nov: 732, dec: 696, text: 'Prague: December brought fewer orders than November by 36.' },
    { city: 'Oslo', nov: 494, dec: 516, text: 'Oslo: December brought more orders than November by 22.' },
    { city: 'Lyon', nov: 851, dec: 790, text: 'Lyon: December brought fewer orders than November by 61.' },
    { city: 'Madrid', nov: 238, dec: 158, text: 'Madrid: December brought fewer orders than November by 80.' },
  ],
];

/** The check: does the sentence say what the two figures say? Plain code, no model. */
export function holds({ nov, dec, text }: Line): boolean {
  const saysMore = /\bmore\b/.test(text);
  const saysBy = Number(text.match(/by (\d+)/)?.[1]);
  return saysMore === dec > nov && saysBy === Math.abs(dec - nov);
}
