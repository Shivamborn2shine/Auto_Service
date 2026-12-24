import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, MapPin, MessageCircle, Navigation, Phone } from 'lucide-react';
import { useI18n } from '../i18n/I18n';
import { business } from '../data/business';
import { categories } from '../data/catalogue';
import { tx } from '../data/types';
import { SHOWCASE } from '../data/build';
import { askLink } from '../lib/quote';
import { Bike } from '../components/Bike';
import { Wordmark, CAT_ICON } from '../components/Brand';

export function SectionHead({ eyebrow, title, sub, action }: { eyebrow?: string; title: string; sub?: string; action?: React.ReactNode }) {
  return (
    <div className="mb-4 flex items-end justify-between gap-4">
      <div>
        {eyebrow && <div className="eyebrow mb-1.5">{eyebrow}</div>}
        <h2 className="h-display text-[26px] italic leading-none sm:text-[32px]">{title}</h2>
        {sub && <p className="mt-1.5 text-sm text-silver/75">{sub}</p>}
      </div>
      {action}
    </div>
  );
}

/** Simple shop homepage: who we are, how to reach us, what we sell, leave a review, find us. */
export default function Home() {
  const { t, lang } = useI18n();
  const wa = askLink(lang);

  return (
    <div>
      {/* HERO */}
      <section className="carbon relative overflow-hidden">
        <div className="absolute -right-24 top-10 h-72 w-72 rounded-full bg-orange/15 blur-3xl" aria-hidden />
        <div className="relative mx-auto grid max-w-5xl gap-3 px-4 pb-7 pt-6 md:grid-cols-[1.1fr_1fr] md:items-center md:pb-12 md:pt-12">
          <div>
            <div className="eyebrow mb-3">{t('hero_eyebrow')}</div>
            <Wordmark big />
            <p className="mt-4 font-display text-[21px] font-bold italic leading-tight text-silver sm:text-[24px]">{business.tagline[lang]}</p>
            <p className="mt-2 max-w-md text-[14.5px] leading-relaxed text-silver/75">{t('simple_sub')}</p>
          </div>
          <motion.div initial={{ opacity: 0, x: 30 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1, type: 'spring', stiffness: 120, damping: 20 }} className="-mx-2">
            <Bike b={SHOWCASE} lightOn className="mx-auto w-full max-w-[500px]" />
          </motion.div>
          <div className="grid gap-2 sm:grid-cols-2 md:col-span-2 md:max-w-xl">
            {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn bg-[#25D366] text-carbon"><MessageCircle className="h-5 w-5" />{t('ask_wa')}</a>}
            {business.phone && <a href={`tel:${business.phone}`} className="btn-ghost"><Phone className="h-4 w-4" />{t('call_us')}</a>}
          </div>
        </div>
        <div className="h-1 bg-gradient-to-r from-orange via-orange/60 to-graphite" aria-hidden />
      </section>

      {/* WHAT WE DO */}
      <section className="mx-auto max-w-5xl px-4 pt-9">
        <SectionHead title={t('cats_title')}
          action={<Link to="/products" className="flex shrink-0 items-center gap-1 text-sm font-bold text-orange">{t('see_products')}<ArrowRight className="h-4 w-4" /></Link>} />
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {categories.map((c) => {
            const Icon = CAT_ICON[c.id];
            return (
              <Link key={c.id} to={`/products?cat=${c.id}`} className="card flex flex-col items-center gap-2 px-1.5 py-4 text-center tap hover:border-orange/50">
                <Icon className="h-6 w-6 text-orange" />
                <span className="text-[12.5px] font-bold leading-tight">{tx(c.name, lang)}</span>
              </Link>
            );
          })}
        </div>
      </section>

      {/* REVIEW */}
      <section className="mx-auto max-w-5xl px-4 pt-9">
        <div className="rounded-2xl bg-orange p-5 text-carbon sm:p-7">
          <h2 className="h-display text-[28px] italic leading-none">{t('review_title')}</h2>
          <p className="mt-2 text-[15px] font-semibold text-carbon/80">{t('review_sub')}</p>
          <Link to="/review" className="btn mt-4 bg-carbon px-5 text-snow">{t('review_cta')}<ArrowRight className="h-4 w-4" /></Link>
        </div>
      </section>

      {/* VISIT — map + directions */}
      <section className="mx-auto max-w-5xl px-4 pb-12 pt-9">
        <div className="card overflow-hidden">
          <div className="relative aspect-[16/10] w-full bg-graphite sm:aspect-[16/7]">
            <iframe title={t('visit_title')} src={business.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
              className="absolute inset-0 h-full w-full border-0" style={{ filter: 'invert(.9) hue-rotate(180deg) saturate(.6) brightness(.95)' }} />
          </div>
          <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex gap-3">
              <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-graphite text-orange"><MapPin className="h-5 w-5" /></span>
              <div>
                <h2 className="h-display text-[22px] italic leading-none">{t('visit_title')}</h2>
                <p className="mt-1 text-sm text-silver/80">{lang === 'hi' ? business.addressHi : business.address}</p>
              </div>
            </div>
            <a href={business.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-orange shrink-0"><Navigation className="h-4 w-4" />{t('directions')}</a>
          </div>
        </div>
      </section>
    </div>
  );
}
