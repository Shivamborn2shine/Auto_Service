import { useEffect, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Check, Copy, Pencil, RefreshCw } from 'lucide-react';
import { useI18n, LANGS } from '../i18n/I18n';
import { categories, type CatId } from '../data/catalogue';
import { tx, type Lang } from '../data/types';
import { BAD, CLOSERS, GOOD, HIGHLIGHTS, MOODS, MOOD_EMOJI, type Chip, type Mood } from '../data/reviewChips';
import type { ReviewInput } from '../lib/composeReview';
import { generateReview, type Draft } from '../lib/reviewApi';
import { business } from '../data/business';
import { copyNow, startGoogleReview } from '../lib/googleReview';
import { Breathe, Progress, Q, Seg, slide } from '../components/Flow';
import { CAT_ICON } from '../components/Brand';
import { Gauge, angleFor } from '../components/Gauge';
import type { Key } from '../i18n/strings';

/**
 * Calm review flow: one question per screen · feeling first · big targets · optional steps say "Skip" ·
 * Continue revs once there's an answer · the draft writes itself on the last screen.
 * No star gating — stars are chosen on Google. Negatives are always kept.
 */
const STEPS = ['mood', 'got', 'love', 'better', 'words', 'ready'] as const;
type Step = (typeof STEPS)[number];
const AUTO_SKIP_MS = 3000;
const MOOD_NEEDLE: Record<Mood, number> = { loved: 0.95, good: 0.7, mixed: 0.45, meh: 0.18 };

