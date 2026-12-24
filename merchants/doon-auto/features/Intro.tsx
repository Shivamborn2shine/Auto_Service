import { useEffect, useRef, useState } from 'react';
import { animate, motion, useMotionValue, useReducedMotion, useTransform } from 'framer-motion';
import { Volume2, VolumeX } from 'lucide-react';
import { Gauge, angleFor } from '../components/Gauge';
import { useI18n } from '../i18n/I18n';
import { business } from '../data/business';
import { store } from '../lib/storage';

/**
 * "Ignite Your Ride" — ~2.5s, skippable from the first frame (button, tap, Esc), shown once per session.
 * The page is already rendered underneath; this overlay never blocks it. Sound is off by default and
 * only ever starts from the rider's own tap. Reduced motion → a static lit cluster + logo for a moment.
 */
const TOTAL = 2.5; // seconds, on a device that starts animating straight away

export default function Intro({ onDone }: { onDone: () => void }) {
  const reduce = useReducedMotion();
  const { t, lang } = useI18n();
  const needle = useMotionValue(0);
  const deg = useTransform(needle, angleFor);
  const [lit, setLit] = useState(reduce ? 1 : 0);
  const [sound, setSound] = useState(false);
  const ctx = useRef<AudioContext | null>(null);

  useEffect(() => {
    if (reduce) { needle.set(0.1); const id = setTimeout(onDone, 900); return () => clearTimeout(id); }
    // ignition → sweep to max → settle → rev blip → idle
    const a = animate(needle, [0, 0, 1, 1, 0.1, 0.1, 0.58, 0.14], { duration: 1.75, times: [0, 0.18, 0.46, 0.52, 0.7, 0.74, 0.84, 1], ease: 'easeInOut' });
    const on = setTimeout(() => setLit(1), 320); // ticks light in step with the needle sweep (CSS stagger)
    // Leave once the sweep has finished and the logo had its moment — tied to the animation, not the clock,
    // so a busy first frame can't cut the logo off. Hard cap so it can never linger.
    let hold: ReturnType<typeof setTimeout> | undefined;
    void a.then(() => { hold = setTimeout(onDone, (TOTAL - 1.75) * 1000); });
    const cap = setTimeout(onDone, 4000);
    return () => { a.stop(); clearTimeout(on); clearTimeout(hold); clearTimeout(cap); };
  }, [reduce, needle, onDone]);

  useEffect(() => {
    const key = (e: KeyboardEvent) => e.key === 'Escape' && onDone();
    window.addEventListener('keydown', key);
    return () => { window.removeEventListener('keydown', key); void ctx.current?.close().catch(() => {}); };
  }, [onDone]);

  const toggleSound = (e: React.MouseEvent) => {
    e.stopPropagation();
    const on = !sound; setSound(on); store.set('sound', on);
    if (on) ctx.current = rev();
    else { void ctx.current?.close().catch(() => {}); ctx.current = null; }
  };

  return (
    <motion.div className="fixed inset-0 z-[60] grid touch-manipulation place-items-center overflow-hidden bg-[#08090B]"
      initial={{ opacity: 1 }} exit={{ opacity: 0, scale: 1.04, transition: { duration: 0.4, ease: [0.7, 0, 0.3, 1] } }}
      onClick={onDone} role="dialog" aria-label={t('ignite')}>
      <div className="carbon absolute inset-0 opacity-60" aria-hidden />

      {/* headlight flash */}
      {!reduce && (
        <motion.div aria-hidden className="absolute inset-0"
          style={{ background: 'radial-gradient(circle at 50% 42%, rgba(255,246,214,.95) 0%, rgba(255,160,60,.35) 22%, rgba(0,0,0,0) 55%)' }}
          initial={{ opacity: 0 }} animate={{ opacity: [0, 0, 1, 0.15, 0] }} transition={{ duration: 1.9, times: [0, 0.6, 0.68, 0.8, 1] }} />
      )}

      <div className="relative flex flex-col items-center px-6">
        {/* tell-tale lights = ignition on */}
        <div className="mb-3 flex gap-3" aria-hidden>
          {[['N', '#3DDC84'], ['⚡', '#FF5C00'], ['OIL', '#FF5C00'], ['≡D', '#59B7FF']].map(([s, c], i) => (
            <motion.span key={s} className="font-display text-xs font-extrabold" style={{ color: c }}
              initial={{ opacity: reduce ? 1 : 0.12 }} animate={reduce ? {} : { opacity: [0.12, 1, 1, i === 0 ? 1 : 0.18] }}
              transition={{ duration: 1.2, times: [0, 0.12, 0.6, 1], delay: 0.05 * i }}>{s}</motion.span>
          ))}
        </div>

        <motion.div initial={reduce ? false : { scale: 0.92, opacity: 0 }} animate={reduce ? {} : { scale: 1, opacity: 1, x: [0, 0, -3, 3, -2, 2, 0] }}
          transition={{ duration: 1.75, times: [0, 0.74, 0.78, 0.82, 0.86, 0.9, 1], scale: { duration: 0.35 }, opacity: { duration: 0.25 } }}
          className="relative">
          <Gauge lit={lit} needle={deg} stagger={reduce ? 0 : 12} className="h-[190px] w-[190px] sm:h-[230px] sm:w-[230px]" />
          <motion.div aria-hidden className="absolute -inset-4 -z-10 rounded-full bg-orange/30 blur-2xl" initial={{ opacity: 0 }} animate={{ opacity: reduce ? 0.5 : [0, 0.8, 0.4] }} transition={{ duration: 1.4, delay: 0.3 }} />
        </motion.div>

        <motion.div className="mt-6 text-center" initial={reduce ? false : { opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: reduce ? 0 : 1.45, duration: 0.4 }}>
          <div className="h-display text-[46px] italic leading-none text-snow sm:text-6xl">Doon Auto</div>
          <div className="mt-1.5 flex items-center justify-center gap-3">
            <motion.span className="stripes h-2 w-14 origin-left skew-x-[-20deg]" initial={reduce ? false : { scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: reduce ? 0 : 1.6, duration: 0.35 }} />
            <span className="h-display text-[24px] italic tracking-[.34em] text-orange">Service</span>
          </div>
          <div className="mt-3 text-[11px] font-bold uppercase tracking-[.25em] text-silver/80">{business.tagline[lang]}</div>
        </motion.div>
      </div>

      <div className="absolute inset-x-0 top-[max(14px,env(safe-area-inset-top))] flex items-center justify-between px-4">
        <button onClick={toggleSound} aria-pressed={sound} className="flex items-center gap-1.5 rounded-lg bg-white/10 px-3 py-2 text-xs font-bold text-silver backdrop-blur">
          {sound ? <Volume2 className="h-4 w-4 text-orange" /> : <VolumeX className="h-4 w-4" />}{sound ? t('sound_on') : t('sound_off')}
        </button>
        <button onClick={(e) => { e.stopPropagation(); onDone(); }} className="rounded-lg bg-white/10 px-4 py-2 text-sm font-bold uppercase tracking-wide text-snow backdrop-blur hover:bg-white/20">
          {t('skip')} →
        </button>
      </div>
      <p className="absolute bottom-[max(18px,env(safe-area-inset-bottom))] text-[11px] text-steel">{t('tap_skip')}</p>
    </motion.div>
  );
}

/** Tiny synthesized engine rev (WebAudio). Started only from a user tap. */
function rev(): AudioContext | null {
  try {
    const AC = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    const ac = new AC();
    const now = ac.currentTime;
    const gain = ac.createGain(); gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.18, now + 0.08); gain.gain.exponentialRampToValueAtTime(0.12, now + 0.6); gain.gain.exponentialRampToValueAtTime(0.0001, now + 1.4);
    const lp = ac.createBiquadFilter(); lp.type = 'lowpass'; lp.frequency.value = 700;
    [1, 1.5].forEach((m) => {
      const o = ac.createOscillator(); o.type = 'sawtooth';
      o.frequency.setValueAtTime(48 * m, now); o.frequency.exponentialRampToValueAtTime(150 * m, now + 0.45); o.frequency.exponentialRampToValueAtTime(62 * m, now + 1.3);
      o.connect(lp); o.start(now); o.stop(now + 1.45);
    });
    lp.connect(gain); gain.connect(ac.destination);
    return ac;
  } catch { return null; }
}
