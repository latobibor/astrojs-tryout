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
    swap: 'Content-measured (ResizeObserver)',
    js: 'Required for overflow',
    summary: 'One row; whatever does not fit moves into a "More" panel. Without JS it degrades to the wrapping cluster.',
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
    swap: 'Input modality (pointer: coarse)',
    js: 'Optional: outside-click / Esc',
    summary: 'Touch: full-width bottom bar opens a bottom-anchored sheet. Mouse: wrapping top bar with dropdowns.',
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
