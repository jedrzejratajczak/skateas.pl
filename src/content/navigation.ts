export type NavigationLink = { name: string; href: string };
export type NavigationGroup = { name: string; links: NavigationLink[] };
export type NavigationItem = NavigationLink | NavigationGroup;

export const offerLinks: NavigationLink[] = [
  { name: 'Zajęcia grupowe', href: '/oferta/grupowe' },
  { name: 'Zajęcia indywidualne', href: '/oferta/indywidualne' },
  { name: 'Wyjazdy', href: '/oferta/wyjazdy' },
  { name: 'Warsztaty', href: '/oferta/warsztaty' },
  { name: 'Współpraca', href: '/oferta/wspolpraca' },
  { name: 'Cennik', href: '/oferta/cennik' }
];

export const navigation: NavigationItem[] = [
  { name: 'Oferta', links: offerLinks },
  { name: 'Dokumenty', href: '/dokumenty' },
  { name: 'Galeria', href: '/galeria' },
  { name: 'Kontakt', href: '/kontakt' }
];

export const isGroup = (item: NavigationItem): item is NavigationGroup =>
  'links' in item;
