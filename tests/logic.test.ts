import { describe, expect, it } from 'vitest';
import { composeReview, hasSubstance, type ReviewInput } from '../src/lib/composeReview';
import { buildEnquiry, waLink } from '../src/lib/quote';
import { categories, items, itemById } from '../src/data/catalogue';
import { brands, ideasFor, vehicleLabel } from '../src/data/vehicles';
import { PARTS, SHOWCASE, STOCK, buildItems, isValidBuild } from '../src/data/build';
import { ALL_CHIPS, BAD } from '../src/data/reviewChips';
import { business, googleReviewUrl } from '../src/data/business';
import { androidIntent, iosAppUrl, hasDirectReview } from '../src/lib/googleReview';
import { dict, enDict } from '../src/i18n/strings';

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

describe('quote enquiry', () => {
  it('lists only what the rider picked, with no prices or fit promises', () => {
    const m = buildEnquiry({ vehicle: 'Bajaj Pulsar 150', itemIds: ['l-led-hl', 'p-crash', 'nope'], extras: ['horn check'], note: 'evening is best', photo: true, name: 'Aman', lang: 'en' });
    expect(m).toContain('Bajaj Pulsar 150'); expect(m).toContain('• LED headlight'); expect(m).toContain('• Crash guard'); expect(m).toContain('• horn check');
    expect(m).toContain('Name: Aman'); expect(m).toContain('evening is best'); expect(m).toMatch(/photo/i);
    expect(m).not.toMatch(/₹|nope/); expect(m).toMatch(/whether it fits/);
  });
  it('asks for suggestions when nothing is picked', () => {
    expect(buildEnquiry({ vehicle: '', itemIds: [], extras: [], note: '', photo: false, name: '', lang: 'hinglish' })).toContain('suggest');
  });
  it('builds WhatsApp links only for a plausible number', () => {
    expect(waLink('', 'hi')).toBeNull(); expect(waLink('12345', 'hi')).toBeNull();
    expect(waLink('+91 98765-43210', 'a b&c')).toBe('https://wa.me/919876543210?text=a%20b%26c');
  });
  it('uses the confirmed shop number for WhatsApp quotes', () => {
    expect(waLink(business.whatsapp, 'x')).toBe('https://wa.me/918445114082?text=x');
    expect(business.phone).toBe('+918445114082');
  });
});

describe('catalogue & vehicles', () => {
  it('has unique ids, every item in a real category, translations, and no prices', () => {
    expect(new Set(items.map((i) => i.id)).size).toBe(items.length);
    expect(items.every((i) => categories.some((c) => c.id === i.cat))).toBe(true);
    expect(categories.every((c) => items.some((i) => i.cat === c.id))).toBe(true);
    expect(items.every((i) => i.name.hi && i.name.hinglish)).toBe(true);
    expect(JSON.stringify(items)).not.toMatch(/₹|price\s*:/i);
    expect(business.sampleCatalogue).toBe(true);
  });
  it('covers the requested brands with unique model ids', () => {
    expect(brands.map((b) => b.name)).toEqual(['Royal Enfield', 'Hero', 'Honda', 'Bajaj', 'TVS', 'Yamaha', 'KTM', 'Suzuki', 'Other']);
    const ids = brands.flatMap((b) => b.models.map((m) => m.id));
    expect(new Set(ids).size).toBe(ids.length);
  });
  it('ideas cover every category exactly once per segment', () => {
    for (const v of [null, { brandId: 're', modelId: 're-classic-350' }, { brandId: 'honda', modelId: 'honda-activa' }, { brandId: 'other', custom: 'Jawa 42' }]) {
      const ideas = ideasFor(v);
      expect([...ideas].sort()).toEqual(categories.map((c) => c.id).sort());
    }
    expect(ideasFor({ brandId: 'honda', modelId: 'honda-activa' })[0]).toBe('comfort');
  });
  it('labels vehicles', () => {
    expect(vehicleLabel({ brandId: 're', modelId: 're-classic-350' })).toBe('Royal Enfield Classic 350');
    expect(vehicleLabel({ brandId: 'other', custom: ' Jawa 42 ' })).toBe('Jawa 42');
    expect(vehicleLabel({ brandId: 'ktm', custom: 'Duke 125' })).toBe('KTM Duke 125');
    expect(vehicleLabel({ brandId: 'zzz' })).toBe('');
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
