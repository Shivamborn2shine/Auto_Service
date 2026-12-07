import { motion } from 'framer-motion';
import { ArrowLeft } from 'lucide-react';

/* Shared building blocks for the calm, one-question-per-screen flows (Review, My Garage). */

export const slide = {
  enter: (d: number) => ({ x: d > 0 ? '100%' : '-30%', opacity: d > 0 ? 1 : 0 }),
  center: { x: 0, opacity: 1 },
  exit: (d: number) => ({ x: d > 0 ? '-30%' : '100%', opacity: d > 0 ? 0 : 1 }),
};

export function Progress({ i, n, onBack }: { i: number; n: number; onBack: () => void }) {
  return (
    <div className="flex items-center gap-3 pt-2">
      <button onClick={onBack} aria-label="Back" className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border border-graphite-3 bg-graphite-2 transition-opacity ${i ? '' : 'pointer-events-none opacity-0'}`}><ArrowLeft className="h-4 w-4" /></button>
      <div className="flex flex-1 gap-1" aria-label={`Step ${i + 1} of ${n}`}>
        {Array.from({ length: n }, (_, k) => (
          <div key={k} className="h-1.5 flex-1 skew-x-[-20deg] overflow-hidden bg-graphite">
            <motion.div className="h-full bg-orange" initial={false} animate={{ width: k <= i ? '100%' : '0%' }} transition={{ duration: 0.45, ease: 'easeOut' }} />
          </div>
        ))}
      </div>
      <span className="w-9 text-right font-display text-sm font-bold tabular-nums text-steel">{i + 1}/{n}</span>
    </div>
  );
}

export function Q({ title, sub }: { title: string; sub: string }) {
  return (
    <header>
      <motion.h1 initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.08 }} className="h-display text-[32px] italic leading-[1]">{title}</motion.h1>
      <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.18 }} className="mt-2 text-[14.5px] text-silver/80">{sub}</motion.p>
    </header>
  );
}

/** Primary action that gently "revs" once the rider has answered, so the next move is obvious. */
export function Breathe({ on, onClick, disabled, children }: { on: boolean; onClick: () => void; disabled?: boolean; children: React.ReactNode }) {
  return (
    <motion.button onClick={onClick} disabled={disabled} whileTap={{ scale: 0.97 }}
      animate={on ? { scale: [1, 1.02, 1], boxShadow: ['0 10px 24px -10px rgba(255,92,0,.45)', '0 14px 34px -6px rgba(255,92,0,.75)', '0 10px 24px -10px rgba(255,92,0,.45)'] } : { scale: 1, boxShadow: '0 0 0 rgba(0,0,0,0)' }}
      transition={on ? { duration: 1.8, repeat: Infinity, ease: 'easeInOut' } : { duration: 0.2 }}
      className={`relative flex min-h-[54px] w-full items-center justify-center gap-2 overflow-hidden rounded-xl text-[16px] font-extrabold uppercase tracking-wide transition-colors ${on ? 'bg-orange text-carbon' : 'bg-graphite text-steel'}`}>
      {on && <motion.span aria-hidden className="absolute inset-y-0 -left-1/3 w-1/3 skew-x-[-20deg] bg-white/25" animate={{ x: ['0%', '450%'] }} transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut', repeatDelay: 0.6 }} />}
      <span className="relative flex items-center gap-2">{children}</span>
    </motion.button>
  );
}

export function Seg({ items, value, onChange, id }: { items: { id: string; label: string }[]; value: string; onChange: (v: string) => void; id: string }) {
  return (
    <div className="flex flex-1 rounded-xl border border-graphite-3 bg-graphite-2 p-1">
      {items.map((it) => (
        <button key={it.id} onClick={() => onChange(it.id)} aria-pressed={value === it.id} className="relative flex-1 whitespace-nowrap rounded-lg px-1.5 py-1.5 text-[12px] font-bold">
          {value === it.id && <motion.span layoutId={`seg-${id}`} className="absolute inset-0 rounded-lg bg-orange" />}
          <span className={`relative ${value === it.id ? 'text-carbon' : 'text-silver'}`}>{it.label}</span>
        </button>
      ))}
    </div>
  );
}
