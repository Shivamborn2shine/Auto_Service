import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Camera } from 'lucide-react';
import { useI18n } from '../i18n/I18n';
import { business } from '../data/business';
import { categories } from '../data/catalogue';
import { tx } from '../data/types';
import type { Build } from '../data/build';
import { BeforeAfter } from '../components/BeforeAfter';
import { Bike } from '../components/Bike';
import { CAT_ICON } from '../components/Brand';
import { SectionHead } from './Home';

const IDEAS: { b: Build; title: { en: string; hi: string } }[] = [
  { b: { headlight: 'retro', mirror: 'round', seat: 'touring', guard: 'crash', style: 'stock', paint: 'green' }, title: { en: 'Highway tourer', hi: 'हाईवे टूरर' } },
  { b: { headlight: 'projector', mirror: 'barend', seat: 'split', guard: 'sump', style: 'stripes', paint: 'silver' }, title: { en: 'Café racer', hi: 'कैफ़े रेसर' } },
  { b: { headlight: 'projector', mirror: 'stock', seat: 'stock', guard: 'crash', style: 'wrap', paint: 'red' }, title: { en: 'Matte street', hi: 'मैट स्ट्रीट' } },
];

export default function Gallery() {
  const { t, lang } = useI18n();
  return (
    <div className="mx-auto max-w-6xl px-4 pb-12 pt-5">
      <h1 className="h-display text-[34px] italic leading-none sm:text-[42px]">{t('gal_title')}</h1>
      <p className="mt-2 text-sm text-silver/75">{t('gal_sub')}</p>

      <section className="mt-6">
        <SectionHead title={t('ba_title')} sub={t('ba_sub')} />
        <BeforeAfter className="mx-auto max-w-3xl" />
      </section>

      <section className="mt-10">
        <SectionHead eyebrow={t('b_illustration')} title={t('q_build')} />
        <div className="grid gap-3 sm:grid-cols-3">
          {IDEAS.map((x, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.06 }} className="card overflow-hidden">
              <div className="carbon px-2 pt-2"><Bike b={x.b} className="w-full" /></div>
              <div className="flex items-center justify-between px-3.5 py-3">
                <span className="h-display text-[19px] italic">{lang === 'hi' ? x.title.hi : x.title.en}</span>
                <Link to="/build" className="text-[13px] font-bold text-orange">{t('nav_build')} →</Link>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {business.sampleGallery && (
        <section className="mt-10">
          <SectionHead eyebrow={`● ${t('sample')}`} title={t('gal_placeholder')} />
          <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-3 lg:grid-cols-4">
            {categories.slice(0, 8).map((c) => {
              const Icon = CAT_ICON[c.id];
              return (
                <div key={c.id} className="brushed relative grid aspect-[4/3] place-items-center overflow-hidden rounded-xl border border-dashed border-graphite-3">
                  <div className="flex flex-col items-center gap-1.5 text-center">
                    <Icon className="h-7 w-7 text-orange/70" />
                    <span className="text-[12px] font-bold">{tx(c.name, lang)}</span>
                    <span className="flex items-center gap-1 text-[10.5px] text-steel"><Camera className="h-3 w-3" />{t('gal_placeholder')}</span>
                  </div>
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}
