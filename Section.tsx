import type { ReactNode } from 'react';
import { Container } from './Container';

export function Section({ id, labelledBy, children }: { id?: string; labelledBy?: string; children: ReactNode }) {
  return (
    <section id={id} aria-labelledby={labelledBy} className="section">
      <Container>{children}</Container>
    </section>
  );
}
