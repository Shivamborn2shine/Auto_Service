import { useState } from 'react';
import { Link } from 'react-router-dom';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, ChevronRight, ShieldAlert } from 'lucide-react';
import { useI18n } from '../i18n/I18n';
import { brands, brandById, ideasFor, vehicleLabel, type Vehicle } from '../data/vehicles';
import { catById } from '../data/catalogue';
import { tx } from '../data/types';
import { useRide } from '../lib/ride';
import { Breathe, Progress, Q, slide } from '../components/Flow';
import { CAT_ICON } from '../components/Brand';
import { Gauge, angleFor } from '../components/Gauge';

type Step = 'brand' | 'model' | 'ready';

export default function Garage() {
  const { t, lang } = useI18n();
  const { vehicle, setVehicle } = useRide();
  const [step, setStep] = useState<Step>(vehicle ? 'ready' : 'brand');
  const [dir, setDir] = useState(1);
  const [brandId, setBrandId] = useState(vehicle?.brandId ?? '');
  const [custom, setCustom] = useState(vehicle?.custom ?? '');
  const go = (s: Step, d = 1) => { setDir(d); setStep(s); window.scrollTo({ top: 0 }); };
  const brand = brandById(brandId);
  const choose = (v: Vehicle) => { setVehicle(v); go('ready'); };
  const idx = { brand: 0, model: 1, ready: 2 }[step];

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-60px)] max-w-md flex-col px-4 pb-32">
      <Progress i={idx} n={3} onBack={() => go(step === 'ready' ? 'model' : 'brand', -1)} />
      <div className="relative mt-6 flex-1 overflow-x-clip">
        <AnimatePresence mode="popLayout" custom={dir} initial={false}>
          <motion.section key={step} custom={dir} variants={slide} initial="enter" animate="center" exit="exit" transition={{ type: 'spring', stiffness: 260, damping: 30 }}>
            {step === 'brand' && (
              <>
                <Q title={t('g_brand')} sub={t('g_brand_sub')} />
                <div className="mt-6 grid grid-cols-2 gap-2.5">
                  {brands.map((b, k) => (
                    <motion.button key={b.id} initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: k * 0.03 }} whileTap={{ scale: 0.95 }}
                      onClick={() => { setBrandId(b.id); if (b.id !== brandId) setCustom(''); setTimeout(() => go('model'), 250); }} aria-pressed={brandId === b.id}
                      className={`brushed relative flex min-h-[64px] items-center gap-2.5 rounded-xl border-2 px-3 text-left transition-colors ${brandId === b.id ? 'border-orange' : 'border-white/[.06]'}`}>
                      <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-md font-display text-[15px] font-extrabold ${brandId === b.id ? 'bg-orange text-carbon' : 'bg-carbon text-orange'}`}>{b.id === 'other' ? '?' : b.name.split(' ').map((w) => w[0]).join('').slice(0, 2)}</span>
                      <span className="text-[15px] font-bold leading-tight">{b.id === 'other' ? (lang === 'hi' ? 'अन्य' : 'Other') : b.name}</span>
                    </motion.button>
                  ))}
                </div>
              </>
            )}

            {step === 'model' && brand && (
              <>
                <Q title={brand.id === 'other' ? t('g_other_ph').split(',')[0] : `${brand.name} · ${t('g_model')}`} sub={t('g_model_sub')} />
                {(['motorcycle', 'scooter'] as const).map((kind) => {
                  const list = brand.models.filter((m) => (kind === 'scooter') === (m.seg === 'scooter'));
                  if (!list.length) return null;
                  return (
                    <div key={kind} className="mt-5">
                      <div className="mb-2 text-[11px] font-extrabold uppercase tracking-[.2em] text-steel">{t(kind)}</div>
                      <div className="grid grid-cols-2 gap-2">
                        {list.map((m) => (
                          <motion.button key={m.id} whileTap={{ scale: 0.95 }} onClick={() => choose({ brandId: brand.id, modelId: m.id })} aria-pressed={vehicle?.modelId === m.id}
                            className={`flex min-h-[48px] items-center justify-between gap-1 rounded-xl border-2 px-3 text-left text-[14px] font-semibold ${vehicle?.modelId === m.id ? 'border-orange bg-orange/10' : 'border-graphite-3 bg-graphite-2'}`}>
                            {m.name}{vehicle?.modelId === m.id ? <Check className="h-4 w-4 text-orange" /> : <ChevronRight className="h-4 w-4 text-steel" />}
                          </motion.button>
                        ))}
                      </div>
                    </div>
                  );
                })}
                <label className="mt-6 block">
                  <span className="text-[11px] font-extrabold uppercase tracking-[.2em] text-steel">{t('g_type')}</span>
                  <input value={custom} onChange={(e) => setCustom(e.target.value.slice(0, 40))} placeholder={brand.id === 'other' ? t('g_other_ph') : t('g_model_ph')}
                    className="mt-2 w-full rounded-xl border-2 border-graphite-3 bg-graphite-2 px-4 py-3 text-[16px] outline-none placeholder:text-steel focus:border-orange" />
                </label>
              </>
            )}

            {step === 'ready' && vehicle && <Ready v={vehicle} onReset={() => { setBrandId(''); go('brand', -1); }} />}
          </motion.section>
        </AnimatePresence>
      </div>

      {step === 'model' && brand && (
        <div className="pb-safe fixed inset-x-0 bottom-0 z-40 bg-gradient-to-t from-carbon via-carbon/95 to-carbon/0 px-4 pt-6">
          <div className="mx-auto max-w-md pb-3">
            <Breathe on={custom.trim().length > 1} disabled={custom.trim().length < 2} onClick={() => choose({ brandId: brand.id, custom: custom.trim() })}>{t('cont')}<ArrowRight className="h-5 w-5" /></Breathe>
          </div>
        </div>
      )}
      {step === 'ready' && <p className="sr-only" role="status">{vehicleLabel(vehicle)}</p>}
    </div>
  );
}

function Ready({ v, onReset }: { v: Vehicle; onReset: () => void }) {
  const { t, lang } = useI18n();
  const ideas = ideasFor(v).slice(0, 6);
  return (
    <>
      <div className="carbon relative overflow-hidden rounded-2xl border border-white/[.06] p-4">
        <div className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-orange/25 blur-2xl" aria-hidden />
        <div className="relative flex items-center gap-4">
          <motion.div initial={{ rotate: -20, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }}><Gauge lit={0.6} needleDeg={angleFor(0.6)} className="h-20 w-20" /></motion.div>
          <div className="min-w-0">
            <div className="eyebrow">{t('g_ready')}</div>
            <div className="h-display mt-1 text-[28px] italic leading-none">{vehicleLabel(v)}</div>
            <button onClick={onReset} className="mt-2 text-[13px] font-bold text-orange underline-offset-2 hover:underline">{t('g_reset')}</button>
          </div>
        </div>
      </div>
      <h2 className="h-display mt-6 text-[22px] italic">{t('g_ideas')}</h2>
      <p className="text-[13px] text-silver/70">{t('g_ready_sub')}</p>
      <div className="mt-3 grid gap-2">
        {ideas.map((id, k) => {
          const c = catById(id)!;
          const Icon = CAT_ICON[id];
          return (
            <motion.div key={id} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.06 * k }}>
              <Link to={`/products?cat=${id}`} className="card flex items-center gap-3 p-3 tap hover:border-orange/40">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg bg-graphite text-orange"><Icon className="h-5 w-5" /></span>
                <span className="min-w-0 flex-1"><span className="block text-[15px] font-bold">{tx(c.name, lang)}</span><span className="block truncate text-[12.5px] text-steel">{tx(c.blurb, lang)}</span></span>
                <ChevronRight className="h-5 w-5 text-steel" />
              </Link>
            </motion.div>
          );
        })}
      </div>
      <p className="mt-3 flex items-start gap-2 rounded-xl border border-orange/30 bg-orange/10 p-3 text-[13px] text-silver"><ShieldAlert className="mt-0.5 h-4 w-4 shrink-0 text-orange" />{t('fit_note')}</p>
      <div className="mt-5 grid grid-cols-2 gap-2">
        <Link to="/build" className="btn-orange">{t('q_build')}</Link>
        <Link to="/quote" className="btn-ghost">{t('q_quote')}</Link>
      </div>
    </>
  );
}
