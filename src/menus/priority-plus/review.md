# Priority+

## The experiment

A single row of items. Whatever doesn't fit moves into a "More" panel at the end of the row. This is the only alternative whose switch is driven by the real width of the content rather than by a fixed number.

The row clips anything past its edge, and every item is a CSS scroll-driven animation *view timeline*. An item that doesn't fully fit is in its timeline's "entry" range. That one condition does three things: it hides the item in the row, it reveals the item's copy in the More panel (the panel reads the item's timeline through `timeline-scope`), and, for the last item, it reveals the More button. When everything fits, nothing overflows, the timelines go inactive, and More stays hidden. Dropdowns are popovers placed with anchor positioning, so the clipped row doesn't cut them off.

Browsers without scroll-driven animations (Baseline only since Firefox 159, October 2026) get the wrapping cluster instead.

*Revised after the first review.* The original version measured the items with a script (ResizeObserver) and hid the overflow after the first paint, which caused the jump on load described below. The CSS version replaced it.

The question: is content-measured overflow worth hiding items behind "More", and can it run without JavaScript?

## Review

### First version (JavaScript)

It was obvious what to do with it as well. Thumb navigation was a bit harder: reaching the upper left corner is uncomfortable.

I highly disliked the flash of all options, a side effect of some unwieldy JS magic.

The vertical overlay for submenus is good.

### Current version (CSS only)

It absolutely overtakes the JS version. The JS version jumps when the page loads; this version doesn't.

It's not 100% perfect, though: in Edge and Chrome there is still a "flash" of the other menu items. It is very, very quick, but visible. There's no jumping, which is great. In Firefox and Safari no flash can be observed.

On desktop it outperforms the bottom sheet.
