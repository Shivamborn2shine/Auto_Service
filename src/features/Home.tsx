import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Bike as BikeIcon, ClipboardList, MapPin, MessageSquareText, Navigation, Wrench } from 'lucide-react';
import { useState } from 'react';
import { useI18n } from '../i18n/I18n';
import { business } from '../data/business';
import { categories } from '../data/catalogue';
import { tx } from '../data/types';
import { SHOWCASE } from '../data/build';
import { vehicleLabel } from '../data/vehicles';
import { useRide } from '../lib/ride';
import { Bike } from '../components/Bike';
import { Wordmark, CAT_ICON } from '../components/Brand';
import { BeforeAfter } from '../components/BeforeAfter';

export function TyreMarks({ className = '' }: { className?: string }) {
  return (
    <svg viewBox="0 0 400 200" preserveAspectRatio="none" className={className} aria-hidden>
      {[0, 14].map((o) => (
        <path key={o} d={`M-20 ${150 + o} C 80 ${120 + o}, 160 ${190 + o}, 260 ${120 + o} S 420 ${60 + o}, 440 ${80 + o}`} fill="none" stroke="#FFFFFF" strokeOpacity={0.045} strokeWidth={10} strokeDasharray="4 3" />
      ))}
    </svg>
  );
}

export function SectionHead({ eyebrow, title, sub, action }: { eyebrow?: string; title: string; sub?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        {eyebrow && <div className="eyebrow mb-1.5">{eyebrow}</div>}
        <h2 className="h-display text-[28px] italic leading-none sm:text-[34px]">{title}</h2>
        {sub && <p className="mt-1.5 text-sm text-silver/75">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

export default function Home() {
  const { t, lang } = useI18n();
  const { vehicle } = useRide();
  const [light, setLight] = useState(true);
  const ride = vehicleLabel(vehicle);
  const tiles = [
    { to: '/garage', Icon: BikeIcon, title: t('q_garage'), d: ride || t('q_garage_d') },
    { to: '/build', Icon: Wrench, title: t('q_build'), d: t('q_build_d') },
    { to: '/quote', Icon: ClipboardList, title: t('q_quote'), d: t('q_quote_d') },
    { to: '/review', Icon: MessageSquareText, title: t('q_review'), d: t('q_review_d') },
  ];

  return (
    <div>
      {/* HERO */}
      <section className="carbon relative overflow-hidden">
        <TyreMarks className="absolute inset-0 h-full w-full" />
        <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-orange/20 blur-3xl" aria-hidden />
        <div className="relative mx-auto grid max-w-6xl gap-2 px-4 pb-6 pt-6 md:grid-cols-[1.05fr_1fr] md:items-center md:pb-14 md:pt-14">
          <div>
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} className="eyebrow mb-3">{t('hero_eyebrow')}</motion.div>
            <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.05 }}><Wordmark big /></motion.div>
            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.15 }} className="mt-4 font-display text-[22px] font-bold italic leading-tight text-silver sm:text-[26px]">{business.tagline[lang]}</motion.p>
            <p className="mt-1 text-[12px] font-bold uppercase tracking-[.22em] text-steel">{business.lines[lang]}</p>
            <div className="mt-5 hidden gap-2 md:flex">
              <Link to="/build" className="btn-orange px-6">{t('hero_cta_build')}<ArrowRight className="h-4 w-4" /></Link>
              <Link to="/garage" className="btn-ghost px-6">{t('hero_cta_garage')}</Link>
            </div>
          </div>
          <motion.button initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, type: 'spring', stiffness: 120, damping: 18 }}
            onClick={() => setLight((l) => !l)} aria-pressed={light} aria-label="Toggle headlight" className="relative -mx-2 block">
            <Bike b={SHOWCASE} lightOn={light} className="w-full max-w-[560px]" />
          </motion.button>
          <div className="grid grid-cols-2 gap-2 md:hidden">
            <Link to="/build" className="btn-orange text-[14px]">{t('hero_cta_build')}</Link>
            <Link to="/garage" className="btn-ghost text-[14px]">{t('hero_cta_garage')}</Link>
          </div>
        </div>
        <div className="h-1 bg-gradient-to-r from-orange via-orange/60 to-graphite" aria-hidden />
      </section>

      {/* QUICK TILES */}
      <section className="mx-auto max-w-6xl px-4 pt-7">
        <div className="grid grid-cols-2 gap-2.5 md:grid-cols-4 md:gap-4">
          {tiles.map(({ to, Icon, title, d }, i) => (
            <motion.div key={to} initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.05 }}>
              <Link to={to} className="card group relative flex h-full flex-col gap-2 overflow-hidden p-3.5 tap hover:border-orange/40">
                <span className="bolt right-2.5 top-2.5" /><span className="bolt bottom-2.5 right-2.5" />
                <span className={`grid h-10 w-10 place-items-center rounded-lg ${to === '/review' ? 'bg-orange text-carbon' : 'bg-graphite text-orange'}`}><Icon className="h-5 w-5" /></span>
                <span className="h-display text-[19px] italic leading-none">{title}</span>
                <span className="line-clamp-2 text-[12.5px] leading-snug text-silver/70">{d}</span>
              </Link>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CATEGORIES */}
      <section className="mx-auto max-w-6xl px-4 pt-10">
        <SectionHead eyebrow={business.sampleCatalogue ? `● ${t('sample')}` : undefined} title={t('cats_title')} sub={t('cats_sub')}
          action={<Link to="/products" className="hidden shrink-0 items-center gap-1 text-sm font-bold text-orange sm:flex">{t('all_products')}<ArrowRight className="h-4 w-4" /></Link>} />
        <div className="grid grid-cols-3 gap-2 sm:gap-3 md:grid-cols-5 lg:grid-cols-9">
          {categories.map((c) => {
            const Icon = CAT_ICON[c.id];
            return (
              <Link key={c.id} to={`/products?cat=${c.id}`} className="brushed flex flex-col items-center gap-2 rounded-xl border border-white/[.06] px-1.5 py-3.5 text-center tap hover:border-orange/50">
                <Icon className="h-6 w-6 text-orange" />
                <span className="text-[12px] font-bold leading-tight">{tx(c.name, lang)}</span>
              </Link>
            );
          })}
        </div>
        <Link to="/products" className="btn-ghost mt-3 w-full sm:hidden">{t('all_products')}<ArrowRight className="h-4 w-4" /></Link>
      </section>

      {/* BEFORE / AFTER */}
      <section className="mx-auto max-w-6xl px-4 pt-10">
        <SectionHead title={t('ba_title')} sub={t('ba_sub')} action={<Link to="/gallery" className="shrink-0 text-sm font-bold text-orange">{t('nav_gallery')} →</Link>} />
        <BeforeAfter className="mx-auto max-w-3xl" />
      </section>

      {/* REVIEW */}
      <section className="mx-auto max-w-6xl px-4 pt-10">
        <div className="relative overflow-hidden rounded-2xl bg-orange p-5 text-carbon sm:p-8">
          <div className="tread absolute inset-y-0 right-0 w-1/3 opacity-40" aria-hidden />
          <div className="relative max-w-lg">
            <h2 className="h-display text-[30px] italic leading-none">{t('review_title')}</h2>
            <p className="mt-2 text-[15px] font-semibold text-carbon/80">{t('review_sub')}</p>
            <Link to="/review" className="btn mt-4 bg-carbon px-5 text-snow">{t('review_cta')}<ArrowRight className="h-4 w-4" /></Link>
          </div>
        </div>
      </section>

      {/* VISIT */}
      <section className="mx-auto max-w-6xl px-4 pb-12 pt-10">
        <div className="card flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-graphite text-orange"><MapPin className="h-5 w-5" /></span>
            <div>
              <h2 className="h-display text-[22px] italic leading-none">{t('visit_title')}</h2>
              <p className="mt-1 text-sm text-silver/80">{lang === 'hi' ? business.addressHi : business.address}</p>
            </div>
          </div>
          <a href={business.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-orange shrink-0"><Navigation className="h-4 w-4" />{t('directions')}</a>
        </div>
      </section>
    </div>
  );
}
