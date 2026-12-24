import type { Lang } from './types';
import type { CatId } from './catalogue';

/** Each chip is a first-person STATEMENT the customer chooses. The composer only
 *  turns chosen statements into sentences — it never adds new claims. */
export interface Chip { id: string; emoji: string; label: Record<Lang, string>; say: Record<Lang, string[]> }

export const MOODS = ['loved', 'good', 'mixed', 'meh'] as const;
export type Mood = (typeof MOODS)[number];
export const MOOD_EMOJI: Record<Mood, string> = { loved: '🔥', good: '👍', mixed: '😐', meh: '😕' };

const c = (id: string, emoji: string, label: [string, string, string], say: { en: string[]; hi: string[]; hinglish: string[] }): Chip =>
  ({ id, emoji, label: { en: label[0], hi: label[1], hinglish: label[2] }, say });

export const GOOD: Chip[] = [
  c('genuine', '✅', ['Good quality parts', 'अच्छी क्वालिटी के पार्ट्स', 'Quality parts'], { en: ['the parts felt good quality', 'the products were solid quality'], hi: ['पार्ट्स की क्वालिटी अच्छी लगी'], hinglish: ['parts ki quality achhi lagi', 'products ki quality solid thi'] }),
  c('advice', '🧠', ['Expert advice', 'सही सलाह', 'Sahi advice'], { en: ['they gave genuinely useful advice', 'they knew exactly what my bike needed'], hi: ['उन्होंने काम की सलाह दी', 'उन्हें पता था कि मेरी बाइक को क्या चाहिए'], hinglish: ['unhone kaafi kaam ki advice di', 'unko pata tha bike ko kya chahiye'] }),
  c('quick', '⚡', ['Quick work', 'जल्दी काम', 'Fast kaam'], { en: ['the work was done quickly', 'it didn’t take long at all'], hi: ['काम जल्दी हो गया'], hinglish: ['kaam jaldi ho gaya', 'zyada time nahi laga'] }),
  c('neat', '🔧', ['Neat fitting', 'साफ़ फ़िटिंग', 'Neat fitting'], { en: ['the fitting was neat and clean', 'everything was fitted properly'], hi: ['फ़िटिंग साफ़-सुथरी थी', 'सब कुछ ठीक से फ़िट किया गया'], hinglish: ['fitting ekdum neat thi', 'sab kuch properly fit kiya'] }),
  c('value', '💰', ['Fair price', 'सही दाम', 'Sahi price'], { en: ['the price felt fair', 'it was good value for money'], hi: ['दाम सही लगा', 'पैसा वसूल था'], hinglish: ['price fair laga', 'paisa vasool tha'] }),
  c('range', '🧰', ['Wide range', 'बहुत सारे विकल्प', 'Bahut options'], { en: ['they had a wide range to choose from', 'there were plenty of options'], hi: ['चुनने के लिए बहुत विकल्प थे'], hinglish: ['choose karne ke liye kaafi options the'] }),
  c('friendly', '🤝', ['Friendly staff', 'अच्छा स्टाफ़', 'Friendly staff'], { en: ['the staff were friendly and patient', 'they were very helpful'], hi: ['स्टाफ़ मिलनसार और धैर्यवान था'], hinglish: ['staff friendly aur patient tha', 'bahut helpful the'] }),
  c('explained', '💬', ['Explained clearly', 'साफ़ समझाया', 'Clearly samjhaya'], { en: ['they explained everything clearly', 'they showed me the options before starting'], hi: ['उन्होंने सब कुछ साफ़ समझाया'], hinglish: ['sab kuch clearly samjhaya', 'kaam se pehle options dikhaye'] }),
];

export const CLOSERS: Chip[] = [
  c('comeback', '🔁', ['I’d come back', 'फिर आऊँगा/आऊँगी', 'Phir aaunga'], { en: ['I’d definitely come back', 'Will be back for my next upgrade'], hi: ['मैं ज़रूर दोबारा आऊँगा/आऊँगी'], hinglish: ['Pakka dobara aaunga', 'Next upgrade ke liye phir aaunga'] }),
  c('recommend', '👍', ['I’d recommend it', 'दूसरों को सुझाऊँगा/सुझाऊँगी', 'Recommend karunga'], { en: ['I’d recommend them to other riders', 'Recommended for riders in Dehradun'], hi: ['दूसरे राइडर्स को ज़रूर सुझाऊँगा/सुझाऊँगी'], hinglish: ['Dusre riders ko zaroor recommend karunga'] }),
];

