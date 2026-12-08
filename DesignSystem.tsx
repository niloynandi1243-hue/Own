import { useI18n } from '@/i18n';
import { useSeo } from '@/lib/useSeo';
import { Section } from '@/components/ui/Section';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';

const swatches: [string, string][] = [
  ['--navy-900', 'Deep navy'], ['--midnight', 'Midnight'], ['--gold', 'Gold'],
  ['--green', 'Natural green'], ['--grey-200', 'Soft grey'], ['--white', 'White'],
];

export default function DesignSystem() {
  const { t } = useI18n();
  useSeo({ title: `${t('ds.title')} | ${t('brand.name')}`, noindex: true });
  return (
    <Section labelledBy="ds-title">
      <h1 id="ds-title" className="display">{t('ds.title')}</h1>
      <p className="lead muted">{t('ds.body')}</p>

      <h2 className="h2">{t('ds.palette')}</h2>
      <ul className="swatches">
        {swatches.map(([v, name]) => (
          <li key={v}><span className="swatch" style={{ background: `var(${v})` }} />{name}</li>
        ))}
      </ul>

      <h2 className="h2">{t('ds.buttons')}</h2>
      <div className="row">
        <Button>{t('ds.primary')}</Button>
        <Button variant="secondary">{t('ds.secondary')}</Button>
        <Button variant="ghost">{t('ds.ghost')}</Button>
      </div>

      <h2 className="h2">{t('ds.cards')}</h2>
      <div className="grid-3">
        <Card title={t('ds.cardTitle')}><p className="muted">{t('ds.cardBody')}</p></Card>
        <Card title={t('ds.cardTitle')}><p className="muted">{t('ds.cardBody')}</p></Card>
        <Card title={t('ds.cardTitle')}><p className="muted">{t('ds.cardBody')}</p></Card>
      </div>

      <h2 className="h2">{t('ds.type')}</h2>
      <p className="display">{t('brand.name')}</p>
      <p className="lead">{t('footer.tagline')}</p>
    </Section>
  );
}
