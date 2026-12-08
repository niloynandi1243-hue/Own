import { useI18n } from '@/i18n';

export function LanguageSwitch() {
  const { lang, toggle, t } = useI18n();
  const label = lang === 'en' ? t('common.switchTo') : 'Switch to English';
  return (
    <button type="button" className="icon-btn lang-switch" onClick={toggle} aria-label={label} title={label}>
      <span aria-hidden="true">{lang === 'en' ? 'বাং' : 'EN'}</span>
    </button>
  );
}
