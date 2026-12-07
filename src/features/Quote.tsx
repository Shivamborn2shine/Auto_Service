import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { Bike as BikeIcon, Camera, Check, Copy, Lock, MessageCircle, Plus, Trash2, X } from 'lucide-react';
import { useI18n } from '../i18n/I18n';
import { itemById } from '../data/catalogue';
import { tx } from '../data/types';
import { business } from '../data/business';
import { vehicleLabel } from '../data/vehicles';
import { useRide } from '../lib/ride';
import { buildEnquiry, waLink } from '../lib/quote';
import { copyNow } from '../lib/googleReview';

export default function Quote() {
  const { t, lang } = useI18n();
  const { vehicle, quote, toggleQuote, clearQuote } = useRide();
  const [extras, setExtras] = useState<string[]>([]);
  const [draftExtra, setDraftExtra] = useState('');
  const [note, setNote] = useState('');
  const [name, setName] = useState('');
  const [photo, setPhoto] = useState(false);
  const [copied, setCopied] = useState(false);
  const ride = vehicleLabel(vehicle);
  const msg = useMemo(() => buildEnquiry({ vehicle: ride, itemIds: quote, extras, note, photo, name, lang }), [ride, quote, extras, note, photo, name, lang]);
  const link = waLink(business.whatsapp, msg);
  const addExtra = () => { const x = draftExtra.trim(); if (x.length > 1) { setExtras((e) => [...e, x].slice(0, 8)); setDraftExtra(''); } };
  const copy = () => { const ok = copyNow(msg); if (ok) { setCopied(true); setTimeout(() => setCopied(false), 1600); } else navigator.clipboard?.writeText(msg).then(() => setCopied(true), () => {}); };

  return (
    <div className="mx-auto max-w-2xl px-4 pb-40 pt-5">
      <h1 className="h-display text-[34px] italic leading-none">{t('qt_title')}</h1>
      <p className="mt-2 text-sm text-silver/75">{t('qt_sub')}</p>

      {/* vehicle */}
      <Block n={1} title={t('qt_vehicle')}>
        <Link to="/garage" className="card flex items-center gap-3 p-3 tap hover:border-orange/40">
          <span className="grid h-10 w-10 place-items-center rounded-lg bg-graphite text-orange"><BikeIcon className="h-5 w-5" /></span>
          <span className="flex-1 text-[15px] font-bold">{ride || <span className="text-steel">{t('set_ride')}</span>}</span>
          <span className="text-[13px] font-bold text-orange">{ride ? t('change') : '→'}</span>
        </Link>
      </Block>

      {/* items */}
      <Block n={2} title={t('qt_items')} action={quote.length > 0 ? <button onClick={clearQuote} className="text-[12px] font-bold text-steel hover:text-orange">{t('qt_clear')}</button> : undefined}>
        {quote.length === 0 && extras.length === 0 && (
          <div className="rounded-xl border-2 border-dashed border-graphite-3 p-4 text-center">
            <p className="text-[13px] text-steel">{t('qt_none')}</p>
            <div className="mt-3 flex justify-center gap-2">
              <Link to="/products" className="btn-ghost text-[13px]">{t('qt_browse')}</Link>
              <Link to="/build" className="btn-ghost text-[13px]">{t('q_build')}</Link>
            </div>
          </div>
        )}
        <ul className="space-y-1.5">
          <AnimatePresence initial={false}>
            {quote.map((id) => (
              <motion.li key={id} layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20, height: 0 }} className="card flex items-center gap-3 px-3 py-2.5">
                <span className="h-2 w-2 rounded-full bg-orange" />
                <span className="flex-1 text-[14.5px] font-semibold">{tx(itemById(id)!.name, lang)}</span>
                <span className="text-[11px] uppercase tracking-wider text-steel">{t('price_enquiry')}</span>
                <button onClick={() => toggleQuote(id)} aria-label={`Remove ${tx(itemById(id)!.name, lang)}`} className="rounded p-1 text-steel hover:text-orange"><Trash2 className="h-4 w-4" /></button>
              </motion.li>
            ))}
            {extras.map((x, k) => (
              <motion.li key={`x${k}${x}`} layout initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0 }} className="card flex items-center gap-3 px-3 py-2.5">
                <span className="h-2 w-2 rounded-full bg-silver" />
                <span className="flex-1 text-[14.5px] font-semibold">{x}</span>
                <button onClick={() => setExtras((e) => e.filter((_, i) => i !== k))} aria-label="Remove" className="rounded p-1 text-steel hover:text-orange"><X className="h-4 w-4" /></button>
              </motion.li>
            ))}
          </AnimatePresence>
        </ul>
        <form onSubmit={(e) => { e.preventDefault(); addExtra(); }} className="mt-2 flex gap-2">
          <input value={draftExtra} onChange={(e) => setDraftExtra(e.target.value.slice(0, 80))} placeholder={t('qt_extra_ph')} aria-label={t('qt_extra')}
            className="min-w-0 flex-1 rounded-xl border-2 border-graphite-3 bg-graphite-2 px-3.5 py-2.5 text-[16px] outline-none placeholder:text-steel focus:border-orange" />
          <button type="submit" disabled={draftExtra.trim().length < 2} className="btn-ghost px-3.5" aria-label={t('qt_add')}><Plus className="h-5 w-5" /></button>
        </form>
      </Block>

      {/* note + photo */}
      <Block n={3} title={t('qt_note')}>
        <textarea value={note} onChange={(e) => setNote(e.target.value.slice(0, 400))} rows={3} placeholder={t('qt_note_ph')} aria-label={t('qt_note')}
          className="w-full resize-none rounded-xl border-2 border-graphite-3 bg-graphite-2 p-3.5 text-[16px] outline-none placeholder:text-steel focus:border-orange" />
        <button onClick={() => setPhoto((p) => !p)} aria-pressed={photo} className={`mt-2 flex w-full items-center gap-3 rounded-xl border-2 p-3 text-left transition-colors ${photo ? 'border-orange bg-orange/10' : 'border-graphite-3 bg-graphite-2'}`}>
          <span className={`grid h-10 w-10 shrink-0 place-items-center rounded-lg ${photo ? 'bg-orange text-carbon' : 'bg-graphite text-orange'}`}><Camera className="h-5 w-5" /></span>
          <span className="flex-1"><span className="block text-[14.5px] font-bold">{t('qt_photo')}</span><span className="block text-[12px] text-steel">{t('qt_photo_d')}</span></span>
          {photo && <Check className="h-5 w-5 text-orange" />}
        </button>
        <input value={name} onChange={(e) => setName(e.target.value.slice(0, 40))} placeholder={t('qt_name')} aria-label={t('qt_name')} autoComplete="given-name"
          className="mt-2 w-full rounded-xl border-2 border-graphite-3 bg-graphite-2 px-3.5 py-2.5 text-[16px] outline-none placeholder:text-steel focus:border-orange" />
      </Block>

      {/* preview */}
      <Block n={4} title={t('qt_preview')}>
        <div className="relative rounded-2xl rounded-tr-sm bg-[#103529] p-3.5 text-[14px] leading-relaxed text-[#E7F6EE] shadow-card">
          <pre className="whitespace-pre-wrap font-sans">{msg}</pre>
        </div>
        <p className="mt-2 flex items-center gap-1.5 text-[12px] text-steel"><Lock className="h-3.5 w-3.5" />{t('qt_privacy')}</p>
        {!link && <p className="mt-3 rounded-xl border border-orange/30 bg-orange/10 p-3 text-[13px] text-silver">{t('qt_wa_missing')}</p>}
      </Block>

      <div className="pb-safe fixed inset-x-0 bottom-0 z-40 bg-gradient-to-t from-carbon via-carbon/95 to-carbon/0 px-4 pt-6">
        <div className="mx-auto grid max-w-md grid-cols-[auto_1fr] gap-2 pb-3">
          <button onClick={copy} aria-label={t('qt_copy')} className="btn-ghost px-4">{copied ? <><Check className="h-5 w-5 text-ok" />{t('copied')}</> : <><Copy className="h-5 w-5" />{t('copy')}</>}</button>
          {link ? (
            <a href={link} target="_blank" rel="noopener noreferrer" className="btn whitespace-nowrap bg-[#25D366] text-carbon"><MessageCircle className="h-5 w-5" />{t('qt_send')}</a>
          ) : (
            <button disabled aria-disabled className="btn whitespace-nowrap bg-graphite text-steel"><MessageCircle className="h-5 w-5" />{t('qt_send')}</button>
          )}
        </div>
      </div>
    </div>
  );
}

function Block({ n, title, action, children }: { n: number; title: string; action?: React.ReactNode; children: React.ReactNode }) {
  return (
    <section className="mt-6">
      <div className="mb-2 flex items-center gap-2">
        <span className="grid h-6 w-6 place-items-center rounded-md bg-orange font-display text-[13px] font-extrabold text-carbon">{n}</span>
        <h2 className="h-display flex-1 text-[19px] italic">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
