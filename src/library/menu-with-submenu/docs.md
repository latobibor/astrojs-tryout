A site menu with two levels that needs no JavaScript. Its layout follows the width of the viewport and the type of pointer:

- **36em or wider:** a sticky top bar shows as many links as fit, in order. "More" appears only when some don't fit.
- **Under 36em with a mouse:** the top bar holds one "Menu" button.
- **Under 36em on a touch screen:** the top bar scrolls away. A bar fixed to the bottom edge, the dock, holds a promoted link, "Menu", and a second promoted link.

"More" and "Menu" open the same panel, which always lists every item. An item with a submenu opens a dropdown in the bar and expands in place in the panel.

## Install

1. Copy `src/library/menu-with-submenu/` into your project. You can leave out `docs.md`.
2. Install `sass` as a dev dependency.
3. Provide the [tokens](#tokens) and the [reset](#reset).

## Usage

Put `Menu` first in the body and `Dock` last, so the tab order matches the screen. Use them together: `Dock` opens the panel that `Menu` renders. Use one of each per page.

```astro
---
import Dock from '../menu-with-submenu/Dock.astro';
import Menu from '../menu-with-submenu/Menu.astro';
import type { MenuItem, MenuLink } from '../menu-with-submenu/types';

// basic menu items
const brand: MenuLink = { type: 'link', label: 'Meridian Homes', href: '/' };
const news: MenuItem = { type: 'link', label: 'News', href: '/news/' };
const contact: MenuItem = { type: 'link', label: 'Contact', href: '/contact/' };

// a sub menu definition
const servicesWithSubmenus: MenuItem = {
  type: 'group',
  label: 'Services',
  href: '/services/',
  overviewLabel: 'All services',
  children: [
    { type: 'link', label: 'Design and build', href: '/services/design-and-build/' },
    { type: 'link', label: 'Property management', href: '/services/property-management/' },
  ],
};

const currentHref = Astro.url.pathname;
---

<body>
  <Menu
    brand={brand}
    items={[servicesWithSubmenus, news, contact]}
    labels={{ navigation: 'Main', more: 'More', menu: 'Menu' }}
    currentHref={currentHref}
  />
  <main>…</main>
  <!-- On small touch screens a thumb accessible sticky bottom menu appears -->
  <Dock
    promoted={[servicesWithSubmenus, contact]}
    labels={{ navigation: 'Quick links', menu: 'Menu', close: 'Close' }}
    currentHref={currentHref}
  />
</body>
```

On phones, set `viewport-fit=cover` so the bars can respect the safe areas around a notch or home indicator:

```html
<meta name="viewport" content="width=device-width, viewport-fit=cover" />
```

## Props

### Menu

| Prop | Type | Notes |
|---|---|---|
| `brand` | `MenuLink` | The link at the start of the bar |
| `items` | `MenuItem[]` | Most important first: the last ones move into "More" first |
| `labels` | `MenuLabels` | `navigation`, `more`, `menu` |
| `currentHref` | `string` (optional) | Marks the link with exactly this `href`, and the group that contains it |

### Dock

| Prop | Type | Notes |
|---|---|---|
| `promoted` | `[MenuItem, MenuItem]` | An item with a submenu links straight to its own page |
| `labels` | `DockLabels` | `navigation`, `menu`, `close` |
| `currentHref` | `string` (optional) | Same as in `Menu` |

## Translations

The component contains no text of its own. Every label is a prop, and each is a whole phrase, so nothing is assembled in code. For example, `overviewLabel` is "All services" in English and "Tous les services" in French.

```astro
---
const t = getMessages(locale);
---

<Menu brand={brand} items={items} labels={t.menu} />
```

The layout uses logical properties, so it also follows `dir="rtl"`.

## Tokens

The component reads these custom properties from `:root`:

- **Colour:** `--color-text`, `--color-border`, `--color-accent`, `--color-on-accent`
- **Type:** `--step-0`, `--step-1`
- **Space:** `--space-3xs`, `--space-2xs`, `--space-xs`, `--space-s`, `--space-xs-s`, `--space-s-m`
- **Shape and motion:** `--radius-s`, `--radius-m`, `--radius-l`, `--duration-fast`, `--duration-base`

It defines its own on `:root` in `Menu.astro`. Edit them there:

| Token | Purpose |
|---|---|
| `--menu-surface` | Background of the bars and panels |
| `--menu-max-inline-size` | Width of the top bar's content |
| `--menu-active` | Background of current, open and hovered items |
| `--menu-target` | Height of touch targets |

The 36em breakpoint is `$narrow` in `_modes.scss`.

## Reset

The component expects these rules, which most resets include:

```css
*,
*::before,
*::after {
  box-sizing: border-box;
}

* {
  margin: 0;
}

button {
  font: inherit;
}
```

## Browser support

- **Popover API:** required. Without it the panel and dropdowns don't work.
- **Scroll-driven animations:** hide the links that don't fit and show "More" only when needed. Without them, "More" is always visible.
- **Anchor positioning:** attaches panels to their buttons. Without it they open at the end edge, below the height of the bar.
