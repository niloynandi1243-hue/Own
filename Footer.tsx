import { Link } from 'react-router-dom';
import { routes } from '@/app/routes';
import { useI18n } from '@/i18n';

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="site-footer">
      <div className="container site-footer__grid">
        <div>
          <p className="site-footer__name">{t('brand.name')}</p>
          <p className="muted">{t('footer.tagline')}</p>
        </div>
        <nav aria-label={t('footer.explore')}>
          <ul className="site-footer__links">
            {routes.filter((r) => r.inNav).map((r) => (
              <li key={r.path}><Link to={r.path}>{t(`nav.${r.key}`)}</Link></li>
            ))}
          </ul>
        </nav>
      </div>
      <div className="container site-footer__legal muted">
        © {new Date().getFullYear()} {t('brand.name')}. {t('footer.rights')}
      </div>
    </footer>
  );
}
