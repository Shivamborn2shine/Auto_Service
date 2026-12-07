import { business } from '../data/business';
import { catById, type CatId } from '../data/catalogue';
import { tx, type Lang } from '../data/types';
import { BAD, CLOSERS, GOOD, HIGHLIGHTS, type Chip, type Mood } from '../data/reviewChips';

export interface ReviewInput {
  vehicle: string; cats: CatId[]; mood: Mood | null; good: string[]; bad: string[]; highlights: string[];
  note: string; lang: Lang; length: 'short' | 'detailed';
}

export const hasSubstance = (i: ReviewInput) =>
  !!i.mood || i.good.length > 0 || i.bad.length > 0 || i.highlights.length > 0 || i.note.trim().split(/\s+/).filter(Boolean).length >= 3;

/** Small seeded PRNG so "Try another version" gives a different but deterministic draft. */
function rng(seed: number) {
  return () => { seed |= 0; seed = (seed + 0x6d2b79f5) | 0; let t = Math.imul(seed ^ (seed >>> 15), 1 | seed); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const pick = <T,>(r: () => number, a: T[]) => a[Math.floor(r() * a.length)];
const shuffle = <T,>(r: () => number, a: T[]) => { const b = [...a]; for (let i = b.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [b[i], b[j]] = [b[j], b[i]]; } return b; };
const cap = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);
const AND: Record<Lang, string> = { en: 'and', hi: 'और', hinglish: 'aur' };
const join = (parts: string[], lang: Lang) => parts.length <= 1 ? parts.join('') : `${parts.slice(0, -1).join(', ')} ${AND[lang]} ${parts[parts.length - 1]}`;
const end = (s: string, lang: Lang) => { const t = s.trim(); if (!t) return ''; return /[.!?।]$/.test(t) ? t : t + (lang === 'hi' ? '।' : '.'); };

const N = business.name;
const OPEN: Record<Lang, Record<Mood | 'none', string[]>> = {
  en: {
    loved: [`Really happy with ${N}!`, `${N} did a great job.`, `Great experience at ${N}.`],
    good: [`Good experience at ${N}.`, `Had a good visit to ${N}.`, `Satisfied with ${N}.`],
    mixed: [`My visit to ${N} was a bit mixed.`, `Some things went well at ${N}, some could be better.`],
    meh: [`My visit to ${N} didn’t quite meet my expectations.`, `Honestly, ${N} wasn’t at its best this time.`],
    none: [`Visited ${N} recently.`, `Went to ${N}.`],
  },
  hinglish: {
    loved: [`${N} ka experience ekdum zabardast raha!`, `${N} ne bahut badhiya kaam kiya!`],
    good: [`${N} ka experience achha raha.`, `${N} se kaafi satisfied hoon.`],
    mixed: [`${N} ka experience thoda mixed raha.`, `${N} pe kuch cheezein badhiya thi, kuch better ho sakti thi.`],
    meh: [`${N} ka experience is baar utna achha nahi raha.`, `Honestly, ${N} se thodi zyada umeed thi.`],
    none: [`Recently ${N} gaya tha.`, `${N} visit kiya.`],
  },
  hi: {
    loved: [`${N} का अनुभव शानदार रहा!`, `${N} ने बहुत बढ़िया काम किया!`],
    good: [`${N} का अनुभव अच्छा रहा।`, `${N} से संतुष्ट हूँ।`],
    mixed: [`${N} का अनुभव मिला-जुला रहा।`, `${N} में कुछ चीज़ें बढ़िया थीं, कुछ बेहतर हो सकती थीं।`],
    meh: [`इस बार ${N} का अनुभव उम्मीद के मुताबिक नहीं रहा।`],
    none: [`हाल ही में ${N} गया/गई।`],
  },
};
const GOT: Record<Lang, string[]> = {
  en: ['Got {c} done{v}.', 'Went in for {c}{v}.'],
  hinglish: ['{v2}{c} ka kaam karwaya.', '{v2}{c} ke liye gaya tha.'],
  hi: ['{v2}{c} का काम करवाया।', '{v2}{c} के लिए गया/गई।'],
};
const ALSO: Record<Lang, string[]> = { en: ['Also, ', 'On top of that, ', 'Plus, '], hinglish: ['Aur haan, ', 'Saath hi, ', 'Plus, '], hi: ['साथ ही, ', 'इसके अलावा, '] };
const BUT: Record<Lang, string[]> = {
  en: ['That said, ', 'One thing to improve: ', 'On the downside, '],
  hinglish: ['Bas ek cheez — ', 'Thoda improvement chahiye: ', 'Lekin '],
  hi: ['हालाँकि, ', 'एक बात सुधारी जा सकती है: '],
};
const FIRST_GOOD: Record<Lang, string[]> = { en: ['', 'Honestly, '], hinglish: ['', 'Sach mein, '], hi: ['', 'सच में, '] };

const say = (r: () => number, c: Chip, lang: Lang) => pick(r, c.say[lang]?.length ? c.say[lang] : c.say.en);
const byIds = (list: Chip[], ids: string[]) => list.filter((c) => ids.includes(c.id));
const lowerFirst = (s: string, lang: Lang) => (lang === 'hi' ? s : s.charAt(0).toLowerCase() + s.slice(1));

export function composeReview(i: ReviewInput, seed: number): string {
  const r = rng(seed * 9973 + 17);
  const L = i.lang;
  const short = i.length === 'short';
  const s: string[] = [];
  const veh = i.vehicle.trim().slice(0, 40);

  s.push(pick(r, OPEN[L][i.mood ?? 'none']));

  const cats = i.cats.map((id) => catById(id)).filter(Boolean).map((c) => lowerFirst(tx(c!.name, L), L));
  if (cats.length) {
    s.push(pick(r, GOT[L]).replace('{c}', join(short ? cats.slice(0, 3) : cats, L))
      .replace('{v}', veh ? ` on my ${veh}` : '')
      .replace('{v2}', veh ? (L === 'hi' ? `अपनी ${veh} पर ` : `Apni ${veh} pe `) : ''));
    s[s.length - 1] = cap(s[s.length - 1]);
  } else if (veh) {
    s.push(L === 'en' ? `I ride a ${veh}.` : L === 'hi' ? `मेरे पास ${veh} है।` : `Meri ${veh} hai.`);
  }

  const hl = shuffle(r, byIds(Object.values(HIGHLIGHTS).flat(), i.highlights)).map((c) => say(r, c, L));
  const good = shuffle(r, byIds(GOOD, i.good)).map((c) => say(r, c, L));
  const bad = byIds(BAD, i.bad).map((c) => say(r, c, L));
  const closers = byIds(CLOSERS, i.good).map((c) => say(r, c, L));

  const hlUse = hl.slice(0, short ? 1 : 4);
  const goodUse = good.slice(0, short ? 2 : 6);
  if (hlUse.length) s.push(end(cap(pick(r, FIRST_GOOD[L]) + join(hlUse, L)), L));
  if (goodUse.length) {
    if (short || goodUse.length <= 3) s.push(end(cap((hlUse.length ? pick(r, ALSO[L]) : pick(r, FIRST_GOOD[L])) + join(goodUse, L)), L));
    else { s.push(end(cap(join(goodUse.slice(0, 3), L)), L)); s.push(end(pick(r, ALSO[L]) + join(goodUse.slice(3), L), L)); }
  }
  if (bad.length) s.push(end(pick(r, BUT[L]) + join(short ? bad.slice(0, 2) : bad, L), L));

  const note = i.note.trim().replace(/\s+/g, ' ');
  if (note) s.push(end(cap(note), /[\u0900-\u097F]/.test(note) ? 'hi' : 'en')); // punctuate in the note's own script

  if (closers.length) s.push(end(closers.join(L === 'en' ? ' and ' : ', '), L).replace(/ and ([A-Z])/, (_, c) => ' and ' + c.toLowerCase()));
  return s.join(' ');
}
