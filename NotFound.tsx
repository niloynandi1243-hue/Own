import { useI18n } from '@/i18n';
import { useSeo } from '@/lib/useSeo';
import { Section } from '@/components/ui/Section';
import { ButtonLink } from '@/components/ui/Button';

export default function NotFound() {
  const { t } = useI18n();
  useSeo({ title: `${t('notFound.title')} | ${t('brand.name')}`, noindex: true });
  return (
    <Section labelledBy="nf-title">
      <div className="placeholder">
        <h1 id="nf-title" className="display">{t('notFound.title')}</h1>
        <p className="muted">{t('notFound.body')}</p>
        <ButtonLink to="/">{t('common.backHome')}</ButtonLink>
      </div>
    </Section>
  );
}
