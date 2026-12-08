import type { RouteDef } from '@/app/routes';
import { useI18n } from '@/i18n';
import { useSeo } from '@/lib/useSeo';
import { Section } from '@/components/ui/Section';
import { Reveal } from '@/components/ui/Reveal';

/** Honest foundation page. It states that the real page is not built yet. */
export default function PlaceholderPage({ route }: { route: RouteDef }) {
  const { t } = useI18n();
  const title = t(`nav.${route.key}`);
  useSeo({ title: `${title} | ${t('brand.name')}`, noindex: route.key === 'admin' });

  return (
    <Section labelledBy="page-title">
      <Reveal>
        <div className="placeholder">
          <h1 id="page-title" className="display">{title}</h1>
          <p className="lead">{t('page.buildingTitle')}</p>
          <p className="muted">{t('page.buildingBody')}</p>
          <p className="status-pill">{t('page.stepLabel')} {route.step} · {t('page.status')}</p>
        </div>
      </Reveal>
    </Section>
  );
}
