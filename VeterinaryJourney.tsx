import { useId, useRef, useState, type KeyboardEvent } from 'react';
import { routes } from '@/app/routes';
import { frameworks, vetRecord, type Framework } from '@/content/vet';
import { useI18n } from '@/i18n';
import { useSeo } from '@/lib/useSeo';
import { Section } from '@/components/ui/Section';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

export default function VeterinaryJourney() {
  const { t, lang } = useI18n();
  useSeo({ title: `${t('nav.vet')} | ${t('brand.name')}`, description: t('vet.seo') });
  const teachingPath = routes.find((r) => r.key === 'teaching')?.path ?? '/';

  const [active, setActive] = useState<Framework['id']>(frameworks[0].id);
  const tabRefs = useRef<(HTMLButtonElement | null)[]>([]);
  const uid = useId();
  const current = frameworks.find((f) => f.id === active) ?? frameworks[0];

  const onTabKey = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const n = frameworks.length;
    let next = -1;
    if (e.key === 'ArrowRight' || e.key === 'ArrowDown') next = (index + 1) % n;
    else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp') next = (index - 1 + n) % n;
    else if (e.key === 'Home') next = 0;
    else if (e.key === 'End') next = n - 1;
    if (next < 0) return;
    e.preventDefault();
    setActive(frameworks[next].id);
    tabRefs.current[next]?.focus();
  };

  return (
    <Section labelledBy="vet-title">
      <div className="vet">
        <header className="vet__intro">
          <h1 id="vet-title" className="display">{t('nav.vet')}</h1>
          <p className="lead muted">{t('vet.lead')}</p>
        </header>

        <Reveal>
          <h2 className="h2 h2--flush">{t('vet.pillarsTitle')}</h2>
          <ul className="pillars">
            <li className="pillar pillar--health">
              <h3 className="pillar__title">{t('vet.health.title')}</h3>
              <p className="muted">{t('vet.health.body')}</p>
            </li>
            <li className="pillar pillar--welfare">
              <h3 className="pillar__title">{t('vet.welfare.title')}</h3>
              <p className="muted">{t('vet.welfare.body')}</p>
            </li>
          </ul>
        </Reveal>

        <Reveal>
          <h2 className="h2 h2--flush">{t('vet.fwTitle')}</h2>
          <p className="muted vet__note">{t('vet.fwBody')}</p>

          <div className="lens">
            <div className="lens__tabs" role="tablist" aria-label={t('vet.tablistLabel')}>
              {frameworks.map((f, i) => (
                <button
                  key={f.id}
                  ref={(el) => { tabRefs.current[i] = el; }}
                  type="button"
                  role="tab"
                  id={`${uid}-tab-${f.id}`}
                  aria-selected={f.id === active}
                  aria-controls={`${uid}-panel`}
                  tabIndex={f.id === active ? 0 : -1}
                  className="lens__tab"
                  onClick={() => setActive(f.id)}
                  onKeyDown={(e) => onTabKey(e, i)}
                >
                  {t(`vet.fw.${f.id}.tab`)}
                </button>
              ))}
            </div>

            <div
              key={current.id}
              role="tabpanel"
              id={`${uid}-panel`}
              aria-labelledby={`${uid}-tab-${current.id}`}
              className="lens__panel"
            >
              <h3 className="lens__title">{t(`vet.fw.${current.id}.title`)}</h3>
              <p className="muted">{t(`vet.fw.${current.id}.intro`)}</p>
              <ul className="lens__items">
                {current.items.map((item) => (
                  <li key={item} className="lens__item">
                    <h4>{t(`vet.fw.${current.id}.items.${item}.title`)}</h4>
                    <p className="muted">{t(`vet.fw.${current.id}.items.${item}.body`)}</p>
                  </li>
                ))}
              </ul>
              <p className="lens__source">{t(`vet.fw.${current.id}.source`)}</p>
            </div>
          </div>
        </Reveal>

        <Reveal>
          <h2 className="h2 h2--flush">{t('vet.record.title')}</h2>
          <p className="muted vet__note">{t('vet.record.body')}</p>
          {vetRecord.length > 0 ? (
            <ul className="record">
              {vetRecord.map((e) => (
                <li key={e.id} className="card record__item">
                  <p className="status-pill">{t(`vet.record.kinds.${e.kind}`)}</p>
                  <h3 className="card__title">{e.title[lang]}</h3>
                  {e.note && <p className="muted">{e.note[lang]}</p>}
                </li>
              ))}
            </ul>
          ) : (
            <div className="card record__empty">
              <h3 className="card__title">{t('vet.record.emptyTitle')}</h3>
              <p className="muted">{t('vet.record.emptyBody')}</p>
            </div>
          )}
        </Reveal>
      </div>

      <Reveal>
        <div className="closing vet__next">
          <div>
            <h2 className="closing__title">{t('vet.nextTitle')}</h2>
            <p className="muted">{t('vet.nextBody')}</p>
          </div>
          <ButtonLink to={teachingPath}>{t('nav.teaching')}</ButtonLink>
        </div>
      </Reveal>
    </Section>
  );
}
