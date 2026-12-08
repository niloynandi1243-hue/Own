import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { routes } from '@/app/routes';
import { useI18n } from '@/i18n';
import { LanguageSwitch } from '@/components/ui/LanguageSwitch';
import { ThemeToggle } from '@/components/ui/ThemeToggle';

export function Navbar() {
  const { t } = useI18n();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const items = routes.filter((r) => r.inNav);

  useEffect(() => { setOpen(false); }, [pathname]);

  useEffect(() => {
    document.body.classList.toggle('no-scroll', open);
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') { setOpen(false); toggleRef.current?.focus(); }
    };
    document.addEventListener('keydown', onKey);
    return () => { document.removeEventListener('keydown', onKey); document.body.classList.remove('no-scroll'); };
  }, [open]);

  return (
    <header className="site-header">
      <div className="container site-header__bar">
        <Link to="/" className="brand" aria-label={t('brand.name')}>
          <span className="brand__mark" aria-hidden="true">{t('brand.short')}</span>
          <span className="brand__name">{t('brand.name')}</span>
        </Link>

        <nav className="nav-desktop" aria-label={t('common.mainNav')}>
          <ul>
            {items.map((r) => (
              <li key={r.path}>
                <NavLink to={r.path} end={r.path === '/'} className="nav-link">{t(`nav.${r.key}`)}</NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="site-header__tools">
          <LanguageSwitch />
          <ThemeToggle />
          <button ref={toggleRef} type="button" className="icon-btn menu-btn" aria-expanded={open}
            aria-controls="mobile-menu" aria-label={open ? t('common.closeMenu') : t('common.openMenu')}
            onClick={() => setOpen((v) => !v)}>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"
              strokeLinecap="round" aria-hidden="true">
              {open ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      <nav id="mobile-menu" className="nav-mobile" aria-label={t('common.mainNav')} hidden={!open}>
        <ul>
          {items.map((r) => (
            <li key={r.path}>
              <NavLink to={r.path} end={r.path === '/'} className="nav-mobile__link">{t(`nav.${r.key}`)}</NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </header>
  );
}
