import { useEffect, useSyncExternalStore } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ExternalLink, Map, X } from 'lucide-react';
import { handoffStore, hasDirectReview, launchGoogleMaps, openGoogleSearchReview, platform } from '../lib/googleReview';
import { useI18n } from '../i18n/I18n';

const GoogleG = () => (
  <svg viewBox="0 0 48 48" className="h-12 w-12" aria-hidden><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>
);

/** Bottom sheet shown when we hand the rider to Google Maps: confirms the copy and shows the taps to post. */
export function GoogleHandoff() {
  const { t } = useI18n();
  const st = useSyncExternalStore(handoffStore.subscribe, handoffStore.get);
  useEffect(() => {
    if (!st.open) return;
    const k = (e: KeyboardEvent) => e.key === 'Escape' && handoffStore.close();
    window.addEventListener('keydown', k); return () => window.removeEventListener('keydown', k);
  }, [st.open]);
  const direct = hasDirectReview();
  const steps = platform() === 'android' ? [t('gh_app1'), t('gh_s2_search'), t('gh_s3')] // Google app on Android
    : direct ? [t('gh_s1'), t('gh_s2'), t('gh_s3')] : [t('gh_s1_search'), t('gh_s2_search'), t('gh_s3')];

  return (
    <AnimatePresence>
      {st.open && (
        <motion.div className="fixed inset-0 z-[70] flex items-end justify-center bg-black/60 md:items-center" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={handoffStore.close}>
          <motion.div role="dialog" aria-modal="true" aria-label={t('gh_opening')} onClick={(e) => e.stopPropagation()}
            initial={{ y: '100%' }} animate={{ y: 0 }} exit={{ y: '100%' }} transition={{ type: 'spring', stiffness: 300, damping: 32 }}
            className="pb-safe w-full max-w-md rounded-t-[24px] border-t border-white/10 bg-graphite-2 p-5 md:rounded-[24px]">
            <div className="flex items-start gap-3">
              <motion.div initial={{ y: -10, scale: 0.6 }} animate={{ y: [-10, 0, -4, 0], scale: 1 }} transition={{ duration: 0.6 }}><GoogleG /></motion.div>
              <div className="flex-1">
                <h2 className="h-display text-[24px] italic leading-tight">{st.copied === 'yes' ? t('gh_copied') : t('gh_opening')}</h2>
                {st.copied === 'yes' && <p className="mt-0.5 text-sm text-silver/80">{t('gh_opening')}</p>}
              </div>
              <button onClick={handoffStore.close} aria-label={t('close')} className="rounded-full bg-graphite p-2"><X className="h-5 w-5" /></button>
            </div>
            <ol className="mt-5 space-y-2.5">
              {steps.map((s, i) => (
                <motion.li key={i} initial={{ opacity: 0, x: 16 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.15 + i * 0.1 }} className="flex items-center gap-3 rounded-xl bg-carbon px-3.5 py-3">
                  <span className="grid h-7 w-7 shrink-0 place-items-center rounded-md bg-orange font-display text-[14px] font-extrabold text-carbon">{i + 1}</span>
                  <span className="text-[14px] font-semibold">{s}</span>
                </motion.li>
              ))}
            </ol>
            {st.copied === 'no' && (
              <div className="mt-4">
                <p className="text-sm font-semibold text-orange">{t('gh_not_copied')}</p>
                <p className="mt-2 select-all rounded-xl border border-graphite-3 bg-carbon p-3 text-[15px] leading-relaxed">{st.text}</p>
              </div>
            )}
            <div className="mt-5 grid gap-2">
              <button onClick={openGoogleSearchReview} className="btn-orange"><ExternalLink className="h-4 w-4" />{t('gh_again')}</button>
              <button onClick={() => launchGoogleMaps()} className="btn-ghost text-sm"><Map className="h-4 w-4" />{t('gh_maps')}</button>
              <p className="text-center text-[12px] text-steel">{t('gh_login_hint')}</p>
            </div>
            <p className="mt-3 text-center text-xs text-steel">⭐ {t('stars_note')}</p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
