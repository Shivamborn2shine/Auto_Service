import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, useReducedMotion } from 'framer-motion';
import { ArrowRight, X } from 'lucide-react';
import { useI18n } from '../i18n/I18n';

/**
 * "Pit Stop" review invite shown once per session right after the intro.
 * A race-start light gantry counts down (5 reds → all green = GO), then the CTA revs.
 * It's an invitation only: no rating here, no gating — everyone gets the same review flow.
 */
const STEP = 0.32; // seconds between red lights

export function ReviewPrompt({ onClose }: { onClose: () => void }) {
  const { t } = useI18n();
  const nav = useNavigate();
  const reduce = useReducedMotion();
  const [lit, setLit] = useState(reduce ? 5 : 0); // reds on
  const [go, setGo] = useState(!!reduce);

  useEffect(() => {
    if (reduce) return;
    const ids = [1, 2, 3, 4, 5].map((n) => setTimeout(() => setLit(n), 350 + n * STEP * 1000));
    ids.push(setTimeout(() => setGo(true), 350 + 5 * STEP * 1000 + 550));
    return () => ids.forEach(clearTimeout);
  }, [reduce]);

  useEffect(() => {
    const k = (e: KeyboardEvent) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', k);
    return () => window.removeEventListener('keydown', k);
  }, [onClose]);

  const start = () => { onClose(); nav('/review'); };

  return (
    <motion.div className="fixed inset-0 z-[65] flex items-end justify-center bg-black/70 backdrop-blur-[3px] md:items-center"
      initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={onClose}>
      <motion.div role="dialog" aria-modal="true" aria-labelledby="rp-title" onClick={(e) => e.stopPropagation()}
        initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', stiffness: 260, damping: 30 }}
        className="pb-safe relative w-full max-w-md overflow-hidden rounded-t-[26px] border-t border-white/10 bg-graphite-2 md:rounded-[26px] md:border">
        {/* chequered flag strip */}
        <div aria-hidden className="h-3 w-full opacity-90" style={{ background: 'repeating-conic-gradient(#F7F7F7 0 25%, #101114 0 50%) 0 0 / 12px 12px' }} />
        <div className="carbon absolute inset-x-0 top-3 h-40 opacity-50" aria-hidden />
        <div className="absolute -right-16 top-6 h-44 w-44 rounded-full bg-orange/25 blur-3xl" aria-hidden />

        <button onClick={onClose} aria-label={t('close')} className="absolute right-3 top-6 z-10 rounded-full bg-black/40 p-2 text-silver hover:text-snow"><X className="h-5 w-5" /></button>

        <div className="relative px-5 pb-5 pt-5">
          {/* race-start gantry */}
          <div className="mx-auto flex w-fit items-center gap-2.5 rounded-xl border border-white/10 bg-[#0B0C0E] px-3.5 py-2.5 shadow-card" aria-hidden>
            {[1, 2, 3, 4, 5].map((n) => {
              const on = go || lit >= n;
              const color = go ? '#3DDC84' : '#FF2D2D';
              return (
                <motion.span key={n} className="relative grid h-7 w-7 place-items-center rounded-full"
                  style={{ background: on ? color : '#25282D', boxShadow: on ? `0 0 14px 2px ${color}88` : 'inset 0 2px 4px rgba(0,0,0,.6)' }}
                  animate={on && !reduce ? { scale: [0.8, 1.12, 1] } : { scale: 1 }} transition={{ duration: 0.25 }}>
                  <span className="absolute left-1.5 top-1 h-2 w-2.5 rounded-full bg-white/30" />
                </motion.span>
              );
            })}
          </div>
          <motion.div className="mt-2 text-center font-display text-[13px] font-extrabold uppercase tracking-[.35em]"
            animate={{ color: go ? '#3DDC84' : '#8A9099' }}>
            {go ? t('rp_go') : t('rp_ready')}
          </motion.div>

          <div className="eyebrow mt-4 text-center">{t('rp_eyebrow')}</div>
          <h2 id="rp-title" className="h-display mt-1.5 text-center text-[34px] italic leading-[.95]">{t('rp_title')}</h2>
          <p className="mx-auto mt-2.5 max-w-xs text-center text-[14.5px] text-silver/85">{t('rp_sub')}</p>

          <ul className="mt-4 grid grid-cols-3 gap-2 text-center" aria-label={t('rp_how')}>
            {[['⏱️', t('rp_p1')], ['🗣️', t('rp_p2')], ['⭐', t('rp_p3')]].map(([e, s], i) => (
              <motion.li key={i} initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.25 + i * 0.08 }}
                className="rounded-xl bg-carbon px-1.5 py-2.5 text-[11.5px] font-semibold leading-tight text-silver">
                <div className="mb-1 text-lg">{e}</div>{s}
              </motion.li>
            ))}
          </ul>

          <motion.button onClick={start} whileTap={{ scale: 0.97 }}
            animate={go ? { scale: [1, 1.025, 1], boxShadow: ['0 10px 24px -10px rgba(255,92,0,.5)', '0 16px 36px -6px rgba(255,92,0,.85)', '0 10px 24px -10px rgba(255,92,0,.5)'] } : { scale: 1 }}
            transition={go ? { duration: 1.6, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.2 }}
            className={`relative mt-5 flex min-h-[56px] w-full items-center justify-center gap-2 overflow-hidden rounded-xl text-[16px] font-extrabold uppercase tracking-wide transition-colors ${go ? 'bg-orange text-carbon' : 'bg-graphite text-silver'}`}>
            {go && <motion.span aria-hidden className="absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-20deg] bg-white/25" animate={{ x: ['0%', '450%'] }} transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.5 }} />}
            <span className="relative flex items-center gap-2">{t('rp_cta')}<ArrowRight className="h-5 w-5" /></span>
          </motion.button>
          <button onClick={onClose} className="mt-2 w-full py-2.5 text-[13.5px] font-bold text-steel hover:text-snow">{t('rp_later')}</button>
        </div>
      </motion.div>
    </motion.div>
  );
}
