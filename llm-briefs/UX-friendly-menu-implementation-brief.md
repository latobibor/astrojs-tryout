# Site menu: implementation brief

Implement the menu in this project from `menu.html` (reference markup) and `menu.css` (reference styles). Adapt names, tokens and components to the project's conventions, but keep the behaviour below. The menu needs no JavaScript to open, close or lay out.

## Before you write code

1. Find the current header, its nav data source, the global CSS reset, the design tokens and the router.
2. Ask me for anything you can't find in the project:
   - the link order, most important first
   - the two destinations to promote in the bottom bar
   - whether any item has a submenu (this design covers one level only)
3. Report conflicts with "Things that break it" below before changing global styles.

## Behaviour

| Situation | Result |
|---|---|
| 36em or wider, any pointer | Sticky top bar. As many links as fit, in order. "More" shows only when some don't fit. |
| Under 36em, mouse | Sticky top bar with one "Menu" button. |
| Under 36em, touch-first | Top bar scrolls away. A fixed bottom bar holds link, Menu, link. |
| Any touch input | Targets are at least 3rem. Bottom bar targets are 3.75rem. |

- One panel (`#nav-panel`) holds the full list. The top and bottom buttons both open it.
- On touch phones the panel always rises from the bottom bar and closes back down into it, whichever button was used. **This motion is approved. Keep it.**
- Pressing the top button lights a ring on the bottom button, which fades. **This cue is approved. Keep it.** It must not play when the bottom button is pressed.
- While the panel is open, the bottom button reads "Close" and stays in the same place.

## Decisions already made

- Use the bottom bar with two promoted links. A floating button was tested and rejected as intrusive. Don't lift the bar off the edge or make it float.
- Don't add width breakpoints for individual links. The browser fits them.
- Don't scale touch targets with screen width. Only text, link padding and gutters are fluid.
- The panel lists every link, including ones visible in the bar. CSS alone can't cheaply remove the visible ones, and a stable list is easier to learn.

## How links move into "More"

`.nav-strip` is a wrapping flex row, one row tall, with `overflow: hidden`. Links that don't fit wrap to a second row and are clipped. A scroll timeline is active only when its container overflows, so it works as an overflow detector:

- `view(block)` on each `li` sets clipped links to `visibility: hidden`, which removes them from the tab order.
- `--nav-strip`, shared through `timeline-scope`, makes "More" visible.
- The zero-width `::before` lets even the first link wrap when it is too wide.

Support: Chrome and Edge 115, Safari 26, Firefox 159. In older browsers "More" always shows, and focusing a clipped link scrolls it into view.

## Fluid values

Utopia's method, using `cqi` (header width) in place of `vw`:

    slope = (max - min) / (1240 - 360)
    intercept = min - 360 * slope
    clamp(min in rem, intercept in rem + slope * 100cqi, max in rem)

Keep the `rem` part so text still follows the reader's text size. Keep each maximum font size within 2.5 times its minimum. If the project already has Utopia tokens, use those.

## Things that break it

- **No `box-sizing: border-box` reset.** Bar and dock heights assume it.
- **Root font size other than 100%**, such as `html { font-size: 62.5% }`. Convert the `rem` values.
- **`overflow: clip` on `.nav-strip`.** It must be `hidden`, because `clip` makes no scroll container.
- **Reduced-motion resets such as `* { animation: none !important }`.** These switch off the detector. The CSS keeps "More" visible as a safety net. Better, exempt `.nav-strip li` and `.nav-open`.
- **`overflow: hidden` on an ancestor of `.nav-bar`.** It breaks `position: sticky`.
- **Missing `viewport-fit=cover`** in the viewport meta tag. Without it the safe-area insets are zero.
- **Chat widgets, cookie banners and other fixed items at the bottom.** Offset them by `var(--nav-dock)`.
- **A CSP that blocks inline handlers.** Replace `ontouchstart=""` with an empty `touchstart` listener on the button, or drop it if older iOS isn't supported.

## If the site uses client-side routing

The page doesn't reload, so the panel stays open after a link is followed. Close it in the router's "after navigation" hook:

```js
document.getElementById('nav-panel')?.hidePopover();
```

Also update `aria-current="page"` in all three places: strip, panel and dock. Render the strip and the panel from one data source.

## Acceptance checks

Automate these with the project's browser test tool. Step through widths from 580 to 1700px.

- [ ] No link is ever partly visible, and the page never scrolls sideways.
- [ ] "More" is visible exactly when at least one link is clipped.
- [ ] Clipped links can't be reached with Tab.
- [ ] The three checks above also pass with the longest translation, with text at 200%, and in right-to-left if supported.
- [ ] At 320px and 390px with touch emulation, both buttons open the panel, and the bottom button closes it.
- [ ] The ring appears after pressing the top button and not after pressing the bottom one.
- [ ] Escape closes the panel and focus returns to the button that opened it.
- [ ] With reduced motion on, the panel and the ring don't animate and "More" is visible.
- [ ] Focused page content is never hidden behind either bar.

Check by hand on real devices:

- [ ] iPhone Safari: scroll until the toolbar collapses, then tap the bottom bar. The first tap must work.
- [ ] iPhone and Android: the back gesture while the panel is open. Note what happens and tell me.
- [ ] iPad with and without a trackpad, and a touchscreen laptop.
- [ ] Firefox and Safari on desktop. The reference has been run only in Chrome 159.
