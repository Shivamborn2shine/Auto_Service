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
    good: [`Good experience at ${N}.`, `Had a good visit to ${N}.`, `Satisfied with ${N}.`, `A good experience overall at ${N}.`, `Happy with my visit to ${N}.`,
      `Nice experience at ${N}.`, `Pleasant visit to ${N}.`, `Visited ${N} recently — good experience.`, `All good at ${N}.`, `${N} was a good stop for my bike.`, `Good visit to ${N} on Gandhi Road.`, `Smooth visit to ${N}.`],
    mixed: [`My visit to ${N} was a bit mixed.`, `Some things went well at ${N}, some could be better.`],
    meh: [`My visit to ${N} didn’t quite meet my expectations.`, `Honestly, ${N} wasn’t at its best this time.`],
    none: [`Visited ${N} recently.`, `Went to ${N}.`],
  },
  hinglish: {
    loved: [`${N} ka experience ekdum zabardast raha!`, `${N} ne bahut badhiya kaam kiya!`],
    good: [`${N} ka experience achha raha.`, `${N} se kaafi satisfied hoon.`, `${N} pe achha experience raha.`, `${N} visit kiya, achha laga.`, `${N} ka visit badhiya raha.`,
      `Achha experience raha ${N} pe.`, `Overall ${N} achha laga.`, `${N} gaya tha, experience achha tha.`, `${N} pe sab achha raha.`, `Bike le ke ${N} gaya tha, achha raha.`],
    mixed: [`${N} ka experience thoda mixed raha.`, `${N} pe kuch cheezein badhiya thi, kuch better ho sakti thi.`],
    meh: [`${N} ka experience is baar utna achha nahi raha.`, `Honestly, ${N} se thodi zyada umeed thi.`],
    none: [`Recently ${N} gaya tha.`, `${N} visit kiya.`],
  },
  hi: {
    loved: [`${N} का अनुभव शानदार रहा!`, `${N} ने बहुत बढ़िया काम किया!`],
    good: [`${N} का अनुभव अच्छा रहा।`, `${N} से संतुष्ट हूँ।`, `${N} पर अच्छा अनुभव रहा।`, `${N} जाना अच्छा रहा।`, `${N} में अच्छा अनुभव हुआ।`,
      `कुल मिलाकर ${N} अच्छा लगा।`, `हाल ही में ${N} गया/गई, अच्छा अनुभव रहा।`, `${N} की विज़िट अच्छी रही।`],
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

/* ---------- "what you got done" only (the two-screen flow) ---------- */
/** Different but equivalent ways to name each kind of work — never adds a product or claim. */
const CAT_SAY: Record<CatId, Record<Lang, string[]>> = {
  lighting: { en: ['lighting', 'lighting work', 'some lighting work', 'the lighting'], hinglish: ['lighting', 'lighting ka kaam', 'lights'], hi: ['लाइटिंग', 'लाइट'] },
  protection: { en: ['protection', 'protection accessories', 'some protection work'], hinglish: ['protection', 'protection accessories', 'guard wagairah'], hi: ['सुरक्षा', 'सुरक्षा एक्सेसरीज़'] },
  handlebar: { en: ['handlebar', 'handlebar accessories', 'handlebar work'], hinglish: ['handlebar', 'handlebar accessories'], hi: ['हैंडलबार', 'हैंडलबार एक्सेसरीज़'] },
  comfort: { en: ['comfort', 'comfort accessories', 'some comfort upgrades'], hinglish: ['comfort', 'comfort accessories'], hi: ['आराम', 'आराम की एक्सेसरीज़'] },
  maintenance: { en: ['maintenance', 'maintenance work', 'routine maintenance'], hinglish: ['maintenance', 'maintenance ka kaam'], hi: ['मेंटेनेंस', 'रख-रखाव'] },
  repair: { en: ['repair & servicing', 'servicing', 'a repair and service', 'service and repair work'], hinglish: ['repair-servicing', 'servicing', 'service-repair'], hi: ['रिपेयर-सर्विसिंग', 'सर्विसिंग', 'रिपेयर'] },
  custom: { en: ['customization', 'customization work', 'some customization'], hinglish: ['customization', 'customization ka kaam'], hi: ['कस्टमाइज़ेशन'] },
  spares: { en: ['spare parts', 'spares', 'a spare part'], hinglish: ['spare parts', 'spares'], hi: ['स्पेयर पार्ट्स', 'पार्ट्स'] },
  smart: { en: ['smart accessories', 'a smart accessory'], hinglish: ['smart accessories', 'smart accessory'], hi: ['स्मार्ट एक्सेसरीज़'] },
};
const GOT_ONLY: Record<Lang, string[]> = {
  en: ['Got {c} done here.', 'Went in for {c}.', 'Came here for {c}.', 'I came in for {c}.', 'Had {c} done.', 'Visited for {c}.', 'Stopped by for {c}.',
    'Needed {c} and came here.', 'Got my bike in for {c}.', 'Brought my bike here for {c}.', 'This time it was {c}.', 'Went for {c} this time.'],
  hinglish: ['{c} ka kaam karwaya.', '{c} ke liye gaya tha.', '{c} ke liye aaya tha.', 'Bike mein {c} ka kaam karwaya.', '{c} karwane gaya tha.',
    'Yahan se {c} ka kaam karwaya.', 'Meri bike ka {c} ka kaam yahan hua.', 'Is baar {c} ke liye gaya.'],
  hi: ['{c} का काम करवाया।', '{c} के लिए गया/गई।', 'यहाँ {c} का काम करवाया।', 'बाइक में {c} का काम करवाया।', '{c} के लिए आया/आई।', 'मेरी बाइक का {c} का काम यहाँ हुआ।', 'इस बार {c} के लिए गया/गई।'],
};
/** One sentence that names the shop and the work together (used instead of a separate opener). */
const GOT_WITH_NAME: Record<Lang, string[]> = {
  en: [`Got {c} done at ${N} — good experience.`, `Went to ${N} for {c} and it was a good experience.`, `Took my bike to ${N} for {c}; good visit.`, `Had {c} done at ${N}. Good experience.`, `Visited ${N} for {c} — all good.`],
  hinglish: [`${N} se {c} ka kaam karwaya, achha experience raha.`, `{c} ke liye ${N} gaya, achha laga.`, `${N} pe {c} karwaya, experience badhiya raha.`],
  hi: [`${N} से {c} का काम करवाया, अनुभव अच्छा रहा।`, `{c} के लिए ${N} गया/गई, अच्छा लगा।`, `${N} में {c} का काम करवाया, अच्छा रहा।`],
};
const WRAP: Record<Lang, string[]> = {
  en: ['Overall, a good experience.', 'Good experience overall.', 'All in all, satisfied.', 'Happy with the visit.', 'Satisfied overall.', 'A good visit overall.'],
  hinglish: ['Overall achha experience.', 'Kul milake satisfied hoon.', 'Overall khush hoon.', 'Overall achha raha.'],
  hi: ['कुल मिलाकर अच्छा अनुभव।', 'कुल मिलाकर संतुष्ट हूँ।', 'ओवरऑल ख़ुश हूँ।'],
};
const WHERE: Record<Lang, string[]> = {
  en: ['The shop is on Gandhi Road, near Tehsil Chowk.', 'You’ll find it at Tehsil Chowk on Gandhi Road, Dehradun.', 'It’s on Gandhi Road in Dehradun.'],
  hinglish: ['Shop Gandhi Road pe, Tehsil Chowk ke paas hai.', 'Tehsil Chowk, Gandhi Road pe hai.'],
  hi: ['दुकान गांधी रोड पर, तहसील चौक के पास है।', 'तहसील चौक, गांधी रोड, देहरादून में है।'],
};

/** True for the two-screen flow: only "what you got done", no chips, note or criticism. */
const gotOnly = (i: ReviewInput) => i.cats.length > 0 && !i.vehicle.trim() && !i.good.length && !i.bad.length && !i.highlights.length && !i.note.trim() && (i.mood === 'good' || i.mood === null);

function composeGotOnly(i: ReviewInput, r: () => number): string {
  const L = i.lang;
  const short = i.length === 'short';
  const phrases = shuffle(r, i.cats).slice(0, short ? 3 : 9).map((c) => pick(r, CAT_SAY[c]?.[L] ?? [tx(catById(c)!.name, L)]));
  const c = join(phrases, L);
  const s: string[] = [];
  const withName = r() < 0.3; // that sentence already says it was good, so no closing line after it
  if (withName) s.push(cap(pick(r, GOT_WITH_NAME[L]).replace('{c}', c)));
  else {
    const open = pick(r, OPEN[L].good), got = cap(pick(r, GOT_ONLY[L]).replace('{c}', c));
    s.push(...(r() < 0.25 ? [got, open] : [open, got]));
  }
  // never say the same thing twice: skip the location if it's already named, and any closing line that echoes the opener
  const said = () => s.join(' ');
  if (!short && !/gandhi|गांधी/i.test(said()) && r() < 0.7) s.push(pick(r, WHERE[L]));
  const SAME = /good (experience|visit)|achha (experience|raha)|satisfied|अच्छा अनुभव|संतुष्ट/i;
  const wraps = WRAP[L].filter((w) => !(SAME.test(w) && SAME.test(said())));
  if (!withName && wraps.length && r() < (short ? 0.35 : 0.75)) s.push(pick(r, wraps));
  return s.join(' ');
}

export function composeReview(i: ReviewInput, seed: number): string {
  const r = rng(seed * 9973 + 17);
  if (gotOnly(i)) return composeGotOnly(i, r);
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
