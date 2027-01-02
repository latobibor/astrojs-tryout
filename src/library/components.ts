export const components = [
  {
    id: 'menu-with-submenu',
    name: 'Mobile-friendly menu with submenu',
    summary:
      'Two-level site menu. Wide screens show the links that fit plus "More"; phones get a bottom bar within reach of the thumb. No JavaScript.',
  },
] as const;

export type ComponentId = (typeof components)[number]['id'];