export default function Review() {
  const { t, lang } = useI18n();
  const [i, setI] = useState(0);
  const [dir, setDir] = useState(1);
  const [mood, setMood] = useState<Mood | null>(null);
  const [cats, setCats] = useState<CatId[]>([]);
  const [good, setGood] = useState<string[]>([]);
  const [hl, setHl] = useState<string[]>([]);
  const [bad, setBad] = useState<string[]>([]);
  const [allGood, setAllGood] = useState(false);
  const [note, setNote] = useState('');
  const [hold, setHold] = useState(false); // rider tapped the own-words box → never auto-skip
  const autoSkipped = useRef(false);
  const [rLang, setRLang] = useState<Lang>(lang);
  const [length, setLength] = useState<'short' | 'detailed'>('short');
  const [draft, setDraft] = useState<Draft | null>(null);
  const [text, setText] = useState('');
  const [busy, setBusy] = useState(false);
  const [seed, setSeed] = useState(() => Math.floor(Math.random() * 1e6));
  const [copied, setCopied] = useState(false);
  useEffect(() => { setRLang(lang); }, [lang]);

  const step: Step = STEPS[i];
  const hlChips = useMemo(() => cats.flatMap((c) => HIGHLIGHTS[c] ?? []), [cats]);
  useEffect(() => { setHl((h) => h.filter((id) => hlChips.some((c) => c.id === id))); }, [hlChips]);

  const go = (n: number) => { if (n < 0 || n >= STEPS.length) return; setDir(n > i ? 1 : -1); setI(n); window.scrollTo({ top: 0 }); };
  const next = () => go(i + 1);
  const tog = <T extends string,>(set: React.Dispatch<React.SetStateAction<T[]>>) => (id: T) => set((s) => (s.includes(id) ? s.filter((x) => x !== id) : [...s, id]));

  const input: ReviewInput = { vehicle: '', cats, mood, good, bad, highlights: hl, note, lang: rLang, length };
  const reqRef = useRef(0);
  const write = async (s: number) => {
    const id = ++reqRef.current; setBusy(true); setCopied(false);
    const d = await generateReview(input, s);
    if (id !== reqRef.current) return;
    setDraft(d); setText(d.text); setSeed(s); setBusy(false);
  };
  useEffect(() => { if (step === 'ready') void write(seed); }, [step, rLang, length]); // eslint-disable-line react-hooks/exhaustive-deps

  // The own-words step is optional: if the rider doesn't touch it, glide on after 3 s (first visit only).
  const autoSkip = step === 'words' && !hold && !note && !autoSkipped.current;
  useEffect(() => {
    if (!autoSkip) return;
    const id = setTimeout(() => { autoSkipped.current = true; setDir(1); setI(STEPS.indexOf('ready')); window.scrollTo({ top: 0 }); }, AUTO_SKIP_MS);
    return () => clearTimeout(id);
  }, [autoSkip]);
  useEffect(() => { if (step !== 'words' && i > STEPS.indexOf('words')) autoSkipped.current = true; }, [step, i]);

  const answered = { mood: !!mood, got: cats.length > 0, love: good.length + hl.length > 0, better: bad.length > 0 || allGood, words: note.trim().length > 0, ready: true }[step];
  const loveChips = useMemo(() => {
    const primary = [...GOOD.slice(0, 4), ...hlChips.slice(0, 3), CLOSERS[0]];
    const rest = [...GOOD, ...hlChips, ...CLOSERS].filter((c) => !primary.includes(c));
    return { list: [...primary, ...rest], limit: primary.length };
  }, [hlChips]);
  const title = step === 'love' && (mood === 'mixed' || mood === 'meh') ? t('q_love_meh') : t(`q_${step}` as Key);

  return (
    <div className="mx-auto flex min-h-[calc(100dvh-60px)] max-w-md flex-col px-4 pb-36">
      <Progress i={i} n={STEPS.length} onBack={() => go(i - 1)} />
      <div className="relative mt-6 flex-1 overflow-x-clip">
        <AnimatePresence mode="popLayout" custom={dir} initial={false}>
          <motion.section key={step} custom={dir} variants={slide} initial="enter" animate="center" exit="exit" transition={{ type: 'spring', stiffness: 260, damping: 30 }} className="w-full">
            <Q title={title} sub={t(`q_${step}_sub` as Key)} />

            {step === 'mood' && (
              <>
                <div className="mt-6 grid grid-cols-2 gap-3" role="radiogroup">
                  {MOODS.map((m, k) => (
                    <motion.button key={m} role="radio" aria-checked={mood === m} initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.05 * k }} whileTap={{ scale: 0.95 }}
                      onClick={() => { setMood(m); setTimeout(() => { setDir(1); setI(1); }, 520); }}
                      className={`carbon relative flex aspect-[5/4] flex-col items-center justify-center gap-1 overflow-hidden rounded-2xl border-2 transition-colors ${mood === m ? 'border-orange shadow-glow' : 'border-white/[.06]'}`}>
                      <Gauge lit={mood === m ? MOOD_NEEDLE[m] : 0} needleDeg={angleFor(mood === m ? MOOD_NEEDLE[m] : 0)} className="h-16 w-16" />
                      <span className="flex items-center gap-1.5 text-[15px] font-bold"><span>{MOOD_EMOJI[m]}</span>{t(`mood_${m}` as Key)}</span>
                    </motion.button>
                  ))}
                </div>
                <button onClick={() => startGoogleReview()} className="mx-auto mt-8 flex items-center gap-2 text-[13px] font-semibold text-silver/80 underline-offset-4 hover:underline"><GoogleG small />{t('write_own')}</button>
              </>
            )}

            {step === 'got' && (
              <div className="mt-5 grid grid-cols-2 gap-2">
                {categories.map((c, k) => {
                  const Icon = CAT_ICON[c.id];
                  const on = cats.includes(c.id);
                  return (
                    <motion.button key={c.id} initial={{ opacity: 0, scale: 0.94 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: k * 0.025 }} whileTap={{ scale: 0.95 }}
                      onClick={() => tog(setCats)(c.id)} aria-pressed={on}
                      className={`flex min-h-[54px] items-center gap-2.5 rounded-xl border-2 px-3 text-left text-[14px] font-bold leading-tight transition-colors ${on ? 'border-orange bg-orange text-carbon' : 'border-graphite-3 bg-graphite-2'}`}>
                      <Icon className={`h-5 w-5 shrink-0 ${on ? '' : 'text-orange'}`} />{tx(c.name, lang)}
                    </motion.button>
                  );
                })}
              </div>
            )}

            {step === 'love' && <Chips chips={loveChips.list} sel={[...hl, ...good]} onTog={(id) => (hlChips.some((c) => c.id === id) ? tog(setHl)(id) : tog(setGood)(id))} lang={lang} limit={loveChips.limit} />}

            {step === 'better' && (
              <>
                <motion.button whileTap={{ scale: 0.97 }} aria-pressed={allGood}
                  onClick={() => { setAllGood(true); setBad([]); setTimeout(() => { setDir(1); setI(STEPS.indexOf('words')); }, 380); }}
                  className={`mt-5 flex w-full items-center gap-3 rounded-xl border-2 px-4 py-3.5 text-left font-bold transition-colors ${allGood ? 'border-ok bg-ok/10' : 'border-graphite-3 bg-graphite-2'}`}>
                  <span className="text-2xl">👌</span>{t('all_good')}{allGood && <Check className="ml-auto h-5 w-5 text-ok" />}
                </motion.button>
                <Chips chips={BAD} sel={bad} onTog={(id) => { setAllGood(false); tog(setBad)(id); }} lang={lang} limit={BAD.length} dark />
              </>
            )}

            {step === 'words' && (
              <>
                <textarea value={note} onChange={(e) => setNote(e.target.value.slice(0, 300))} onFocus={() => setHold(true)} onPointerDown={() => setHold(true)}
                  rows={4} placeholder={t('words_ph')}
                  className="mt-5 w-full resize-none rounded-2xl border-2 border-graphite-3 bg-graphite-2 p-4 text-[16px] leading-relaxed outline-none placeholder:text-steel focus:border-orange" />
                {autoSkip && <p className="mt-2 text-[12.5px] text-steel">{t('auto_skip_hint')}</p>}
              </>
            )}

            {step === 'ready' && (
              <div className="mt-5">
                <div className="flex gap-2">
                  <Seg items={LANGS.map((l) => ({ id: l.id, label: l.label }))} value={rLang} onChange={(v) => setRLang(v as Lang)} id="rl" />
                  <Seg items={[{ id: 'short', label: t('len_short') }, { id: 'detailed', label: t('len_detailed') }]} value={length} onChange={(v) => setLength(v as 'short' | 'detailed')} id="len" />
                </div>
                <DraftCard draft={draft} text={text} setText={setText} busy={busy} onRegen={() => write(seed + 1)} />
                <p className="mt-3 text-center text-xs text-steel">⭐ {t('stars_note')}</p>
              </div>
            )}
          </motion.section>
        </AnimatePresence>
      </div>

      <div className="pb-safe fixed inset-x-0 bottom-0 z-40 bg-gradient-to-t from-carbon via-carbon/95 to-carbon/0 px-4 pt-6">
        <div className="mx-auto max-w-md pb-3">
          {step === 'ready' ? (
            <Breathe on={!busy && !!text} onClick={() => { startGoogleReview(text); setCopied(true); }} disabled={busy || !text}>
              {copied ? <><Check className="h-5 w-5" />{t('copied')}</> : <><GoogleG />{t('copy_open')}</>}
            </Breathe>
          ) : step === 'mood' ? (
            <Breathe on={!!mood} onClick={next} disabled={!mood}>{t('cont')}<ArrowRight className="h-5 w-5" /></Breathe>
          ) : answered ? (
            <Breathe on onClick={next}>{t('cont')}<ArrowRight className="h-5 w-5" /></Breathe>
          ) : (
            <button onClick={next} className="btn relative w-full overflow-hidden border border-graphite-3 bg-graphite-2/90 uppercase tracking-wide text-silver">
              {autoSkip && <motion.span key={`as-${i}`} aria-hidden className="absolute inset-y-0 left-0 bg-orange/25" initial={{ width: '0%' }} animate={{ width: '100%' }} transition={{ duration: AUTO_SKIP_MS / 1000, ease: 'linear' }} />}
              <span className="relative">{t('skip_step')}</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
}

function Chips({ chips, sel, onTog, lang, limit, dark }: { chips: Chip[]; sel: string[]; onTog: (id: string) => void; lang: Lang; limit: number; dark?: boolean }) {
  const { t } = useI18n();
  const [all, setAll] = useState(false);
  const shown = all ? chips : chips.slice(0, limit).concat(chips.slice(limit).filter((c) => sel.includes(c.id)));
  return (
    <div className="mt-5">
      <div className="flex flex-wrap gap-2">
        {shown.map((c, k) => (
          <motion.button key={c.id} layout initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ delay: Math.min(k, 10) * 0.03 }}
            whileTap={{ scale: 0.92 }} onClick={() => onTog(c.id)} aria-pressed={sel.includes(c.id)} className={`chip ${dark ? 'chip-bad' : ''}`}>
            <span className="text-[17px]">{c.emoji}</span>{c.label[lang]}
          </motion.button>
        ))}
      </div>
      {chips.length > limit && <button onClick={() => setAll((a) => !a)} className="mt-4 text-sm font-bold text-orange">{all ? t('fewer_opts') : `+ ${t('more_opts')}`}</button>}
    </div>
  );
}

