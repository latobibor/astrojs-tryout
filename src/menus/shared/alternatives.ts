export const alternatives = [
  {
    id: 'cluster',
    name: 'Wrapping cluster',
    swap: 'None: intrinsic wrapping (no queries)',
    js: 'Optional: outside-click / Esc',
    summary: 'All items always visible; rows wrap as space runs out. Disclosure panels span the full bar width.',
  },
  {
    id: 'priority-plus',
    name: 'Priority+',
    swap: 'Content-measured (scroll-driven view timelines)',
    js: 'None',
    summary: 'One row; items that do not fully fit hide themselves and reappear in "More". CSS only: no measuring script, no layout shift.',
  },
  {
    id: 'scroll-strip',
    name: 'Scroll strip',
    swap: 'None: horizontal scrolling',
    js: 'None (popover + anchor positioning)',
    summary: 'Swipeable top-level strip; a sub-strip of chips opens beneath it. Same UI on every screen.',
  },
  {
    id: 'mega-drawer',
    name: 'Mega menu / drawer',
    swap: 'Viewport media query (64em)',
    js: 'Optional: outside-click / Esc',
    summary: 'Industry baseline: desktop bar with full-width mega panels; below the breakpoint a full-screen overlay accordion.',
  },
  {
    id: 'bottom-sheet',
    name: 'Bottom sheet',
    swap: 'Input modality + viewport (pointer: fine and ≥ 48em → inline bar)',
    js: 'Optional: outside-click / Esc',
    summary: 'A full-width top "Menu" bar (plus a bottom bar on touch) raises the same bottom-anchored sheet. Only a mouse on a wide screen gets an inline top bar.',
  },
  {
    id: 'menu-plus-links',
    name: 'Menu plus links',
    swap: 'Content-measured (scroll timeline) + viewport and input modality (36em, pointer: coarse → bottom bar)',
    js: 'None (popover)',
    summary: 'Priority+ and bottom sheet combined, one level only. Wide screens show the links that fit plus "More"; phones get a bottom bar with "Menu" between two promoted links.',
  },
  {
    id: 'sidebar-tree',
    name: 'Sidebar tree',
    swap: 'Container query (48rem)',
    js: 'None',
    summary: 'Wide containers get a sticky vertical tree beside content; narrow ones collapse it into an in-flow "Menu" disclosure.',
  },
  {
    id: 'hamburger',
    name: 'Hamburger drawer',
    swap: 'None: hidden behind an icon on every screen',
    js: 'None (popover)',
    summary: 'Control sample: the bog-standard enterprise pattern. Icon-only trigger in the top start corner opens an off-canvas accordion drawer.',
  },
] as const;

export type AlternativeId = (typeof alternatives)[number]['id'];
