export type Lang = 'en' | 'hi' | 'hinglish';
export type Tx = Record<Lang, string>;
export const tx = (t: Tx, l: Lang) => t[l] || t.en;
