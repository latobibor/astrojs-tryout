export const components = [
  {
    id: 'menu-with-submenu',
    name: 'Mobile-friendly menu with submenu',
    summary:
      'Two-level site menu. Wide screens show the links that fit plus "More"; phones get a bottom bar within reach of the thumb. No JavaScript.',
  },
  {
    id: 'simple-menu',
    name: 'Mobile-friendly simple menu',
    summary:
      'The same menu for sites with a single level of links: no submenus, and much less code. No JavaScript.',
  },
] as const;

export type ComponentId = (typeof components)[number]['id'];