function DraftCard({ draft, text, setText, busy, onRegen }: { draft: Draft | null; text: string; setText: (s: string) => void; busy: boolean; onRegen: () => void }) {
  const { t } = useI18n();
  const [edit, setEdit] = useState(false);
  const [c, setC] = useState(false);
  useEffect(() => setEdit(false), [draft]);
  return (
    <div className="relative mt-4 overflow-hidden rounded-2xl border border-orange/25 bg-graphite-2 shadow-glow">
      <div className="flex items-center justify-between px-4 pt-3.5">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-md bg-orange text-[11px] font-extrabold text-carbon">You</span>
          <span className="text-[13px] font-bold">{business.name}</span>
        </div>
        {draft && <span className={`rounded-md px-2 py-0.5 text-[10px] font-extrabold ${draft.source === 'ai' ? 'bg-snow text-carbon' : 'bg-orange/15 text-orange'}`}>✦ {t(draft.source === 'ai' ? 'ai_badge' : 'smart_badge')}</span>}
      </div>
      <div className="relative min-h-[150px] px-4 pb-2 pt-3">
        {(busy || !draft) && (
          <div className="absolute inset-0 z-10 grid place-items-center bg-graphite-2/85 backdrop-blur-[2px]">
            <span className="flex items-center gap-2 font-bold text-orange">
              <motion.span animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 0.8, ease: 'linear' }} className="inline-block">⚙️</motion.span>{t('generating')}
            </span>
          </div>
        )}
        {edit ? (
          <textarea value={text} onChange={(e) => setText(e.target.value)} rows={Math.max(5, Math.ceil(text.length / 36))} aria-label={t('your_review')}
            className="w-full resize-none rounded-xl border border-graphite-3 bg-carbon p-3 text-[16px] leading-relaxed outline-none focus:border-orange" />
        ) : draft ? (
          <p className="text-[16px] leading-relaxed" onClick={() => setEdit(true)}>
            {text === draft.text ? draft.text.split(' ').map((w, k) => (
              <motion.span key={`${draft.text.length}-${k}`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: k * 0.02, duration: 0.25 }}>{w} </motion.span>
            )) : text}
          </p>
        ) : null}
      </div>
      <div className="flex border-t border-graphite-3">
        <button onClick={onRegen} disabled={busy} className="flex flex-1 items-center justify-center gap-1.5 py-3 text-[13px] font-bold disabled:opacity-50"><RefreshCw className={`h-4 w-4 ${busy ? 'animate-spin' : ''}`} />{t('regenerate')}</button>
        <span className="w-px bg-graphite-3" />
        <button onClick={() => setEdit((e) => !e)} className="flex flex-1 items-center justify-center gap-1.5 py-3 text-[13px] font-bold">{edit ? <><Check className="h-4 w-4" />{t('done')}</> : <><Pencil className="h-4 w-4" />{t('edit')}</>}</button>
        <span className="w-px bg-graphite-3" />
        <button onClick={() => { if (copyNow(text)) setC(true); else navigator.clipboard?.writeText(text).then(() => setC(true), () => {}); }} className="flex flex-1 items-center justify-center gap-1.5 py-3 text-[13px] font-bold">
          {c ? <><Check className="h-4 w-4 text-ok" />{t('copied')}</> : <><Copy className="h-4 w-4" />{t('copy')}</>}
        </button>
      </div>
    </div>
  );
}

