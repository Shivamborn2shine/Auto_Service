import { useI18n } from '../i18n/I18n';
export default function Privacy() {
  const { t } = useI18n();
  return (
    <div className="mx-auto max-w-2xl px-4 py-8">
      <h1 className="h-display text-[34px] italic">{t('privacy_title')}</h1>
      <p className="mt-3 leading-relaxed text-silver/85">{t('privacy_body')}</p>
    </div>
  );
}
