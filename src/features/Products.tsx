import { Link, useSearchParams } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Bike as BikeIcon, Check, ClipboardList, Info, Plus } from 'lucide-react';
import { useI18n } from '../i18n/I18n';
import { categories, items, type CatId } from '../data/catalogue';
import { tx } from '../data/types';
import { business } from '../data/business';
import { ideasFor, vehicleLabel } from '../data/vehicles';
import { useRide } from '../lib/ride';
import { CAT_ICON } from '../components/Brand';

export default function Products() {
  const { t, lang } = useI18n();
  const [params, setParams] = useSearchParams();
  const { vehicle, quote, toggleQuote } = useRide();
  const order = ideasFor(vehicle);
  const cats = [...categories].sort((a, b) => order.indexOf(a.id) - order.indexOf(b.id));
  const cat = (categories.some((c) => c.id === params.get('cat')) ? params.get('cat') : 'all') as CatId | 'all';
  const shown = cat === 'all' ? cats : cats.filter((c) => c.id === cat);
  const ride = vehicleLabel(vehicle);

  return (
    <div className="mx-auto max-w-6xl px-4 pb-10 pt-5">
      <h1 className="h-display text-[34px] italic leading-none sm:text-[42px]">{t('products_title')}</h1>
      <p className="mt-2 max-w-xl text-sm text-silver/75">{t('products_sub')}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {business.sampleCatalogue && <span className="sample"><Info className="h-3 w-3" />{t('sample_note')}</span>}
        <Link to="/garage" className="inline-flex items-center gap-1.5 rounded-md border border-graphite-3 bg-graphite-2 px-2 py-1 text-[12px] font-bold text-silver">
          <BikeIcon className="h-3.5 w-3.5 text-orange" />{ride ? `${t('ideas_for')} ${ride}` : t('set_ride')}
        </Link>
      </div>

      {/* category tabs: plain horizontal scroll, no snap (smooth on iOS) */}
      <div className="hscroll -mx-4 mt-4 flex gap-2 px-4 pb-1">
        {[{ id: 'all' as const, label: t('all') }, ...cats.map((c) => ({ id: c.id, label: tx(c.name, lang) }))].map((c) => (
          <button key={c.id} onClick={() => setParams(c.id === 'all' ? {} : { cat: c.id }, { replace: true })}
            className={`shrink-0 rounded-lg px-3.5 py-2 text-[13px] font-bold transition-colors ${cat === c.id ? 'bg-orange text-carbon' : 'bg-graphite-2 text-silver'}`}>{c.label}</button>
        ))}
      </div>

      <div className="mt-5 space-y-8">
        {shown.map((c) => {
          const Icon = CAT_ICON[c.id];
          return (
            <section key={c.id} aria-labelledby={`cat-${c.id}`}>
              <div className="mb-3 flex items-center gap-2.5">
                <span className="grid h-9 w-9 place-items-center rounded-lg bg-graphite text-orange"><Icon className="h-[18px] w-[18px]" /></span>
                <div>
                  <h2 id={`cat-${c.id}`} className="h-display text-[22px] italic leading-none">{tx(c.name, lang)}{c.kind === 'service' && <span className="ml-2 align-middle text-[10px] not-italic tracking-wider text-steel">· {t('service')}</span>}</h2>
                  <p className="text-[12.5px] text-steel">{tx(c.blurb, lang)}</p>
                </div>
              </div>
              <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                {items.filter((i) => i.cat === c.id).map((i) => {
                  const on = quote.includes(i.id);
                  return (
                    <div key={i.id} className={`card flex items-center gap-3 p-3 transition-colors ${on ? 'border-orange/60' : ''}`}>
                      <div className="min-w-0 flex-1">
                        <div className="text-[15px] font-bold leading-tight">{tx(i.name, lang)}</div>
                        <div className="mt-0.5 text-[12.5px] text-silver/70">{tx(i.note, lang)}</div>
                        <div className="mt-1 text-[11px] font-bold uppercase tracking-wider text-steel">{t('price_enquiry')}</div>
                      </div>
                      <motion.button whileTap={{ scale: 0.9 }} onClick={() => toggleQuote(i.id)} aria-pressed={on} aria-label={`${on ? t('in_quote') : t('add_quote')}: ${tx(i.name, lang)}`}
                        className={`grid h-11 w-11 shrink-0 place-items-center rounded-xl border-2 transition-colors ${on ? 'border-orange bg-orange text-carbon' : 'border-graphite-3 text-orange'}`}>
                        <AnimatePresence mode="popLayout" initial={false}>
                          <motion.span key={on ? 'y' : 'n'} initial={{ scale: 0, rotate: -90 }} animate={{ scale: 1, rotate: 0 }} exit={{ scale: 0 }}>{on ? <Check className="h-5 w-5" strokeWidth={3} /> : <Plus className="h-5 w-5" />}</motion.span>
                        </AnimatePresence>
                      </motion.button>
                    </div>
                  );
                })}
              </div>
            </section>
          );
        })}
      </div>
      <p className="mt-6 text-center text-xs text-steel">{t('fit_note')}</p>

      <AnimatePresence>
        {quote.length > 0 && (
          <motion.div initial={{ y: 80, opacity: 0 }} animate={{ y: 0, opacity: 1 }} exit={{ y: 80, opacity: 0 }} className="fixed inset-x-0 bottom-[calc(64px+env(safe-area-inset-bottom))] z-30 px-4 lg:bottom-6">
            <Link to="/quote" className="btn-orange mx-auto flex max-w-md"><ClipboardList className="h-5 w-5" />{t('q_quote')} · {quote.length}</Link>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
