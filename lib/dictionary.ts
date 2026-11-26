import dictionaryJson from '@/data/dictionary.json';
import { daysSinceEpoch } from './daily';
import type { Phrase } from './data';

export type DictEntry = { id: string; cy: string; en: string; pr: string };

/**
 * The full "Complete Welsh" vocabulary list the class is working from — every
 * entry, in the book's own a-z order. Not hand-curated like the lessons (no
 * mnemonics, and the pronunciations are an auto-generated approximation, not
 * individually checked), but a faithful complete reference.
 */
export const DICTIONARY: DictEntry[] = dictionaryJson as DictEntry[];

export const DICTIONARY_LESSON_ID = 'dictionary';

export function toPhrase(e: DictEntry): Phrase {
  return { key: e.id, cy: e.cy, en: e.en, pr: e.pr, lessonId: DICTIONARY_LESSON_ID };
}

export const DICT_QUIZ_SIZE = 10;

/** A small, seeded PRNG (not Math.random) so this shuffle is identical for every visitor. */
function mulberry32(seed: number) {
  let s = seed;
  return function () {
    s |= 0;
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

// Fixed seed: this is NOT today's date, just a constant so the shuffled order
// never changes between visitors or sessions — only daysSinceEpoch() moves
// the window along it.
const DICT_SHUFFLE_SEED = 20260101;

let orderCache: number[] | null = null;
function shuffledOrder(): number[] {
  if (!orderCache) {
    const idx = DICTIONARY.map((_, i) => i);
    const rand = mulberry32(DICT_SHUFFLE_SEED);
    for (let i = idx.length - 1; i > 0; i--) {
      const j = Math.floor(rand() * (i + 1));
      [idx[i], idx[j]] = [idx[j], idx[i]];
    }
    orderCache = idx;
  }
  return orderCache;
}

/**
 * Today's set of dictionary words to quiz on — the same ten for every
 * visitor on the same calendar day, rotating through the whole dictionary
 * (about every three months) before it loops back round.
 */
export function todaysDictionaryWords(): DictEntry[] {
  const order = shuffledOrder();
  const n = DICTIONARY.length;
  const day = daysSinceEpoch();
  const start = day * DICT_QUIZ_SIZE;
  const picks: DictEntry[] = [];
  for (let i = 0; i < DICT_QUIZ_SIZE; i++) {
    const pos = (((start + i) % n) + n) % n;
    picks.push(DICTIONARY[order[pos]]);
  }
  return picks;
}
