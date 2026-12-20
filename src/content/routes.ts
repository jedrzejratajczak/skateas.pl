export type Route = {
  path: string;
  changeFrequency: 'weekly' | 'monthly' | 'yearly';
  priority: number;
};

export const routes: Route[] = [
  { path: '/', changeFrequency: 'weekly', priority: 1 },
  { path: '/oferta/grupowe', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/oferta/indywidualne', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/oferta/cennik', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/oferta/wyjazdy', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/oferta/warsztaty', changeFrequency: 'monthly', priority: 0.8 },
  { path: '/oferta/wspolpraca', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/zapisy', changeFrequency: 'monthly', priority: 0.9 },
  { path: '/kontakt', changeFrequency: 'monthly', priority: 0.7 },
  { path: '/galeria', changeFrequency: 'monthly', priority: 0.6 },
  { path: '/dokumenty', changeFrequency: 'yearly', priority: 0.5 },
  { path: '/polityka-prywatnosci', changeFrequency: 'yearly', priority: 0.3 }
];
