import type { Tx } from './types';

/**
 * PROPOSED catalogue — a starting structure, NOT the shop's confirmed inventory.
 * No prices: every item is "price on enquiry". Fitment is never claimed; the UI always
 * says "ask the shop to confirm fit". Replace with the owner's real list (README checklist).
 */
export type CatId = 'lighting' | 'protection' | 'handlebar' | 'comfort' | 'maintenance' | 'repair' | 'custom' | 'spares' | 'smart';
export interface Category { id: CatId; name: Tx; blurb: Tx; kind: 'product' | 'service' }
export interface Item { id: string; cat: CatId; name: Tx; note: Tx }

const t = (en: string, hi: string, hinglish = en): Tx => ({ en, hi, hinglish });

export const categories: Category[] = [
  { id: 'lighting', kind: 'product', name: t('Lighting', 'लाइटिंग'), blurb: t('LED headlights, fog lamps, indicators', 'LED हेडलाइट, फ़ॉग लैंप, इंडिकेटर', 'LED headlight, fog lamp, indicator') },
  { id: 'protection', kind: 'product', name: t('Protection', 'सुरक्षा', 'Protection'), blurb: t('Crash guards, sump guards, frame sliders', 'क्रैश गार्ड, संप गार्ड, फ़्रेम स्लाइडर', 'Crash guard, sump guard, sliders') },
  { id: 'handlebar', kind: 'product', name: t('Handlebar', 'हैंडलबार'), blurb: t('Mirrors, grips, bar-ends, levers', 'मिरर, ग्रिप, बार-एंड, लीवर', 'Mirror, grip, bar-end, lever') },
  { id: 'comfort', kind: 'product', name: t('Comfort', 'आराम', 'Comfort'), blurb: t('Seats, backrests, footrests, covers', 'सीट, बैकरेस्ट, फ़ुटरेस्ट, कवर', 'Seat, backrest, footrest, cover') },
  { id: 'maintenance', kind: 'product', name: t('Maintenance', 'मेंटेनेंस'), blurb: t('Engine oil, chain care, cleaning', 'इंजन ऑयल, चेन केयर, सफ़ाई', 'Engine oil, chain care, cleaning') },
  { id: 'repair', kind: 'service', name: t('Repair & servicing', 'रिपेयर और सर्विसिंग', 'Repair & servicing'), blurb: t('General service, electricals, fitting', 'जनरल सर्विस, इलेक्ट्रिकल, फ़िटिंग', 'General service, wiring, fitting') },
  { id: 'custom', kind: 'service', name: t('Customization', 'कस्टमाइज़ेशन'), blurb: t('Wraps, decals, paint, styling', 'रैप, डिकल, पेंट, स्टाइलिंग', 'Wrap, decal, paint, styling') },
  { id: 'spares', kind: 'product', name: t('Spare parts', 'स्पेयर पार्ट्स'), blurb: t('Brake pads, cables, bulbs, filters', 'ब्रेक पैड, केबल, बल्ब, फ़िल्टर', 'Brake pad, cable, bulb, filter') },
  { id: 'smart', kind: 'product', name: t('Smart accessories', 'स्मार्ट एक्सेसरीज़'), blurb: t('Phone mounts, USB chargers, intercoms', 'फ़ोन माउंट, USB चार्जर, इंटरकॉम', 'Phone mount, USB charger, intercom') },
];

