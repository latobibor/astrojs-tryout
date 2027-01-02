import type { Locale } from '../../i18n/config';
import type { MenuLink } from '../simple-menu/types';

type MenuExample = {
  brand: MenuLink;
  items: MenuLink[];
  promoted: [MenuLink, MenuLink];
};

// Query-only hrefs reload the example instead of leaving it.
const brand: MenuLink = { label: 'Meridian Homes', href: '?p=home' };

const en = {
  properties: { label: 'Properties for sale', href: '?p=properties' },
  services: { label: 'Services', href: '?p=services' },
  about: { label: 'About the company', href: '?p=about' },
  contact: { label: 'Contact', href: '?p=contact' },
  news: { label: 'News', href: '?p=news' },
  partners: { label: 'Partners', href: '?p=partners' },
};

const es = {
  properties: { label: 'Propiedades en venta', href: '?p=properties' },
  services: { label: 'Servicios', href: '?p=services' },
  about: { label: 'Sobre la empresa', href: '?p=about' },
  contact: { label: 'Contacto', href: '?p=contact' },
  news: { label: 'Noticias', href: '?p=news' },
  partners: { label: 'Socios', href: '?p=partners' },
};

const fr = {
  properties: { label: 'Biens à vendre', href: '?p=properties' },
  services: { label: 'Services', href: '?p=services' },
  about: { label: 'À propos de l’entreprise', href: '?p=about' },
  contact: { label: 'Contact', href: '?p=contact' },
  news: { label: 'Actualités', href: '?p=news' },
  partners: { label: 'Partenaires', href: '?p=partners' },
};

function toExample({ properties, services, about, contact, news, partners }: typeof en): MenuExample {
  return {
    brand,
    items: [properties, services, about, contact, news, partners],
    promoted: [properties, contact],
  };
}

export const menuExamples: Record<Locale, MenuExample> = {
  en: toExample(en),
  es: toExample(es),
  fr: toExample(fr),
};
