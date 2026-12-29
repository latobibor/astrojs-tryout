---
layout: ../../menus/lab/DocLayout.astro
title: Menu lab · research notes
---

# Research notes

Scope: a two-level site menu with 3–14 top-level items, from 320px phones to 2560px+ desktops, for mouse and touch, with no bias towards either hand.

## 1. Ergonomics: touch vs mouse

**Hidden navigation costs discoverability.** NN/g measured hidden (hamburger) navigation being used about half as often as visible or combo navigation on desktop (27% vs 48–50%), with longer task times. On phones the penalty was smaller but still there. Their advice: keep the nav visible on desktop, and on mobile consider visible or combination navigation and give the menu a bigger footprint.
→ *cluster*, *priority-plus*, *scroll-strip* and *sidebar-tree* keep items visible; *mega-drawer* and *bottom-sheet* hide them on small or touch screens.

**How phones are actually held (Hoober).** Across 1,300+ observations: about 49% one-handed, 36% cradled (one hand holds, the other taps), 15% two-thumbed. About 75% of touches are made by a thumb. People shift their grip often, and they prefer to tap near the **centre** of the screen; accuracy drops towards the corners. Hoober himself says the popular "thumb zone" heat-map is overused as a single standard.
→ A top corner (the classic hamburger spot) is the worst reach for a one-handed user, and only one of the two hands is near it. A **full-width** bottom control is reachable by either thumb, so *bottom-sheet* uses one, not a corner floating action button.

**The bottom-sheet caveat.** NN/g calls "bottom sheets improve reachability" a largely incorrect rationale because grips vary. Treat bottom placement as a hypothesis to test, not a rule.

**Handedness.** None of the sources study left-handed web navigation directly. Reach mirrors across the vertical axis, so the only design that is fair to both hands is one that is symmetric or spans the full width. Rules applied here:
- Panels span the full bar width instead of hanging off a trigger, so nothing opens towards one edge (cluster, priority-plus, mega-drawer desktop, scroll-strip).
- Overlays are full-screen or full-width (mega-drawer mobile, bottom-sheet), not side drawers. The *hamburger* control sample breaks this rule on purpose.
- The one deliberate asymmetry is Priority+'s "More" at the inline end. That is a convention, and something to judge in testing.

**Target sizes.** WCAG 2.2 SC 2.5.8 (AA) requires 24×24 CSS px or enough spacing; SC 2.5.5 (AAA) is 44×44. `--target-size` is 44px unless *every* pointer is fine (`(pointer: fine) and (not (any-pointer: coarse))`), so touch laptops keep big targets.

**Hover vs click.** Hover-opened mega menus need a ~300–500ms intent delay, a close delay, and a diagonal "safe triangle" (NN/g, Baymard, Smashing). Without those they flicker or switch panels on diagonal mouse moves, and hover does not exist on touch. All alternatives here **open on click/tap only**. This removes a whole class of JS and gives one interaction model for both input types.

**Semantics.** APG: site navigation is a *disclosure* pattern (buttons with `aria-expanded` that show lists of links), **not** `role="menu"`/`menubar`. Those roles promise app-style arrow-key behaviour that site nav should not implement. `<details>/<summary>` and `popovertarget` buttons both expose expanded state natively.

## 2. Swap mechanics

| Mechanism | Used by | Strength | Weakness |
|---|---|---|---|
| None, intrinsic wrapping (Every Layout Cluster) | cluster | No magic numbers. Works in any container | At 10–14 items on a phone the wrapped block eats the first screen |
| Content-measured (Priority+) | priority-plus | Responds to the *real* content width: the right answer for any item count or label length. CSS only via scroll-driven view timelines, no layout shift | Scroll-driven animations only Baseline since Oct 2026 (older browsers get the wrapping fallback). Chromium paints a brief flash before timelines resolve. Hidden items lose discoverability. The first, ResizeObserver version was dropped for its layout shift on load |
| None, horizontal scrolling | scroll-strip | Constant height. Scales to any count. Swipe is a natural touch gesture | Off-screen items are hidden in practice. Mouse wheels don't scroll sideways (scrollbar kept visible) |
| Viewport media query | mega-drawer | Familiar. Each mode can be tuned on its own | The breakpoint has nothing to do with item count: 14 items at 1100px still wrap. Breaks when placed in a narrow container |
| Input modality + viewport (`pointer`, 48em) | bottom-sheet | Ergonomics follow the input device: a touch tablet in landscape still gets the sheet. Narrow windows get it too | Two conditions to reason about. `pointer` reports the *primary* pointer only |
| Content-measured + viewport + input modality (36em, `pointer`) | menu-plus-links | Shows as many links as fit, and moves the menu within thumb reach on phones. One panel for every mode, no JavaScript | One level only. The panel repeats links that are already visible. Three conditions to reason about. Without scroll-driven animations, "More" always shows |
| None, always hidden | hamburger | Constant, minimal header at any size. Familiar to users | Worst discoverability (NN/g), worst reach (top corner, one hand only). A control sample |
| Container query | sidebar-tree | Component-level. Survives being dropped into any layout region | Still a fixed threshold, just a local one |

