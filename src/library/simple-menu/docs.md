A site menu with a single level of links that needs no JavaScript. If some items need a submenu, use [Mobile-friendly menu with submenu](/library/menu-with-submenu/) instead.

Its layout follows the width of the viewport and the type of pointer:

- **36em or wider:** a sticky top bar shows as many links as fit, in order. "More" appears only when some don't fit.
- **Under 36em with a mouse:** the top bar holds one "Menu" button.
- **Under 36em on a touch screen:** the top bar scrolls away. A bar fixed to the bottom edge, the dock, holds a promoted link, "Menu", and a second promoted link.

"More" and "Menu" open the same panel, which always lists every link.

## Install

1. Copy `src/library/simple-menu/` into your project. You can leave out `docs.md`.
2. Install `sass` as a dev dependency.
3. Provide the [tokens](#tokens) and the [reset](#reset).

## Usage

Put `Menu` first in the body and `Dock` last, so the tab order matches the screen. Use them together: `Dock` opens the panel that `Menu` renders. Use one of each per page.

```astro
---
import Dock from '../simple-menu/Dock.astro';
import Menu from '../simple-menu/Menu.astro';
import type { MenuLink } from '../simple-menu/types';

const brand: MenuLink = { label: 'Meridian Homes', href: '/' };

// menu items, most important first
const services: MenuLink = { label: 'Services', href: '/services/' };
const news: MenuLink = { label: 'News', href: '/news/' };
const contact: MenuLink = { label: 'Contact', href: '/contact/' };

const currentHref = Astro.url.pathname;
---

<body>
  <Menu
    brand={brand}
    items={[services, news, contact]}
    labels={{ navigation: 'Main', more: 'More', menu: 'Menu' }}
    currentHref={currentHref}
  />
  <main>…</main>
  <!-- On small touch screens a thumb accessible sticky bottom menu appears -->
  <Dock
    promoted={[services, contact]}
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
| `items` | `MenuLink[]` | Most important first: the last ones move into "More" first |
| `labels` | `MenuLabels` | `navigation`, `more`, `menu` |
| `currentHref` | `string` (optional) | Marks the link with exactly this `href` |

### Dock

| Prop | Type | Notes |
|---|---|---|
| `promoted` | `[MenuLink, MenuLink]` | The links on either side of "Menu", usually two of the `items` |
| `labels` | `DockLabels` | `navigation`, `menu`, `close` |
| `currentHref` | `string` (optional) | Same as in `Menu` |

## Translations

The component contains no text of its own. Every label is a prop.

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
| `--menu-surface` | Background of the bars and the panel |
| `--menu-max-inline-size` | Width of the top bar's content |
| `--menu-active` | Background of current and hovered links |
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

- **Popover API:** required. Without it the panel doesn't work.
- **Scroll-driven animations:** hide the links that don't fit and show "More" only when needed. Without them, "More" is always visible.
- **Anchor positioning:** attaches the panel to its button. Without it the panel opens at the end edge, below the height of the bar.