const GoogleG = ({ small }: { small?: boolean }) => (
  <svg viewBox="0 0 48 48" className={`${small ? 'h-4 w-4' : 'h-6 w-6'} shrink-0`} aria-hidden><path fill="#FFC107" d="M43.6 20.5H42V20H24v8h11.3C33.7 32.7 29.2 36 24 36c-6.6 0-12-5.4-12-12s5.4-12 12-12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 12.9 4 4 12.9 4 24s8.9 20 20 20 20-8.9 20-20c0-1.3-.1-2.4-.4-3.5z"/><path fill="#FF3D00" d="m6.3 14.7 6.6 4.8C14.7 15.1 19 12 24 12c3.1 0 5.8 1.2 7.9 3.1l5.7-5.7C34 6.1 29.3 4 24 4 16.3 4 9.7 8.3 6.3 14.7z"/><path fill="#4CAF50" d="M24 44c5.2 0 9.9-2 13.4-5.2l-6.2-5.2C29.2 35.1 26.7 36 24 36c-5.2 0-9.6-3.3-11.3-7.9l-6.5 5C9.5 39.6 16.2 44 24 44z"/><path fill="#1976D2" d="M43.6 20.5H42V20H24v8h11.3c-.8 2.2-2.2 4.2-4.1 5.6l6.2 5.2C37 39.2 44 34 44 24c0-1.3-.1-2.4-.4-3.5z"/></svg>
);
