import { itemById } from '../data/catalogue';
import { tx, type Lang } from '../data/types';
import { business } from '../data/business';

export interface Enquiry { vehicle: string; itemIds: string[]; extras: string[]; note: string; photo: boolean; name: string; lang: Lang }

const H: Record<Lang, { hi: string; veh: string; want: string; note: string; photo: string; ask: string; from: string; none: string }> = {
  en: { hi: `Hi ${business.name}, I’d like a quote.`, veh: 'Vehicle', want: 'Interested in', note: 'Note', photo: '📷 I’ll send a photo of my bike in this chat.', ask: 'Please share price, availability and whether it fits my vehicle.', from: 'Name', none: 'Not sure yet — please suggest' },
  hinglish: { hi: `Hi ${business.name}, mujhe quote chahiye.`, veh: 'Gaadi', want: 'Chahiye', note: 'Note', photo: '📷 Bike ki photo isi chat mein bhejta hoon.', ask: 'Please price, availability aur fitment confirm kar dijiye.', from: 'Naam', none: 'Abhi sure nahi — suggest kijiye' },
  hi: { hi: `नमस्ते ${business.nameHi}, मुझे कोटेशन चाहिए।`, veh: 'वाहन', want: 'चाहिए', note: 'नोट', photo: '📷 मैं इसी चैट में बाइक की फ़ोटो भेजूँगा/भेजूँगी।', ask: 'कृपया दाम, उपलब्धता और मेरे वाहन पर फ़िट होगा या नहीं, बताएँ।', from: 'नाम', none: 'अभी तय नहीं — कृपया सुझाव दें' },
};

/** Plain-text enquiry for WhatsApp. Only contains what the customer entered — no prices, no fitment claims. */
export function buildEnquiry(e: Enquiry): string {
  const h = H[e.lang];
  const lines = e.itemIds.map((id) => itemById(id)).filter(Boolean).map((i) => `• ${tx(i!.name, e.lang)}`);
  const extras = e.extras.map((x) => x.trim()).filter(Boolean).map((x) => `• ${x.slice(0, 80)}`);
  const out = [h.hi, ''];
  if (e.name.trim()) out.push(`${h.from}: ${e.name.trim().slice(0, 40)}`);
  out.push(`${h.veh}: ${e.vehicle.trim() || '—'}`, '', `${h.want}:`, ...(lines.length || extras.length ? [...lines, ...extras] : [`• ${h.none}`]));
  const note = e.note.trim().replace(/\s+/g, ' ').slice(0, 400);
  if (note) out.push('', `${h.note}: ${note}`);
  if (e.photo) out.push('', h.photo);
  out.push('', h.ask);
  return out.join('\n');
}

export const waNumber = (raw: string) => raw.replace(/\D/g, '');
/** null when no confirmed WhatsApp number — the UI must disable sending. */
export function waLink(raw: string, text: string): string | null {
  const n = waNumber(raw);
  if (n.length < 10 || n.length > 15) return null;
  return `https://wa.me/${n}?text=${encodeURIComponent(text)}`;
}
