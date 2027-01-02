import type { Locale } from '../../i18n/config';
import type { MenuGroup, MenuItem, MenuLink } from '../menu-with-submenu/types';

type MenuExample = {
  brand: MenuLink;
  items: MenuItem[];
  promoted: [MenuItem, MenuItem];
};

// Query-only hrefs reload the example instead of leaving it.
function link(label: string, page: string): MenuLink {
  return { type: 'link', label, href: `?p=${page}` };
}

function group(label: string, overviewLabel: string, page: string, children: MenuLink[]): MenuGroup {
  return { type: 'group', label, overviewLabel, href: `?p=${page}`, children };
}

const brand = link('Meridian Homes', 'home');

const en = {
  properties: group('Properties for sale', 'All properties for sale', 'properties', [
    link('Apartments', 'apartments'),
    link('Houses', 'houses'),
    link('New launches', 'new-launches'),
  ]),
  services: group('Services', 'All services', 'services', [
    link('Design and build', 'design-and-build'),
    link('Property management', 'property-management'),
  ]),
  about: group('About the company', 'Company overview', 'about', [
    link('Our story', 'our-story'),
    link('Careers', 'careers'),
  ]),
  contact: link('Contact', 'contact'),
  news: link('News', 'news'),
  partners: link('Partners', 'partners'),
};

const es = {
  properties: group('Propiedades en venta', 'Todas las propiedades en venta', 'properties', [
    link('Apartamentos', 'apartments'),
    link('Casas', 'houses'),
    link('Nuevas promociones', 'new-launches'),
  ]),
  services: group('Servicios', 'Todos los servicios', 'services', [
    link('Diseño y construcción', 'design-and-build'),
    link('Administración de inmuebles', 'property-management'),
  ]),
  about: group('Sobre la empresa', 'Información general de la empresa', 'about', [
    link('Nuestra historia', 'our-story'),
    link('Empleo', 'careers'),
  ]),
  contact: link('Contacto', 'contact'),
  news: link('Noticias', 'news'),
  partners: link('Socios', 'partners'),
};

const fr = {
  properties: group('Biens à vendre', 'Tous les biens à vendre', 'properties', [
    link('Appartements', 'apartments'),
    link('Maisons', 'houses'),
    link('Nouveaux programmes', 'new-launches'),
  ]),
  services: group('Services', 'Tous les services', 'services', [
    link('Conception et construction', 'design-and-build'),
    link('Gestion immobilière', 'property-management'),
  ]),
  about: group('À propos de l’entreprise', 'Présentation de l’entreprise', 'about', [
    link('Notre histoire', 'our-story'),
    link('Carrières', 'careers'),
  ]),
  contact: link('Contact', 'contact'),
  news: link('Actualités', 'news'),
  partners: link('Partenaires', 'partners'),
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
