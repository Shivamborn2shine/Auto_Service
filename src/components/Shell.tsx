import { Link, NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ClipboardList, Home, MapPin, MessageSquareText, Package } from 'lucide-react';
import { LANGS, useI18n } from '../i18n/I18n';
import { useRide } from '../lib/ride';
import { business } from '../data/business';
import { useEffect, useRef, useState } from 'react';
import { Mark, Wordmark } from './Brand';

export function LangSwitch({ compact }: { compact?: boolean }) {
  const { lang, setLang, t } = useI18n();
  return (
    <div role="radiogroup" aria-label={t('lang_label')} className="flex rounded-lg border border-graphite-3 bg-graphite-2 p-0.5">
      {LANGS.map((l) => (
        <button key={l.id} role="radio" aria-checked={lang === l.id} onClick={() => setLang(l.id)}
          className={`relative rounded-md ${compact ? 'px-1.5 py-1 text-[11px]' : 'px-2.5 py-1.5 text-xs'} font-bold transition-colors ${lang === l.id ? 'text-carbon' : 'text-silver hover:text-snow'}`}>
          {lang === l.id && <motion.span layoutId="lang-pill" className="absolute inset-0 rounded-md bg-orange" transition={{ type: 'spring', stiffness: 500, damping: 35 }} />}
          <span className="relative">{compact ? l.short : l.label}</span>
        </button>
      ))}
    </div>
  );
}

function QuoteButton() {
  const { quote, pulse } = useRide();
  const { t } = useI18n();
  return (
    <Link to="/quote" aria-label={`${t('nav_quote')}: ${quote.length}`} className="relative grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-graphite-3 bg-graphite-2 tap">
      <motion.span key={pulse} initial={{ scale: pulse ? 1.35 : 1 }} animate={{ scale: 1 }} transition={{ type: 'spring', stiffness: 400, damping: 12 }}>
        <ClipboardList className="h-[18px] w-[18px]" />
      </motion.span>
      {quote.length > 0 && <span className="absolute -right-1.5 -top-1.5 grid h-5 min-w-5 place-items-center rounded-full bg-orange px-1 text-[11px] font-extrabold text-carbon">{quote.length}</span>}
    </Link>
  );
}

export function Header() {
  const { t } = useI18n();
  const [scrolled, setScrolled] = useState(false);
  const raf = useRef(0);
  useEffect(() => {
    const on = () => { cancelAnimationFrame(raf.current); raf.current = requestAnimationFrame(() => setScrolled(window.scrollY > 8)); };
    window.addEventListener('scroll', on, { passive: true }); return () => window.removeEventListener('scroll', on);
  }, []);
  const links: [string, string][] = [['/', t('nav_home')], ['/products', t('nav_products')], ['/garage', t('nav_garage')], ['/build', t('nav_build')], ['/gallery', t('nav_gallery')], ['/review', t('nav_review')], ['/visit', t('nav_visit')]];
  return (
    <header className={`sticky top-0 z-40 transition-colors ${scrolled ? 'border-b border-white/5 bg-carbon/90 backdrop-blur' : 'bg-carbon'}`}>
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-2 focus:z-50 focus:rounded-lg focus:bg-graphite focus:px-3 focus:py-2">Skip to content</a>
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-2 px-4 sm:h-16">
        <Wordmark />
        <nav className="hidden items-center gap-0.5 lg:flex" aria-label="Main">
          {links.map(([to, label]) => (
            <NavLink key={to} to={to} end className={({ isActive }) => `rounded-lg px-3 py-2 text-sm font-bold uppercase tracking-wide ${isActive ? 'bg-orange/15 text-orange' : 'text-silver hover:text-snow'}`}>{label}</NavLink>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-1.5">
          <div className="hidden sm:block"><LangSwitch /></div>
          <div className="sm:hidden"><LangSwitch compact /></div>
          <QuoteButton />
        </div>
      </div>
      <div className="h-[2px] w-full bg-gradient-to-r from-orange via-orange/50 to-transparent" aria-hidden />
    </header>
  );
}

export function BottomNav() {
  const { t } = useI18n();
  const items = [
    { to: '/', label: t('nav_home'), Icon: Home },
    { to: '/products', label: t('nav_products'), Icon: Package },
    { to: '/review', label: t('nav_review'), Icon: MessageSquareText, hot: true },
    { to: '/visit', label: t('nav_visit'), Icon: MapPin },
  ];
  return (
    <nav aria-label="Bottom" className="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-white/[.07] bg-[#0C0D10]/95 backdrop-blur lg:hidden">
      <ul className="mx-auto grid max-w-md grid-cols-4 px-2 pt-1">
        {items.map(({ to, label, Icon, hot }) => (
          <li key={to}>
            <NavLink to={to} end={to === '/'} className="flex flex-col items-center gap-0.5 pb-1.5 pt-0.5 text-[10.5px] font-bold uppercase tracking-wide">
              {({ isActive }) => (
                <>
                  <span className={`relative grid h-7 w-12 place-items-center rounded-lg transition-colors ${isActive ? (hot ? 'bg-orange text-carbon' : 'bg-orange/15 text-orange') : hot ? 'text-orange' : 'text-steel'}`}>
                    <Icon className="h-[18px] w-[18px]" strokeWidth={isActive ? 2.4 : 2} />
                    {isActive && <motion.span layoutId="nav-bar" className="absolute -top-1 h-[3px] w-6 rounded-full bg-orange" />}
                  </span>
                  <span className={isActive ? 'text-snow' : 'text-steel'}>{label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}

export function Footer() {
  const { t, lang } = useI18n();
  return (
    <footer className="carbon border-t border-white/5 pb-28 lg:pb-0">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-3 px-4 py-10 text-center text-sm text-steel">
        <Mark className="h-14 w-14" />
        <div className="h-display text-xl italic text-snow">Doon Auto <span className="text-orange">Service</span></div>
        <p className="text-xs uppercase tracking-[.2em]">{business.lines[lang]}</p>
        <p className="max-w-xs text-xs">{lang === 'hi' ? business.addressHi : business.address}</p>
        <p className="text-xs">© {new Date().getFullYear()} {business.name} · <Link to="/privacy" className="underline underline-offset-2">{t('privacy')}</Link> · <Link to="/?intro" className="underline underline-offset-2">{t('replay')}</Link></p>
        <p className="text-xs">{t('powered')} <span className="font-extrabold text-snow">OneScan<span className="text-orange">360</span></span> · <a className="underline underline-offset-2" href="mailto:onescan360@gmail.com">{t('get_onescan')}</a></p>
      </div>
    </footer>
  );
}
