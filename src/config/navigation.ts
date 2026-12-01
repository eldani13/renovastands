export type NavKey =
  | 'stands'
  | 'scenography'
  | 'furniture'
  | 'gallery'
  | 'about'
  | 'contact'
  | 'pqrs';

export interface NavItem {
  key: NavKey;
  href: string;
}

export const mainNavItems: NavItem[] = [
  { key: 'stands', href: '/stands' },
  { key: 'scenography', href: '/escenografia' },
  { key: 'furniture', href: '/mobiliario' },
  { key: 'gallery', href: '/galeria' },
  { key: 'about', href: '/nosotros' },
  { key: 'contact', href: '/contacto' },
];

export const footerServiceItems: NavItem[] = [
  { key: 'stands', href: '/stands' },
  { key: 'scenography', href: '/escenografia' },
  { key: 'furniture', href: '/mobiliario' },
  { key: 'gallery', href: '/galeria' },
];

export const footerCompanyItems: NavItem[] = [
  { key: 'about', href: '/nosotros' },
  { key: 'contact', href: '/contacto' },
  { key: 'pqrs', href: '/pqrs' },
];
