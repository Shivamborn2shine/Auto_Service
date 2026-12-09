import { useSearchParams } from 'react-router-dom';
import { MessageCircle } from 'lucide-react';
import { useI18n } from '../i18n/I18n';
import { categories, items, type CatId } from '../data/catalogue';
import { tx } from '../data/types';
import { business } from '../data/business';
import { askLink } from '../lib/quote';
import { CAT_ICON } from '../components/Brand';

/** Simple product list: pick a section, tap "Ask" to check price & stock on WhatsApp. */
export default function Products() {
  const { t, lang } = useI18n();
  const [params, setParams] = useSearchParams();
  const cat = (categories.some((c) => c.id === params.get('cat')) ? params.get('cat') : 'all') as CatId | 'all';
  const shown = cat === 'all' ? categories : categories.filter((c) => c.id === cat);

  return (
    <div className="mx-auto max-w-5xl px-4 pb-10 pt-5">
      <h1 className="h-display text-[32px] italic leading-none sm:text-[40px]">{t('products_title')}</h1>
      <p className="mt-2 text-sm text-silver/75">{t('products_sub')}</p>
      {business.sampleCatalogue && <p className="mt-1 text-[12px] text-steel">{t('sample_note')}</p>}

      {/* plain horizontal scroll, no snap (smooth on iOS) */}
      <div className="hscroll -mx-4 mt-4 flex gap-2 px-4 pb-1">
        {[{ id: 'all' as const, label: t('all') }, ...categories.map((c) => ({ id: c.id, label: tx(c.name, lang) }))].map((c) => (
          <button key={c.id} onClick={() => setParams(c.id === 'all' ? {} : { cat: c.id }, { replace: true })}
            className={`shrink-0 rounded-lg px-3.5 py-2 text-[13px] font-bold transition-colors ${cat === c.id ? 'bg-orange text-carbon' : 'bg-graphite-2 text-silver'}`}>{c.label}</button>
        ))}
      </div>

      <div className="mt-5 space-y-7">
        {shown.map((c) => {
          const Icon = CAT_ICON[c.id];
          return (
            <section key={c.id} aria-labelledby={`cat-${c.id}`}>
              <h2 id={`cat-${c.id}`} className="mb-2.5 flex items-center gap-2 h-display text-[21px] italic leading-none">
                <Icon className="h-5 w-5 text-orange" />{tx(c.name, lang)}
              </h2>
              <ul className="card divide-y divide-white/[.06] overflow-hidden">
                {items.filter((i) => i.cat === c.id).map((i) => {
                  const link = askLink(lang, i.id);
                  return (
                    <li key={i.id} className="flex items-center gap-3 px-3.5 py-3">
                      <div className="min-w-0 flex-1">
                        <div className="text-[15px] font-bold leading-tight">{tx(i.name, lang)}</div>
                        <div className="mt-0.5 text-[12.5px] text-silver/65">{tx(i.note, lang)}</div>
                      </div>
                      {link && (
                        <a href={link} target="_blank" rel="noopener noreferrer" aria-label={`${t('ask_wa')}: ${tx(i.name, lang)}`}
                          className="flex shrink-0 items-center gap-1.5 rounded-lg border border-[#25D366]/40 px-3 py-2 text-[13px] font-bold text-[#25D366] tap hover:bg-[#25D366]/10">
                          <MessageCircle className="h-4 w-4" />{t('ask_short')}
                        </a>
                      )}
                    </li>
                  );
                })}
              </ul>
            </section>
          );
        })}
      </div>
      <p className="mt-6 text-center text-xs text-steel">{t('price_enquiry')} · {t('fit_note')}</p>
    </div>
  );
}
