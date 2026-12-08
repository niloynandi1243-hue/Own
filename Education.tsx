import { education } from '@/content/education';
import { routes } from '@/app/routes';
import { useI18n } from '@/i18n';
import { useSeo } from '@/lib/useSeo';
import { Section } from '@/components/ui/Section';
import { ButtonLink } from '@/components/ui/Button';
import { Reveal } from '@/components/ui/Reveal';

export default function Education() {
  const { t, lang } = useI18n();
  useSeo({ title: `${t('nav.education')} | ${t('brand.name')}`, description: t('education.seo') });
  const vetPath = routes.find((r) => r.key === 'vet')?.path ?? '/';

  return (
    <Section labelledBy="edu-title">
      <div className="edu">
        <header className="edu__intro">
          <h1 id="edu-title" className="display">{t('nav.education')}</h1>
          <p className="lead muted">{t('education.lead')}</p>
        </header>

        <Reveal>
          <ol className="timeline">
            {education.map((e) => {
              const details: [string, string][] = [];
              if (e.institution) details.push([t('education.institution'), e.institution[lang]]);
              if (e.period) details.push([t('education.period'), e.period[lang]]);
              if (e.result) details.push([t('education.result'), e.result[lang]]);
              return (
                <li key={e.id} className={`timeline__item${e.inProgress ? ' is-current' : ''}`}>
                  <article className="timeline__card">
                    <h2 className="timeline__title">{t(`education.${e.id}.title`)}</h2>
                    {e.inProgress && <p className="status-pill">{t('education.inProgress')}</p>}
                    <p className="muted">{t(`education.${e.id}.desc`)}</p>
                    {details.length > 0 && (
                      <dl className="timeline__facts">
                        {details.map(([k, v]) => (
                          <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                        ))}
                      </dl>
                    )}
                  </article>
                </li>
              );
            })}
          </ol>
        </Reveal>
      </div>

      <Reveal>
        <div className="closing edu__next">
          <div>
            <h2 className="closing__title">{t('education.nextTitle')}</h2>
            <p className="muted">{t('education.nextBody')}</p>
          </div>
          <ButtonLink to={vetPath}>{t('nav.vet')}</ButtonLink>
        </div>
      </Reveal>
    </Section>
  );
}