export const items: Item[] = [
  { id: 'l-led-hl', cat: 'lighting', name: t('LED headlight', 'LED हेडलाइट'), note: t('Brighter, whiter beam', 'ज़्यादा तेज़ और सफ़ेद रोशनी', 'Zyada bright, white beam') },
  { id: 'l-projector', cat: 'lighting', name: t('Projector headlight', 'प्रोजेक्टर हेडलाइट'), note: t('Sharp cut-off with DRL ring', 'DRL रिंग के साथ शार्प बीम', 'DRL ring ke saath sharp beam') },
  { id: 'l-retro', cat: 'lighting', name: t('Retro round headlight', 'रेट्रो गोल हेडलाइट'), note: t('Classic look for cruisers', 'क्रूज़र के लिए क्लासिक लुक', 'Cruiser ke liye classic look') },
  { id: 'l-fog', cat: 'lighting', name: t('Auxiliary fog lamps', 'फ़ॉग लैंप'), note: t('For hill roads and mist', 'पहाड़ी रास्तों और धुंध के लिए', 'Pahadi roads aur dhund ke liye') },
  { id: 'l-ind', cat: 'lighting', name: t('LED indicators', 'LED इंडिकेटर'), note: t('Compact, quick-flash', 'छोटे, तेज़ ब्लिंक', 'Compact, quick flash') },
  { id: 'l-tail', cat: 'lighting', name: t('LED tail light', 'LED टेल लाइट'), note: t('Clean rear look', 'पीछे का साफ़ लुक', 'Clean rear look') },

  { id: 'p-crash', cat: 'protection', name: t('Crash guard', 'क्रैश गार्ड'), note: t('Tubular engine protection', 'इंजन के लिए ट्यूब गार्ड', 'Engine ke liye tube guard') },
  { id: 'p-sump', cat: 'protection', name: t('Sump / engine guard', 'संप / इंजन गार्ड'), note: t('Bash plate under the engine', 'इंजन के नीचे प्लेट', 'Engine ke neeche plate') },
  { id: 'p-slider', cat: 'protection', name: t('Frame sliders', 'फ़्रेम स्लाइडर'), note: t('For sport bikes', 'स्पोर्ट बाइक के लिए', 'Sport bikes ke liye') },
  { id: 'p-tank', cat: 'protection', name: t('Tank pad', 'टैंक पैड'), note: t('Stops scratches', 'खरोंच से बचाव', 'Scratch se bachav') },
  { id: 'p-hand', cat: 'protection', name: t('Hand guards', 'हैंड गार्ड'), note: t('Wind and branch shield', 'हवा और टहनियों से बचाव', 'Hawa aur branches se bachav') },
  { id: 'p-saree', cat: 'protection', name: t('Saree guard', 'साड़ी गार्ड'), note: t('Rear-wheel safety', 'पिछले पहिये की सुरक्षा', 'Rear wheel safety') },

  { id: 'h-mirror-std', cat: 'handlebar', name: t('Replacement mirrors', 'मिरर'), note: t('Stock-style pair', 'स्टॉक जैसे', 'Stock jaise') },
  { id: 'h-mirror-bar', cat: 'handlebar', name: t('Bar-end mirrors', 'बार-एंड मिरर'), note: t('Café-racer look', 'कैफ़े-रेसर लुक', 'Café racer look') },
  { id: 'h-mirror-round', cat: 'handlebar', name: t('Round retro mirrors', 'गोल रेट्रो मिरर'), note: t('Chrome classic', 'क्रोम क्लासिक', 'Chrome classic') },
  { id: 'h-grips', cat: 'handlebar', name: t('Handlebar grips', 'हैंडल ग्रिप'), note: t('Better hold, less vibration', 'बेहतर पकड़, कम वाइब्रेशन', 'Better grip, kam vibration') },
  { id: 'h-levers', cat: 'handlebar', name: t('Adjustable levers', 'एडजस्टेबल लीवर'), note: t('Reach you can set', 'अपने हिसाब से सेट करें', 'Apne hisaab se set karo') },
  { id: 'h-bar', cat: 'handlebar', name: t('Handlebar risers', 'हैंडलबार राइज़र'), note: t('More upright posture', 'सीधी बैठने की मुद्रा', 'Seedha posture') },

  { id: 'c-seat-touring', cat: 'comfort', name: t('Touring seat', 'टूरिंग सीट'), note: t('Thicker foam for long rides', 'लंबी राइड के लिए मोटा फ़ोम', 'Long ride ke liye mota foam') },
  { id: 'c-seat-split', cat: 'comfort', name: t('Split / café seat', 'स्प्लिट / कैफ़े सीट'), note: t('Sporty stepped profile', 'स्पोर्टी स्टेप्ड डिज़ाइन', 'Sporty stepped design') },
  { id: 'c-cover', cat: 'comfort', name: t('Seat cover', 'सीट कवर'), note: t('Grip and weather', 'पकड़ और मौसम से बचाव', 'Grip aur weather protection') },
  { id: 'c-backrest', cat: 'comfort', name: t('Pillion backrest', 'पिलियन बैकरेस्ट'), note: t('For the person behind you', 'पीछे बैठने वाले के लिए', 'Peeche baithne wale ke liye') },
  { id: 'c-bike-cover', cat: 'comfort', name: t('Bike body cover', 'बाइक बॉडी कवर'), note: t('Dust and rain', 'धूल और बारिश से', 'Dhool aur baarish se') },

  { id: 'm-oil', cat: 'maintenance', name: t('Engine oil', 'इंजन ऑयल'), note: t('Grade as per your manual', 'आपके मैनुअल के ग्रेड का', 'Manual wala grade') },
  { id: 'm-chain', cat: 'maintenance', name: t('Chain lube & cleaner', 'चेन ल्यूब और क्लीनर'), note: t('Smoother, quieter chain', 'स्मूद, शांत चेन', 'Smooth, quiet chain') },
  { id: 'm-polish', cat: 'maintenance', name: t('Polish & cleaning kit', 'पॉलिश और क्लीनिंग किट'), note: t('Shine without scratches', 'बिना खरोंच की चमक', 'Bina scratch ki chamak') },
  { id: 'm-tyre', cat: 'maintenance', name: t('Tyre inflator / gauge', 'टायर इन्फ़्लेटर / गेज'), note: t('Right pressure, every ride', 'हर राइड पर सही प्रेशर', 'Har ride sahi pressure') },

  { id: 'r-service', cat: 'repair', name: t('General service', 'जनरल सर्विस'), note: t('Check-up and tune', 'चेक-अप और ट्यूनिंग', 'Check-up aur tuning') },
  { id: 'r-electrical', cat: 'repair', name: t('Electrical & wiring', 'इलेक्ट्रिकल और वायरिंग'), note: t('Lights, horn, switches', 'लाइट, हॉर्न, स्विच', 'Light, horn, switch') },
  { id: 'r-fitting', cat: 'repair', name: t('Accessory fitting', 'एक्सेसरी फ़िटिंग'), note: t('Ask about fitting time', 'फ़िटिंग का समय पूछें', 'Fitting time poochho') },
  { id: 'r-brakes', cat: 'repair', name: t('Brake check', 'ब्रेक चेक'), note: t('Pads and adjustment', 'पैड और एडजस्टमेंट', 'Pads aur adjustment') },

  { id: 'x-wrap', cat: 'custom', name: t('Wrap / colour change', 'रैप / रंग बदलना'), note: t('Matte, gloss or satin', 'मैट, ग्लॉस या सैटिन', 'Matte, gloss ya satin') },
  { id: 'x-stripes', cat: 'custom', name: t('Racing stripes & decals', 'रेसिंग स्ट्राइप और डिकल'), note: t('Tank and fairing graphics', 'टैंक और फ़ेयरिंग ग्राफ़िक्स', 'Tank aur fairing graphics') },
  { id: 'x-paint', cat: 'custom', name: t('Custom paint', 'कस्टम पेंट'), note: t('Ask for samples', 'सैंपल देखें', 'Samples dekho') },
  { id: 'x-tidy', cat: 'custom', name: t('Tail tidy / number plate', 'टेल टाइडी / नंबर प्लेट'), note: t('Cleaner rear end', 'पीछे का साफ़ लुक', 'Clean rear look') },

  { id: 's-pads', cat: 'spares', name: t('Brake pads / shoes', 'ब्रेक पैड / शू'), note: t('Bring your model name', 'अपना मॉडल बताएँ', 'Apna model batao') },
  { id: 's-cables', cat: 'spares', name: t('Clutch & accelerator cables', 'क्लच और एक्सीलेरेटर केबल'), note: t('Bring the old one if you can', 'हो सके तो पुराना साथ लाएँ', 'Ho sake to purana saath lao') },
  { id: 's-bulbs', cat: 'spares', name: t('Bulbs & fuses', 'बल्ब और फ़्यूज़'), note: t('Common sizes', 'आम साइज़', 'Common sizes') },
  { id: 's-filters', cat: 'spares', name: t('Air & oil filters', 'एयर और ऑयल फ़िल्टर'), note: t('Model specific', 'मॉडल के हिसाब से', 'Model ke hisaab se') },

  { id: 'g-mount', cat: 'smart', name: t('Phone mount', 'फ़ोन माउंट'), note: t('Handlebar or mirror clamp', 'हैंडलबार या मिरर क्लैंप', 'Handlebar ya mirror clamp') },
  { id: 'g-usb', cat: 'smart', name: t('USB / Type-C charger', 'USB / Type-C चार्जर'), note: t('Charge on the go', 'चलते-चलते चार्ज', 'Chalte-chalte charge') },
  { id: 'g-intercom', cat: 'smart', name: t('Helmet intercom', 'हेलमेट इंटरकॉम'), note: t('Talk, music, navigation', 'बात, म्यूज़िक, नेविगेशन', 'Baat, music, navigation') },
  { id: 'g-alarm', cat: 'smart', name: t('Anti-theft alarm', 'एंटी-थेफ़्ट अलार्म'), note: t('Peace of mind when parked', 'पार्क करते समय सुकून', 'Park karte waqt tension free') },
];

export const catById = (id: string) => categories.find((c) => c.id === id);
export const itemById = (id: string) => items.find((i) => i.id === id);
export const itemsIn = (cat: CatId) => items.filter((i) => i.cat === cat);