Every Layout's stance is to let content and `flex-basis` decide, and to add a threshold only where a layout must change *kind* (inline bar → overlay, row → column). The alternatives cover the range: no threshold (cluster, scroll-strip), a content threshold (priority-plus), and fixed thresholds of three kinds (viewport, modality, container).

## 3. Screen-size spectrum

- **320–400px phones:** only scroll-strip and the hidden-nav options keep the first screen for content at 14 items. The cluster at 14 items is the deliberate worst case.
- **Tablets (768–1024px):** this is where viewport breakpoints show their seams. Try mega-drawer at 10/14 items around 1024–1200px.
- **2560px+ monitors:** all bars cap their content at `--wrapper-max` (80rem), so items and panels don't drift to opposite screen edges. The sidebar tree stays a fixed-width column.

## 4. Platform features relied on (all Baseline by late 2026)

- `<details name>` exclusive accordions. Zero-JS dropdowns, but no light dismiss: `shared/dismiss-details.ts` (~25 lines) adds outside-click and Escape.
- Popover API + `popovertarget`: free light dismiss, Escape, top layer (escapes `overflow` clipping, which the scroll strip needs). Invoker commands (`commandfor`) reached Baseline in Dec 2025 and are a drop-in alternative.
- CSS anchor positioning (Baseline Jan 2026, Firefox 147; Safari 26 partial). Scroll-strip gates it behind `@supports`.
- `::details-content` (Baseline 2025): sidebar-tree force-expands the closed `<details>` in wide containers.
- `@starting-style` + `transition-behavior: allow-discrete` for popover enter and exit.

## 5. What to look at while testing

1. Switch 3 → 14 items at 360px, 820px, 1280px and 2560px wide. Check where each alternative stops looking intentional.
2. Hold the phone in the left hand, then the right. Count thumb stretches or grip changes needed to reach a second-level link.
3. Keyboard only: Tab, Enter/Space, Escape. Does focus return to the trigger?
4. Devtools coverage: total CSS/JS shipped per alternative (each route bundles only its own).

## Sources

- [NN/g: Hamburger menus and hidden navigation hurt UX metrics](https://www.nngroup.com/articles/hamburger-menus/)
- [NN/g: Find navigation on desktop: not hamburger](https://www.nngroup.com/articles/find-navigation-desktop-not-hamburger/)
- [NN/g: Bottom sheets](https://www.nngroup.com/articles/bottom-sheet/)
- [NN/g: Mega menus work well](https://www.nngroup.com/articles/mega-menus-work-well/) and [Timing exposing content](https://www.nngroup.com/articles/timing-exposing-content)
- [Hoober: How do users really hold mobile devices (UXmatters)](https://www.uxmatters.com/mt/archives/2013/02/how-do-users-really-hold-mobile-devices.php)
- [Smashing: The thumb zone](https://smashingmagazine.com/2016/09/the-thumb-zone-designing-for-mobile-users) and [Bottom navigation on mobile web](https://smashingmagazine.com/2019/08/bottom-navigation-pattern-mobile-web-pages)
- [Smashing: When hover menus fail](https://smashingmagazine.com/2021/05/frustrating-design-patterns-mega-dropdown-hover-menus/) and [Baymard: drop-down flickering](https://baymard.com/research-articles/dropdown-menu-flickering-issue)
- [W3C: Understanding SC 2.5.8 Target size (minimum)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-minimum) and [2.5.5 (enhanced)](https://www.w3.org/WAI/WCAG22/Understanding/target-size-enhanced)
- [APG: Disclosure navigation menu](https://www.w3.org/WAI/ARIA/apg/patterns/disclosure/examples/disclosure-navigation/) and [Adrian Roselli: Link + disclosure widget navigation](https://adrianroselli.com/2019/06/link-disclosure-widget-navigation.html)
- [Brad Frost: Revisiting the priority pattern](https://bradfrost.com/blog/post/revisiting-the-priority-pattern/)
- [Every Layout: Switcher](https://every-layout.dev/layouts/switcher/), [rudiments](https://every-layout.dev/rudiments/)
- [MDN: Invoker Commands API](https://developer.mozilla.org/docs/Web/API/Invoker_Commands_API), [web.dev: New in January 2026 (anchor positioning Baseline)](https://web.dev/blog/web-platform-01-2026)
