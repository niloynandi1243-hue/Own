import { Link } from 'react-router-dom';

/** Whole card is one real link to an internal page. */
export function LinkCard({ to, title, children, tone }: { to: string; title: string; children: string; tone?: 'green' | 'gold' }) {
  return (
    <Link to={to} className="link-card" data-tone={tone}>
      <h3 className="link-card__title">{title}</h3>
      <p className="muted">{children}</p>
    </Link>
  );
}
