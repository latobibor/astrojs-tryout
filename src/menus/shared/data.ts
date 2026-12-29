import type { GetStaticPaths } from 'astro';

export type MenuLink = { type: 'link'; slug: string; label: string; href: string };
export type MenuGroup = { type: 'group'; slug: string; label: string; href: string; children: MenuLink[] };
export type MenuItem = MenuLink | MenuGroup;

// Query-only hrefs resolve against the current path, so every link reloads the same alternative.
const link = (label: string): MenuLink => {
  const slug = label.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  return { type: 'link', slug, label, href: `?p=${slug}` };
};

const group = (label: string, children: string[]): MenuGroup => ({
  ...link(label),
  type: 'group',
  children: children.map(link),
});

// Ordered by business priority: Priority+ hides from the end, and smaller sizes slice from the start.
const allItems: MenuItem[] = [
  group('Properties for sale', [
    'Apartments',
    'Houses',
    'Penthouses',
    'Commercial units',
    'Land plots',
    'New launches',
    'Off-plan',
    'Resale',
    'Price lists',
    'Floor plans',
  ]),
  group('Previous projects', ['Residential', 'Mixed use', 'Office', 'Hospitality', 'Regeneration', 'Archive by year']),
  group('Services', ['Design & build', 'Project management', 'Property management', 'Investment advisory', 'Interior fit-out']),
  group('About the company', ['Our story', 'Leadership', 'Careers', 'Sustainability', 'Awards', 'Press']),
  link('Contact'),
  group('Famous works', ['The Glass Spire', 'Old Mill Conversion', 'Canal Wharf', 'Meridian Tower']),
  group('Legal', ['Privacy policy', 'Cookie policy', 'Terms of use', 'Complaints', 'Accessibility statement']),
  group('Current developments', ['Riverside Quarter', 'Northgate Lofts', 'Harbour View', 'Oakfield Gardens']),
  group("Buyer's guide", ['Mortgages', 'Buying process', 'FAQs', 'Shared ownership']),
  link('News'),
  group('Investors', ['Annual reports', 'Shareholder information', 'ESG', 'Governance']),
  link('Partners'),
  group('Customer care', ['Report a defect', 'Warranty', 'Homeowner portal']),
  link('Book a viewing'),
];

export const sizes = [3, 5, 7, 10, 14] as const;
export type Size = (typeof sizes)[number];

export const menuItems = (size: Size): MenuItem[] => allItems.slice(0, size);

export const brand = link('Meridian Homes');

// The two most important items, so they exist at every size.
export const promotedItems: [MenuItem, MenuItem] = [allItems[0], allItems[1]];

export const sizePaths = (() =>
  sizes.map((size) => ({ params: { size: String(size) }, props: { size } }))) satisfies GetStaticPaths;
