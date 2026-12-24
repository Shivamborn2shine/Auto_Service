import type { Tx } from './types';

/** Build Your Ride options. Each non-stock option maps to a catalogue item so it can go into a quote. */
export type Part = 'headlight' | 'mirror' | 'seat' | 'guard' | 'style';
export interface Opt { id: string; name: Tx; item?: string }
const t = (en: string, hi: string, hinglish = en): Tx => ({ en, hi, hinglish });

export const PARTS: { id: Part; name: Tx; opts: Opt[] }[] = [
  { id: 'headlight', name: t('Headlight', 'हेडलाइट'), opts: [
    { id: 'stock', name: t('Stock', 'स्टॉक') },
    { id: 'projector', name: t('LED projector', 'LED प्रोजेक्टर'), item: 'l-projector' },
    { id: 'retro', name: t('Retro round', 'रेट्रो गोल'), item: 'l-retro' },
  ] },
  { id: 'mirror', name: t('Mirrors', 'मिरर'), opts: [
    { id: 'stock', name: t('Stock', 'स्टॉक') },
    { id: 'barend', name: t('Bar-end', 'बार-एंड'), item: 'h-mirror-bar' },
    { id: 'round', name: t('Round retro', 'गोल रेट्रो'), item: 'h-mirror-round' },
  ] },
  { id: 'seat', name: t('Seat', 'सीट'), opts: [
    { id: 'stock', name: t('Stock', 'स्टॉक') },
    { id: 'touring', name: t('Touring + backrest', 'टूरिंग + बैकरेस्ट'), item: 'c-seat-touring' },
    { id: 'split', name: t('Split café', 'स्प्लिट कैफ़े'), item: 'c-seat-split' },
  ] },
  { id: 'guard', name: t('Guard', 'गार्ड'), opts: [
    { id: 'none', name: t('None', 'कोई नहीं') },
    { id: 'crash', name: t('Crash guard', 'क्रैश गार्ड'), item: 'p-crash' },
    { id: 'sump', name: t('Sump guard', 'संप गार्ड'), item: 'p-sump' },
  ] },
  { id: 'style', name: t('Styling', 'स्टाइलिंग'), opts: [
    { id: 'stock', name: t('Stock paint', 'स्टॉक पेंट') },
    { id: 'stripes', name: t('Racing stripes', 'रेसिंग स्ट्राइप'), item: 'x-stripes' },
    { id: 'wrap', name: t('Matte wrap', 'मैट रैप'), item: 'x-wrap' },
  ] },
];

export const PAINTS = [
  { id: 'black', hex: '#1E2024', name: t('Carbon black', 'कार्बन ब्लैक') },
  { id: 'orange', hex: '#FF5C00', name: t('Racing orange', 'रेसिंग ऑरेंज') },
  { id: 'silver', hex: '#AEB4BB', name: t('Metallic silver', 'मेटैलिक सिल्वर') },
  { id: 'green', hex: '#3E5A45', name: t('Army green', 'आर्मी ग्रीन') },
  { id: 'red', hex: '#B3261E', name: t('Rosso red', 'रोसो रेड') },
] as const;

export type Build = Record<Part, string> & { paint: string };
export const STOCK: Build = { headlight: 'stock', mirror: 'stock', seat: 'stock', guard: 'none', style: 'stock', paint: 'black' };
export const SHOWCASE: Build = { headlight: 'projector', mirror: 'barend', seat: 'split', guard: 'crash', style: 'stripes', paint: 'orange' };

export const optOf = (part: Part, id: string) => PARTS.find((p) => p.id === part)?.opts.find((o) => o.id === id);
export const buildItems = (b: Build): string[] => PARTS.map((p) => optOf(p.id, b[p.id])?.item).filter((x): x is string => !!x);
export const isValidBuild = (b: unknown): b is Build =>
  !!b && typeof b === 'object' && PARTS.every((p) => p.opts.some((o) => o.id === (b as Record<string, unknown>)[p.id])) && PAINTS.some((x) => x.id === (b as Build).paint);
