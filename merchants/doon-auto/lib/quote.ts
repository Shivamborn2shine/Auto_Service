import { tx, type Lang } from '../data/types';
import { itemById } from '../data/catalogue';
import { business } from '../data/business';

/** Prefilled WhatsApp text: a plain question about one item (or a general hello). No prices, no fit claims. */
export function askText(lang: Lang, itemId?: string): string {
  const item = itemId ? itemById(itemId) : undefined;
  const name = item ? tx(item.name, lang) : '';
  if (lang === 'hi') return item ? `नमस्ते ${business.nameHi}, क्या आपके पास ${name} है? कृपया दाम और मेरी बाइक पर फ़िटिंग बताएँ। मेरी बाइक: ` : `नमस्ते ${business.nameHi}, मुझे कुछ जानकारी चाहिए।`;
  if (lang === 'hinglish') return item ? `Hi ${business.name}, kya aapke paas ${name} hai? Price aur meri bike pe fitting bata dijiye. Meri bike: ` : `Hi ${business.name}, mujhe kuch poochna tha.`;
  return item ? `Hi ${business.name}, do you have ${name}? Please share the price and whether it fits my bike. My bike: ` : `Hi ${business.name}, I have a question.`;
}

export const waNumber = (raw: string) => raw.replace(/\D/g, '');
/** null when no confirmed WhatsApp number — the UI must hide the button. */
export function waLink(raw: string, text: string): string | null {
  const n = waNumber(raw);
  if (n.length < 10 || n.length > 15) return null;
  return `https://wa.me/${n}?text=${encodeURIComponent(text)}`;
}
export const askLink = (lang: Lang, itemId?: string) => waLink(business.whatsapp, askText(lang, itemId));
