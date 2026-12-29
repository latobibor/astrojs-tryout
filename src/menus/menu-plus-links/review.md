# Menu plus links

## The experiment

A combination of the two favourites: Priority+ on wide screens and the bottom sheet on phones, sharing one panel. It needs no JavaScript. It was built from an implementation brief (`llm-briefs/UX-friendly-menu-implementation-brief.md`).

- **36em or wider:** a sticky top bar shows as many links as fit, in order. "More" appears only when some don't fit.
- **Under 36em with a mouse:** the top bar holds one "Menu" button.
- **Under 36em, touch-first:** the top bar scrolls away. A bar fixed to the bottom edge holds a promoted link, "Menu", and a second promoted link.

The panel always lists every link, including the ones already visible in the bar, so its order never changes. On phones it rises from the bottom bar whichever button opened it, and "Menu" turns into "Close" in the same place.

Links that don't fit wrap onto a second row, which is clipped. A CSS scroll timeline is active only while its container overflows, so it works as the detector that hides clipped links and shows "More". In browsers without scroll-driven animations, "More" is always visible.

The brief covered one level only; submenus were added on top of it. In the bar, an item with a submenu opens a dropdown. In the panel, it expands in place, one at a time. The two links in the bottom bar never open a submenu: they go straight to the overview page.

The questions: do two promoted links earn their place in the bottom bar? Is it confusing that the panel repeats links that are already visible?

## Review

The big question of this experiment was how it would perform on mobile screens. The fact that the "Menu" button on the bottom is not full width visually clears up the bottom menu by feel. The animation for opening/closing the popover open and close towards the bottom menu helping users to easily locate the bottom menu in case they missed it (because most websites don't offer them a bottom menu in mobile.)
