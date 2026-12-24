import { Clock, MapPin, MessageCircle, Navigation, Phone, ExternalLink } from 'lucide-react';
import { useI18n } from '../i18n/I18n';
import { business } from '../data/business';
import { waLink } from '../lib/quote';

export default function Visit() {
  const { t, lang } = useI18n();
  const wa = waLink(business.whatsapp, `Hi ${business.name}`);
  return (
    <div className="mx-auto max-w-4xl px-4 pb-12 pt-5">
      <h1 className="h-display text-[34px] italic leading-none sm:text-[42px]">{t('visit_title')}</h1>
      <div className="mt-5 overflow-hidden rounded-2xl border border-white/[.06] bg-graphite-2">
        <div className="relative aspect-[4/3] w-full sm:aspect-[16/8]">
          <iframe title="Map" src={business.mapEmbedUrl} loading="lazy" referrerPolicy="no-referrer-when-downgrade"
            className="absolute inset-0 h-full w-full border-0" style={{ filter: 'invert(.9) hue-rotate(180deg) saturate(.6) brightness(.95)' }} />
        </div>
        <div className="p-4">
          <div className="flex gap-3">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-lg bg-orange text-carbon"><MapPin className="h-5 w-5" /></span>
            <div>
              <div className="h-display text-[22px] italic leading-none">{business.name} <span className="font-sans text-base not-italic text-steel">· {business.nameHi}</span></div>
              <p className="mt-1.5 text-[14px] text-silver/85">{lang === 'hi' ? business.addressHi : business.address}</p>
            </div>
          </div>
          <div className="mt-4 grid gap-2 sm:grid-cols-2">
            <a href={business.directionsUrl} target="_blank" rel="noopener noreferrer" className="btn-orange"><Navigation className="h-4 w-4" />{t('directions')}</a>
            <a href={business.mapsSearchUrl} target="_blank" rel="noopener noreferrer" className="btn-ghost"><ExternalLink className="h-4 w-4" />{t('open_maps')}</a>
            {business.phone && <a href={`tel:${business.phone}`} className="btn-ghost"><Phone className="h-4 w-4" />{t('call')}</a>}
            {wa && <a href={wa} target="_blank" rel="noopener noreferrer" className="btn-ghost"><MessageCircle className="h-4 w-4" />{t('whatsapp')}</a>}
          </div>
          <div className="mt-4 flex items-start gap-2 rounded-xl bg-carbon p-3 text-[13px]">
            <Clock className="mt-0.5 h-4 w-4 shrink-0 text-orange" />
            {business.hours ? <span><b>{t('hours')}:</b> {business.hours}</span> : <span className="text-silver/80">{t('hours_tbc')}</span>}
          </div>
        </div>
      </div>
    </div>
  );
}
