# Priority+

## The experiment

A single row of items. A small script (ResizeObserver) measures what fits and moves the rest into a "More" panel at the end of the row; on the narrowest screens the button reads "Menu". This is the only alternative whose switch is driven by the real width of the content rather than by a fixed number. Without JavaScript it falls back to the wrapping cluster.

The question: is content-measured overflow worth its JavaScript and the hidden items?

## Review

It was obvious what to do with it as well. Thumb navigation was a bit harder: reaching the upper left corner is uncomfortable.

I highly disliked the flash of all options, a side effect of some unwieldy JS magic.

The vertical overlay for submenus is good.
