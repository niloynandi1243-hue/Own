export type AtmosphereId = 'home' | 'about' | 'study' | 'vet' | 'music' | 'teaching' | 'creative' | 'nature' | 'values' | 'contact' | 'admin';

export type RouteDef = {
  key: string;            // i18n key under "nav."
  path: string;
  step: string;           // build step that owns the page
  atmosphere: AtmosphereId;
  inNav: boolean;
};

export const routes: RouteDef[] = [
  { key: 'home', path: '/', step: '01', atmosphere: 'home', inNav: true },
  { key: 'about', path: '/about', step: '02', atmosphere: 'about', inNav: true },
  { key: 'education', path: '/education', step: '03', atmosphere: 'study', inNav: true },
  { key: 'vet', path: '/veterinary-journey', step: '04', atmosphere: 'vet', inNav: true },
  { key: 'music', path: '/music-guitar', step: '05', atmosphere: 'music', inNav: true },
  { key: 'teaching', path: '/teaching-journey', step: '06', atmosphere: 'teaching', inNav: true },
  { key: 'creations', path: '/my-creations', step: '07', atmosphere: 'creative', inNav: true },
  { key: 'life', path: '/life-interests', step: '08', atmosphere: 'nature', inNav: true },
  { key: 'values', path: '/values-vision', step: '09', atmosphere: 'values', inNav: true },
  { key: 'contact', path: '/contact', step: '10', atmosphere: 'contact', inNav: true },
  { key: 'admin', path: '/admin', step: '11', atmosphere: 'admin', inNav: false },
];

export const atmosphereFor = (pathname: string): AtmosphereId =>
  routes.find((r) => r.path === pathname)?.atmosphere ?? 'home';
