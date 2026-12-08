import { Link } from 'react-router-dom';
import type { ButtonHTMLAttributes, ReactNode } from 'react';

type Variant = 'primary' | 'secondary' | 'ghost';
type Common = { variant?: Variant; children: ReactNode; className?: string };

export function Button({ variant = 'primary', className = '', children, ...rest }:
  Common & ButtonHTMLAttributes<HTMLButtonElement>) {
  return <button type="button" className={`btn btn--${variant} ${className}`.trim()} {...rest}>{children}</button>;
}

/** Internal link styled as a button. Use for real navigation only. */
export function ButtonLink({ to, variant = 'primary', className = '', children }: Common & { to: string }) {
  return <Link to={to} className={`btn btn--${variant} ${className}`.trim()}>{children}</Link>;
}
