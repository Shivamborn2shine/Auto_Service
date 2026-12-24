import { Link } from 'react-router-dom';
import { Armchair, Cog, Droplets, Lightbulb, Paintbrush, Shield, Smartphone, Wrench, Navigation, type LucideIcon } from 'lucide-react';
import type { CatId } from '../data/catalogue';

export function Mark({ className = 'h-9 w-9' }: { className?: string }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden>
      <rect width="64" height="64" rx="14" fill="#1A1C20" />
      <path d="M12 44a20 20 0 1 1 40 0" fill="none" stroke="#3A3F46" strokeWidth="6" strokeLinecap="round" />
      <path d="M12 44a20 20 0 0 1 30-17.3" fill="none" stroke="#FF5C00" strokeWidth="6" strokeLinecap="round" />
      <path d="M32 44 45 26" stroke="#F7F7F7" strokeWidth="4" strokeLinecap="round" />
      <circle cx="32" cy="44" r="5" fill="#F7F7F7" />
    </svg>
  );
}

export function Wordmark({ big }: { big?: boolean }) {
  if (big) {
    return (
      <div className="leading-[.86]">
        <div className="h-display text-[54px] italic text-snow sm:text-[76px]">Doon Auto</div>
        <div className="mt-1 flex items-center gap-3">
          <span className="h-2 w-16 skew-x-[-20deg] bg-orange sm:w-24" />
          <span className="h-display text-[26px] italic tracking-[.32em] text-orange sm:text-[34px]">Service</span>
        </div>
      </div>
    );
  }
  return (
    <Link to="/" className="flex min-w-0 items-center gap-2" aria-label="Doon Auto Service home">
      <Mark className="h-9 w-9 shrink-0" />
      <span className="min-w-0 leading-none">
        <span className="block whitespace-nowrap font-display text-[19px] font-extrabold uppercase italic tracking-wide text-snow">Doon Auto</span>
        <span className="mt-0.5 block whitespace-nowrap text-[9.5px] font-extrabold uppercase tracking-[.42em] text-orange">Service</span>
      </span>
    </Link>
  );
}

export const CAT_ICON: Record<CatId, LucideIcon> = {
  lighting: Lightbulb, protection: Shield, handlebar: Navigation, comfort: Armchair, maintenance: Droplets,
  repair: Wrench, custom: Paintbrush, spares: Cog, smart: Smartphone,
};
