# Wrapping cluster

## The experiment

Every top-level item is always visible, laid out as an Every Layout *Cluster*: a flex row that wraps onto new lines when it runs out of room. There are no breakpoints, media queries or container queries, so wrapping is the only "responsive" behaviour. Submenus are `<details>` disclosures whose panels span the full width of the bar. On a phone they become a vertical list.

The question: does a layout with no switching mechanism hold up from 3 to 14 items, and from phones to wide monitors?

## Review

Obvious, no need for explanation, but it takes too much screen real estate. That problem was a bit of an advantage on mobile, as the menu was easier to reach when I tried thumb-only navigation.

Traversing the openable menu on mobile was easy: the vertical layout is easy to navigate and scroll. This applies to all versions that use this vertical overlay.
