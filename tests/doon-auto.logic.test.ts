import { describe, expect, it } from 'vitest';
import { composeReview, hasSubstance, type ReviewInput } from '../merchants/doon-auto/lib/composeReview';
import { askLink, askText, waLink } from '../merchants/doon-auto/lib/quote';
import { categories, items, itemById } from '../merchants/doon-auto/data/catalogue';
import { PARTS, SHOWCASE, STOCK, buildItems, isValidBuild } from '../merchants/doon-auto/data/build';
import { ALL_CHIPS, BAD } from '../merchants/doon-auto/data/reviewChips';
import { business, googleReviewUrl } from '../merchants/doon-auto/data/business';
import { androidIntent, googleAppIntent, iosAppUrl, hasDirectReview, searchTarget } from '../merchants/doon-auto/lib/googleReview';
import { dict, enDict } from '../merchants/doon-auto/i18n/strings';

const base: ReviewInput = { vehicle: '', cats: [], mood: null, good: [], bad: [], highlights: [], note: '', lang: 'en', length: 'short' };

describe('review composer', () => {
  it('refuses to draft from nothing', () => { expect(hasSubstance(base)).toBe(false); expect(hasSubstance({ ...base, cats: ['lighting'] })).toBe(false); });
  it('keeps negatives in a negative review', () => {
    const r = composeReview({ ...base, mood: 'meh', bad: ['wait', 'pricey'] }, 1);
    expect(r).toMatch(/wait|longer/); expect(r).toMatch(/pricey|lower/);
    expect(r).not.toMatch(/great job|recommend|come back|happy/i);
  });
  it('never adds intent to return or recommendation unless chosen', () => {
    for (let s = 0; s < 40; s++) expect(composeReview({ ...base, mood: 'loved', good: ['advice', 'neat'], cats: ['custom'] }, s)).not.toMatch(/come back|recommend|be back/i);
    expect(composeReview({ ...base, mood: 'loved', good: ['comeback'] }, 3)).toMatch(/come back|be back/i);
  });
  it('never claims fitment or prices on its own', () => {
    for (let s = 0; s < 40; s++) expect(composeReview({ ...base, mood: 'loved', good: ['genuine', 'value'], cats: ['lighting', 'protection'], vehicle: 'KTM Duke 390' }, s)).not.toMatch(/fits perfectly|compatible|₹|rs\.?\s?\d/i);
  });
  it('mentions the vehicle and the work done', () => {
    const r = composeReview({ ...base, mood: 'good', cats: ['lighting'], vehicle: 'Royal Enfield Classic 350' }, 2);
    expect(r).toContain('Royal Enfield Classic 350'); expect(r.toLowerCase()).toContain('lighting');
  });
  it('regenerate yields variety', () => {
    const i = { ...base, mood: 'loved' as const, good: ['advice', 'quick', 'friendly', 'value'], cats: ['repair' as const], highlights: ['h-fixed'] };
    expect(new Set(Array.from({ length: 8 }, (_, s) => composeReview(i, s))).size).toBeGreaterThan(3);
  });
  it('writes hinglish and hindi', () => {
    expect(composeReview({ ...base, mood: 'good', good: ['quick'], lang: 'hinglish' }, 2)).toMatch(/gaya|raha|laga|hoon/);
    expect(composeReview({ ...base, mood: 'good', good: ['quick'], lang: 'hi' }, 2)).toMatch(/[ऀ-ॿ]/);
  });
  it('includes the rider note verbatim', () => {
    expect(composeReview({ ...base, note: 'got it ready for a chakrata ride' }, 1)).toContain('Got it ready for a chakrata ride.');
    expect(composeReview({ ...base, note: 'got it ready for a chakrata ride', lang: 'hi' }, 1)).toContain('Got it ready for a chakrata ride.');
    expect(composeReview({ ...base, note: 'बहुत बढ़िया काम', lang: 'en' }, 1)).toContain('बहुत बढ़िया काम।');
  });
  it('every chip says something in every language', () => {
    for (const c of ALL_CHIPS) for (const l of ['en', 'hi', 'hinglish'] as const) { expect(c.say[l].length).toBeGreaterThan(0); expect(c.label[l]).toBeTruthy(); }
  });
});

describe('WhatsApp ask', () => {
  it('asks a plain question about one item, with no prices or fit promises', () => {
    const m = askText('en', 'p-crash');
    expect(m).toContain('do you have Crash guard?'); expect(m).toMatch(/whether it fits/); expect(m).not.toMatch(/₹/);
    expect(askText('hi', 'p-crash')).toMatch(/[ऀ-ॿ]/);
    expect(askText('hinglish')).toContain('poochna');
  });
  it('builds WhatsApp links only for a plausible number', () => {
    expect(waLink('', 'hi')).toBeNull(); expect(waLink('12345', 'hi')).toBeNull();
    expect(waLink('+91 98765-43210', 'a b&c')).toBe('https://wa.me/919876543210?text=a%20b%26c');
  });
  it('uses the confirmed shop number', () => {
    expect(askLink('en')).toBe(`https://wa.me/918445114082?text=${encodeURIComponent(askText('en'))}`);
    expect(business.phone).toBe('+918445114082');
  });
});

