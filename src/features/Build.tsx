import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Heart, Lightbulb, RotateCcw, Send, Trash2 } from 'lucide-react';
import { useI18n } from '../i18n/I18n';
import { PAINTS, PARTS, STOCK, buildItems, isValidBuild, optOf, type Build as BuildT, type Part } from '../data/build';
import { itemById } from '../data/catalogue';
import { tx } from '../data/types';
import { vehicleLabel } from '../data/vehicles';
import { useRide } from '../lib/ride';
import { store } from '../lib/storage';
import { Bike } from '../components/Bike';
import { TyreMarks } from './Home';

export default function Build() {
  const { t, lang } = useI18n();
  const nav = useNavigate();
  const { vehicle, wishlist, saveBuild, removeBuild, addQuote } = useRide();
  const [b, setB] = useState<BuildT>(() => { const d = store.get<unknown>('draftBuild'); return isValidBuild(d) ? d : STOCK; });
  const [part, setPart] = useState<Part>('headlight');
  const [light, setLight] = useState(false);
  const [saved, setSaved] = useState(false);
  const set = (patch: Partial<BuildT>) => setB((x) => { const n = { ...x, ...patch }; store.set('draftBuild', n); return n; });
  const picked = buildItems(b);
  const cur = PARTS.find((p) => p.id === part)!;

  return (
    <div className="mx-auto max-w-6xl pb-36 lg:pb-12">
      <div className="px-4 pt-5">
        <h1 className="h-display text-[34px] italic leading-none sm:text-[42px]">{t('b_title')}</h1>
        <p className="mt-1.5 text-sm text-silver/75">{t('b_sub')}</p>
      </div>

      <div className="mt-3 lg:grid lg:grid-cols-[1.3fr_1fr] lg:gap-6 lg:px-4">
        {/* stage */}
        <div className="carbon relative overflow-hidden border-y border-white/[.06] lg:rounded-2xl lg:border">
          <TyreMarks className="absolute inset-0 h-full w-full" />
          <div className="absolute inset-0" style={{ background: 'radial-gradient(ellipse 60% 55% at 50% 58%, rgba(195,200,206,.20), rgba(255,92,0,.10) 45%, rgba(0,0,0,0) 75%)' }} aria-hidden />
          <div className="relative px-2 pt-4">
            <Bike b={b} lightOn={light} active={part} onPick={(p) => { setPart(p); if (p === 'headlight') setLight((l) => !l); }} className="mx-auto w-full max-w-[620px]" />
          </div>
          <div className="relative flex items-center justify-between px-3 pb-3">
            <span className="text-[11px] text-steel">{t('b_illustration')}</span>
            <div className="flex gap-1.5">
              <button onClick={() => setLight((l) => !l)} aria-pressed={light} aria-label="Headlight" className={`grid h-9 w-9 place-items-center rounded-lg ${light ? 'bg-orange text-carbon' : 'bg-graphite text-silver'}`}><Lightbulb className="h-4 w-4" /></button>
              <button onClick={() => set(STOCK)} aria-label={t('b_reset')} className="grid h-9 w-9 place-items-center rounded-lg bg-graphite text-silver"><RotateCcw className="h-4 w-4" /></button>
            </div>
          </div>
        </div>

        {/* controls */}
        <div className="px-4 pt-4 lg:px-0 lg:pt-0">
          <div className="hscroll -mx-4 flex gap-1.5 px-4 pb-1 lg:mx-0 lg:flex-wrap lg:px-0">
            {PARTS.map((p) => {
              const changed = optOf(p.id, b[p.id])?.item;
              return (
                <button key={p.id} onClick={() => setPart(p.id)} aria-pressed={part === p.id}
                  className={`relative shrink-0 rounded-lg px-3.5 py-2 text-[13px] font-bold uppercase tracking-wide transition-colors ${part === p.id ? 'bg-snow text-carbon' : 'bg-graphite-2 text-silver'}`}>
                  {tx(p.name, lang)}{changed && <span className="absolute -right-0.5 -top-0.5 h-2.5 w-2.5 rounded-full bg-orange ring-2 ring-carbon" />}
                </button>
              );
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div key={part} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -16 }} transition={{ duration: 0.18 }} className="mt-3 grid grid-cols-3 gap-2">
              {cur.opts.map((o) => {
                const on = b[part] === o.id;
                return (
                  <motion.button key={o.id} whileTap={{ scale: 0.94 }} onClick={() => set({ [part]: o.id } as Partial<BuildT>)} aria-pressed={on}
                    className={`relative flex min-h-[64px] flex-col items-center justify-center gap-0.5 rounded-xl border-2 px-1.5 text-center text-[13px] font-bold leading-tight transition-colors ${on ? 'border-orange bg-orange/10 text-snow' : 'border-graphite-3 bg-graphite-2 text-silver'}`}>
                    {tx(o.name, lang)}
                    {on && <Check className="h-4 w-4 text-orange" strokeWidth={3} />}
                  </motion.button>
                );
              })}
            </motion.div>
          </AnimatePresence>

          <div className="mt-4">
            <div className="mb-2 text-[11px] font-extrabold uppercase tracking-[.2em] text-steel">{t('b_paint')}</div>
            <div className="flex gap-2.5">
              {PAINTS.map((p) => (
                <button key={p.id} onClick={() => set({ paint: p.id })} aria-pressed={b.paint === p.id} aria-label={tx(p.name, lang)} title={tx(p.name, lang)}
                  className={`h-10 w-10 rounded-full border-2 transition-transform ${b.paint === p.id ? 'scale-110 border-snow ring-2 ring-orange ring-offset-2 ring-offset-carbon' : 'border-white/20'}`} style={{ background: p.hex }} />
              ))}
            </div>
          </div>

          {/* summary */}
          <div className="card mt-5 p-3.5">
            <div className="flex items-baseline justify-between">
              <span className="text-[11px] font-extrabold uppercase tracking-[.2em] text-steel">{vehicleLabel(vehicle) || t('your_ride')}</span>
              <span className="font-display text-sm font-bold text-orange">{picked.length} {t('b_parts')}</span>
            </div>
            <ul className="mt-2 flex flex-wrap gap-1.5">
              {picked.length ? picked.map((id) => <li key={id} className="rounded-md bg-graphite px-2 py-1 text-[12px] font-semibold">{tx(itemById(id)!.name, lang)}</li>) : <li className="text-[13px] text-steel">{t('qt_none')}</li>}
            </ul>
            <p className="mt-2 text-[11.5px] text-steel">{t('fit_note')}</p>
          </div>

          {/* wishlist */}
          <h2 className="h-display mt-6 flex items-center gap-2 text-[20px] italic"><Heart className="h-4 w-4 text-orange" />{t('b_wishlist')}</h2>
          {wishlist.length === 0 ? <p className="mt-1 text-[13px] text-steel">{t('b_empty')}</p> : (
            <ul className="mt-2 grid grid-cols-2 gap-2">
              <AnimatePresence initial={false}>
                {wishlist.map((w) => (
                  <motion.li key={w.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.9 }} className="card overflow-hidden">
                    <button onClick={() => { set(w.build); window.scrollTo({ top: 0, behavior: 'smooth' }); }} className="block w-full bg-carbon px-1 pt-1" aria-label={t('b_load')}>
                      <Bike b={w.build} className="w-full" />
                    </button>
                    <div className="flex items-center justify-between px-2.5 py-1.5">
                      <span className="text-[11px] text-steel">{new Date(w.at).toLocaleDateString(lang === 'en' ? 'en-IN' : 'hi-IN', { day: 'numeric', month: 'short' })} · {buildItems(w.build).length} {t('b_parts')}</span>
                      <button onClick={() => removeBuild(w.id)} aria-label={t('b_remove')} className="rounded p-1 text-steel hover:text-orange"><Trash2 className="h-4 w-4" /></button>
                    </div>
                  </motion.li>
                ))}
              </AnimatePresence>
            </ul>
          )}
        </div>
      </div>

      {/* action bar */}
      <div className="pb-safe fixed inset-x-0 bottom-0 z-40 bg-gradient-to-t from-carbon via-carbon/95 to-carbon/0 px-4 pt-6 lg:static lg:mt-6 lg:bg-none lg:pt-0">
        <div className="mx-auto grid max-w-md grid-cols-[auto_1fr] gap-2 pb-3">
          <motion.button whileTap={{ scale: 0.95 }} onClick={() => { saveBuild(b); setSaved(true); setTimeout(() => setSaved(false), 1600); }} className="btn-ghost px-4" aria-label={t('b_save')}>
            {saved ? <><Check className="h-5 w-5 text-ok" /><span className="hidden sm:inline">{t('b_saved')}</span></> : <><Heart className="h-5 w-5" /><span className="hidden sm:inline">{t('b_save')}</span></>}
          </motion.button>
          <button onClick={() => { addQuote(picked); nav('/quote'); }} disabled={!picked.length} className="btn-orange"><Send className="h-4 w-4" />{t('b_send')}</button>
        </div>
      </div>
    </div>
  );
}