export const BAD: Chip[] = [
  c('wait', '⏳', ['Long wait', 'लंबा इंतज़ार', 'Wait lamba'], { en: ['the wait was a bit long', 'it took longer than I expected'], hi: ['इंतज़ार थोड़ा लंबा था'], hinglish: ['wait thoda lamba tha', 'expected se zyada time laga'] }),
  c('pricey', '💸', ['A bit pricey', 'थोड़ा महँगा', 'Thoda mehenga'], { en: ['it felt a bit pricey', 'prices could be a little lower'], hi: ['थोड़ा महँगा लगा'], hinglish: ['thoda mehenga laga'] }),
  c('stock', '📦', ['Item not in stock', 'सामान स्टॉक में नहीं', 'Stock mein nahi tha'], { en: ['what I wanted wasn’t in stock', 'a part I needed wasn’t available'], hi: ['जो चाहिए था वो स्टॉक में नहीं था'], hinglish: ['jo chahiye tha wo stock mein nahi tha'] }),
  c('fit', '🔩', ['Fitting needs a fix', 'फ़िटिंग में दिक्कत', 'Fitting issue'], { en: ['the fitting needed another look', 'something wasn’t fitted quite right'], hi: ['फ़िटिंग को दोबारा देखना पड़ा'], hinglish: ['fitting ko dobara dekhna pada'] }),
  c('comms', '📞', ['Unclear updates', 'जानकारी साफ़ नहीं', 'Update clear nahi'], { en: ['updates on the work could be clearer', 'I wasn’t always sure what was happening'], hi: ['काम की जानकारी और साफ़ हो सकती थी'], hinglish: ['kaam ke updates aur clear ho sakte the'] }),
  c('parking', '🅿️', ['Hard to park', 'पार्किंग मुश्किल', 'Parking mushkil'], { en: ['parking nearby was tricky', 'it was hard to find space to park'], hi: ['पास में पार्किंग मुश्किल थी'], hinglish: ['paas mein parking mushkil thi'] }),
];

/** Positive statements tied to what the customer got done — shown only for chosen categories. */
export const HIGHLIGHTS: Partial<Record<CatId, Chip[]>> = {
  lighting: [
    c('h-bright', '💡', ['Much brighter at night', 'रात में ज़्यादा रोशनी', 'Night mein zyada bright'], { en: ['night riding feels much brighter now'], hi: ['अब रात में राइडिंग में रोशनी काफ़ी बेहतर है'], hinglish: ['ab night riding mein light kaafi better hai'] }),
    c('h-wiring', '🔌', ['Clean wiring', 'साफ़ वायरिंग', 'Clean wiring'], { en: ['the wiring was done cleanly'], hi: ['वायरिंग साफ़ तरीके से की गई'], hinglish: ['wiring ekdum clean ki'] }),
  ],
  protection: [
    c('h-sturdy', '🛡️', ['Sturdy guard', 'मज़बूत गार्ड', 'Strong guard'], { en: ['the guard feels really sturdy'], hi: ['गार्ड बहुत मज़बूत लगता है'], hinglish: ['guard kaafi strong lagta hai'] }),
  ],
  handlebar: [
    c('h-mirror', '🪞', ['Clear mirror view', 'मिरर में साफ़ दिखता है', 'Mirror view clear'], { en: ['the mirrors give a clear view'], hi: ['मिरर में पीछे साफ़ दिखता है'], hinglish: ['mirror se peeche clear dikhta hai'] }),
  ],
  comfort: [
    c('h-seat', '🪑', ['Comfier seat', 'आरामदायक सीट', 'Seat comfy hai'], { en: ['the seat is much more comfortable on long rides'], hi: ['लंबी राइड पर सीट काफ़ी आरामदायक है'], hinglish: ['long ride pe seat kaafi comfy hai'] }),
  ],
  maintenance: [
    c('h-smooth', '⚙️', ['Runs smoother', 'बाइक स्मूद चलती है', 'Smooth chal rahi'], { en: ['the bike runs smoother now'], hi: ['बाइक अब स्मूद चलती है'], hinglish: ['bike ab smooth chal rahi hai'] }),
  ],
  repair: [
    c('h-fixed', '🛠️', ['Problem fixed', 'दिक्कत ठीक हुई', 'Problem fix ho gayi'], { en: ['the problem was fixed properly'], hi: ['दिक्कत ठीक से दूर हो गई'], hinglish: ['problem properly fix ho gayi'] }),
    c('h-diag', '🔍', ['Found the real issue', 'असली दिक्कत पकड़ी', 'Asli issue pakda'], { en: ['they found the actual cause quickly'], hi: ['उन्होंने असली वजह जल्दी पकड़ ली'], hinglish: ['asli wajah jaldi pakad li'] }),
  ],
  custom: [
    c('h-look', '🎨', ['Looks amazing', 'लुक शानदार है', 'Look ekdum mast'], { en: ['the bike looks amazing now'], hi: ['बाइक का लुक अब शानदार है'], hinglish: ['bike ka look ab ekdum mast hai'] }),
    c('h-finish', '✨', ['Clean finish', 'साफ़ फ़िनिश', 'Clean finish'], { en: ['the finish is clean and even'], hi: ['फ़िनिश साफ़ और बराबर है'], hinglish: ['finish clean aur even hai'] }),
  ],
  spares: [
    c('h-right', '🎯', ['Got the right part', 'सही पार्ट मिला', 'Sahi part mila'], { en: ['I got the right part for my bike'], hi: ['मेरी बाइक का सही पार्ट मिला'], hinglish: ['bike ka sahi part mil gaya'] }),
  ],
  smart: [
    c('h-mount', '📱', ['Solid phone mount', 'मज़बूत फ़ोन माउंट', 'Mount solid hai'], { en: ['the phone mount holds steady'], hi: ['फ़ोन माउंट मज़बूती से टिकता है'], hinglish: ['phone mount steady rehta hai'] }),
  ],
};

export const ALL_CHIPS: Chip[] = [...GOOD, ...CLOSERS, ...BAD, ...Object.values(HIGHLIGHTS).flat()];
export const chipById = (id: string) => ALL_CHIPS.find((x) => x.id === id);