describe('catalogue', () => {
  it('has unique ids, every item in a real category, translations, and no prices', () => {
    expect(new Set(items.map((i) => i.id)).size).toBe(items.length);
    expect(items.every((i) => categories.some((c) => c.id === i.cat))).toBe(true);
    expect(categories.every((c) => items.some((i) => i.cat === c.id))).toBe(true);
    expect(items.every((i) => i.name.hi && i.name.hinglish)).toBe(true);
    expect(JSON.stringify(items)).not.toMatch(/₹|price\s*:/i);
    expect(business.sampleCatalogue).toBe(true);
  });
});

describe('build your ride', () => {
  it('stock build has no parts; showcase maps to real catalogue items', () => {
    expect(buildItems(STOCK)).toEqual([]);
    const s = buildItems(SHOWCASE);
    expect(s.length).toBe(5); expect(s.every((id) => !!itemById(id))).toBe(true);
  });
  it('every option item exists and validation rejects junk', () => {
    expect(PARTS.flatMap((p) => p.opts).filter((o) => o.item).every((o) => !!itemById(o.item!))).toBe(true);
    expect(isValidBuild(STOCK)).toBe(true); expect(isValidBuild({ ...STOCK, seat: 'throne' })).toBe(false); expect(isValidBuild(null)).toBe(false);
  });
});

describe('google review handoff', () => {
  it('opens the verified listing and the direct write-review dialog', () => {
    expect(googleReviewUrl()).toBe('https://search.google.com/local/writereview?placeid=ChIJQ1pjh4wpCTkRFH5eRFidp7k');
    expect(hasDirectReview()).toBe(true);
    const a = androidIntent();
    expect(a.startsWith('intent://www.google.com/maps?cid=13377834220557073940#Intent;')).toBe(true);
    expect(a).toContain('package=com.google.android.apps.maps');
    expect(a).toContain(`S.browser_fallback_url=${encodeURIComponent(googleReviewUrl())}`);
    expect(a.endsWith(';end')).toBe(true);
    expect(iosAppUrl()).toBe('comgooglemapsurl://www.google.com/maps?cid=13377834220557073940');
    expect(business.directionsUrl).toContain('destination_place_id=ChIJQ1pjh4wpCTkRFH5eRFidp7k');
    // Google Search's review box is the primary path (most riders are signed in there)
    expect(searchTarget()).toBe(googleReviewUrl());
    expect(new URL(searchTarget()).hostname).toBe('search.google.com');
    // Android: the Google app, falling back to the browser review box
    const g = googleAppIntent();
    expect(g.startsWith('intent://www.google.com/search?q=Doon%20Auto%20Service%20Gandhi%20Road%20Dehradun#Intent;scheme=https;')).toBe(true);
    expect(g).toContain('package=com.google.android.googlequicksearchbox');
    expect(g).toContain(`S.browser_fallback_url=${encodeURIComponent(googleReviewUrl())}`);
    expect(g.endsWith(';end')).toBe(true);
  });
});

describe('i18n', () => {
  it('hindi covers every key; hinglish/hi never introduce unknown keys', () => {
    const keys = Object.keys(enDict);
    expect(keys.filter((k) => !(k in dict.hi))).toEqual([]);
    for (const l of ['hi', 'hinglish'] as const) expect(Object.keys(dict[l]).filter((k) => !keys.includes(k))).toEqual([]);
  });
  it('bad chips never sound positive', () => { for (const c of BAD) expect(c.say.en.join(' ')).not.toMatch(/great|amazing|loved/i); });
});

import { fingerprint } from '../merchants/doon-auto/lib/reviewMemory';
import { uniqueLocal } from '../merchants/doon-auto/lib/reviewApi';
describe('two-screen review variety', () => {
  const got = (cats: ReviewInput['cats'], lang: ReviewInput['lang'] = 'en', length: ReviewInput['length'] = 'short'): ReviewInput =>
    ({ ...base, cats, mood: 'good', lang, length });
  it('gives many different wordings for the very same picks', () => {
    for (const lang of ['en', 'hinglish', 'hi'] as const) {
      const texts = Array.from({ length: 300 }, (_, s) => composeReview(got(['repair'], lang), s));
      expect(new Set(texts.map(fingerprint)).size).toBeGreaterThan(lang === 'en' ? 200 : 120);
    }
  });
  it('always names the work and the shop, never invents praise, prices or intent', () => {
    for (let s = 0; s < 200; s++) {
      const t = composeReview(got(['lighting', 'repair'], 'en', s % 2 ? 'short' : 'detailed'), s);
      expect(t).toContain('Doon Auto Service'); expect(t).toMatch(/light/i); expect(t).toMatch(/servic|repair/i);
      expect(t).not.toMatch(/come back|recommend|₹|cheap|best|amazing|fits/i);
      expect(t.match(/good (experience|visit)/gi)?.length ?? 0).toBeLessThan(2);
    }
  });
  it('never returns a wording that was already used', () => {
    const input = got(['lighting']);
    const taken = new Set<string>();
    for (let n = 0; n < 150; n++) {
      const { text } = uniqueLocal(input, 42, (t) => taken.has(fingerprint(t)));
      expect(taken.has(fingerprint(text))).toBe(false);
      taken.add(fingerprint(text));
    }
    expect(taken.size).toBe(150);
  });
  it('fingerprints ignore case, spacing and punctuation', () => {
    expect(fingerprint('Good experience at Doon Auto Service.')).toBe(fingerprint('good  experience at doon auto service!'));
    expect(fingerprint('Got lighting done.')).not.toBe(fingerprint('Got servicing done.'));
  });
});
