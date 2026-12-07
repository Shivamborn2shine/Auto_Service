import { useRef, useState } from 'react';
import { MoveHorizontal } from 'lucide-react';
import { Bike } from './Bike';
import { SHOWCASE, STOCK, type Build } from '../data/build';
import { useI18n } from '../i18n/I18n';

/**
 * Before/after comparison. Pointer drag anywhere on the frame (touch-action: pan-y keeps vertical
 * page scrolling smooth on iOS), plus a real range input for keyboard and screen readers.
 */
export function BeforeAfter({ before = STOCK, after = SHOWCASE, className = '' }: { before?: Build; after?: Build; className?: string }) {
  const { t } = useI18n();
  const [pos, setPos] = useState(50);
  const box = useRef<HTMLDivElement>(null);
  const drag = useRef(false);
  const fromEvent = (x: number) => { const r = box.current!.getBoundingClientRect(); setPos(Math.max(0, Math.min(100, ((x - r.left) / r.width) * 100))); };

  return (
    <div ref={box} className={`relative select-none overflow-hidden rounded-2xl border border-white/[.06] bg-graphite-2 ${className}`} style={{ touchAction: 'pan-y' }}
      onPointerDown={(e) => { drag.current = true; (e.target as Element).setPointerCapture?.(e.pointerId); fromEvent(e.clientX); }}
      onPointerMove={(e) => drag.current && fromEvent(e.clientX)}
      onPointerUp={() => { drag.current = false; }} onPointerCancel={() => { drag.current = false; }}>
      <div className="carbon absolute inset-0 opacity-70" aria-hidden />
      <div className="relative px-2 pb-6 pt-10"><Bike b={before} className="w-full" /></div>
      <div className="absolute inset-0" style={{ clipPath: `inset(0 0 0 ${pos}%)` }} aria-hidden>
        <div className="absolute inset-0 bg-[#1A1410]" />
        <div className="tread absolute inset-x-0 bottom-0 h-10 opacity-60" />
        <div className="relative px-2 pb-6 pt-10"><Bike b={after} className="w-full" /></div>
      </div>
      <span className="absolute left-3 top-3 rounded-md bg-black/60 px-2 py-1 text-[11px] font-extrabold uppercase tracking-wider text-silver">{t('ba_before')}</span>
      <span className="absolute right-3 top-3 rounded-md bg-orange px-2 py-1 text-[11px] font-extrabold uppercase tracking-wider text-carbon">{t('ba_after')}</span>
      <div className="pointer-events-none absolute inset-y-0" style={{ left: `${pos}%` }} aria-hidden>
        <div className="absolute inset-y-0 -left-px w-0.5 bg-orange" />
        <div className="absolute left-1/2 top-1/2 grid h-10 w-10 -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-orange text-carbon shadow-glow"><MoveHorizontal className="h-5 w-5" /></div>
      </div>
      <input type="range" min={0} max={100} value={Math.round(pos)} onChange={(e) => setPos(Number(e.target.value))} aria-label={`${t('ba_before')} / ${t('ba_after')}`} className="sr-only" />
    </div>
  );
}
