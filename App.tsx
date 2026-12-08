import type { ReactElement } from 'react';
import { Route, Routes } from 'react-router-dom';
import { routes } from '@/app/routes';
import { Layout } from '@/components/layout/Layout';
import PlaceholderPage from '@/pages/PlaceholderPage';
import Home from '@/pages/Home';
import Education from '@/pages/Education';
import VeterinaryJourney from '@/pages/VeterinaryJourney';
import DesignSystem from '@/pages/DesignSystem';
import NotFound from '@/pages/NotFound';

/** Pages that are built. Every other route shows the honest placeholder. */
const built: Record<string, ReactElement> = {
  home: <Home />,
  education: <Education />,
  vet: <VeterinaryJourney />,
};

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        {routes.map((r) => (
          <Route key={r.path} path={r.path} element={built[r.key] ?? <PlaceholderPage route={r} />} />
        ))}
        <Route path="/design-system" element={<DesignSystem />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  );
}
