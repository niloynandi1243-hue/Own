import type { ElementType, ReactNode } from 'react';

export function Container({ as: Tag = 'div', narrow, children, className = '' }:
  { as?: ElementType; narrow?: boolean; children: ReactNode; className?: string }) {
  return <Tag className={`container${narrow ? ' container--narrow' : ''} ${className}`.trim()}>{children}</Tag>;
}
