import { routes } from '@/app/routes';
import { useI18n } from '@/i18n';
import { useSeo } from '@/lib/useSeo';
import { Container } from '@/components/ui/Container';
import { Section } from '@/components/ui/Section';
import { ButtonLink } from '@/components/ui/Button';
import { LinkCard } from '@/components/ui/LinkCard';
import { Reveal } from '@/components/ui/Reveal';

const cards: { key: string; tone?: 'green' | 'gold' }[] = [
  { key: 'about' }, { key: 'education' }, { key: 'vet', tone: 'green' }, { key: 'music', tone: 'gold' },
  { key: 'teaching' }, { key: 'creations', tone: 'gold' }, { key: 'life', tone: 'green' }, { key: 'values' },
];
const pathOf = (key: string) => routes.find((r) => r.key === key)?.path ?? '/';

export default function Home() {
  const { t } = useI18n();
  useSeo({ title: t('brand.name'), description: t('home.seo') });

  return (
    <>
      <Container as="section" className="hero">
        <div className="hero__text">
          <p className="hero__greeting">{t('home.greeting')}</p>
          <h1 className="hero__name">{t('brand.name')}</h1>
          <p className="lead hero__role">{t('footer.tagline')}</p>
          <p className="muted hero__intro">{t('home.intro')}</p>
          <div className="row hero__actions">
            <ButtonLink to={pathOf('about')}>{t('home.ctaPrimary')}</ButtonLink>
            <ButtonLink to={pathOf('contact')} variant="secondary">{t('home.ctaSecondary')}</ButtonLink>
          </div>
        </div>

        <figure className="hero__photo">
          <div className="hero__frame">
            <img src="/images/niloy-portrait.jpg" width={450} height={506} alt={t('home.photoAlt')}
              fetchPriority="high" decoding="async" />
          </div>
        </figure>
      </Container>

      <Section labelledBy="explore-title">
        <h2 id="explore-title" className="h2 h2--flush">{t('home.exploreTitle')}</h2>
        <p className="muted">{t('home.exploreBody')}</p>
        <Reveal>
          <ul className="card-grid">
            {cards.map((c) => (
              <li key={c.key}>
                <LinkCard to={pathOf(c.key)} title={t(`nav.${c.key}`)} tone={c.tone}>{t(`homeCards.${c.key}`)}</LinkCard>
              </li>
            ))}
          </ul>
        </Reveal>
      </Section>

      <Section labelledBy="closing-title">
        <Reveal>
          <div className="closing">
            <div>
              <h2 id="closing-title" className="closing__title">{t('home.closingTitle')}</h2>
              <p className="muted">{t('home.closingBody')}</p>
            </div>
            <ButtonLink to={pathOf('contact')}>{t('home.ctaSecondary')}</ButtonLink>
          </div>
        </Reveal>
      </Section>
    </>
  );
}
