import { useEffect, useRef } from 'react';
import { Outlet, useLocation } from 'react-router-dom';
import { BackgroundEngine } from '@/components/background/BackgroundEngine';
import { Navbar } from './Navbar';
import { Footer } from './Footer';
import { useI18n } from '@/i18n';

export function Layout() {
  const { pathname } = useLocation();
  const { t } = useI18n();
  const main = useRef<HTMLElement>(null);
  const first = useRef(true);

  // Scroll to top and move focus to <main> on route change (keyboard and screen reader users).
  useEffect(() => {
    window.scrollTo(0, 0);
    if (first.current) { first.current = false; return; }
    main.current?.focus({ preventScroll: true });
  }, [pathname]);

  return (
    <>
      <a href="#main" className="skip-link">{t('common.skip')}</a>
      <BackgroundEngine />
      <Navbar />
      <main id="main" ref={main} tabIndex={-1} className="site-main">
        <Outlet />
      </main>
      <Footer />
    </>
  );
}
