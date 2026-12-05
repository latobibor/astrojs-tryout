# Bottom sheet

## The experiment

The switch is driven by the input device, not the width. With a touch screen (`pointer: coarse`) a full-width bar fixed to the bottom edge opens a sheet that grows upward from it, and the sheet's Close button sits where the thumb already is. With a mouse it is a wrapping top bar with dropdowns. The bar is full-width rather than a corner button, so the left and right thumb reach it equally.

Because it follows the pointer type, narrowing a desktop window keeps the mouse layout. Use touch emulation in devtools or a real device to see the sheet.

The question: does bottom placement really help one-handed use, and can people find a menu that is not at the top?

## Review

Best in terms of thumb navigation. Kudos for having the same area to close the opened vertical menu. It was great that it did not cover the entire screen.

It was also great that the button was full-width: it made it very easy to interact with.

The clear con is that it is not intuitive: people expect menus to be at the top. An improvement idea would be to have the same menu open from a new button at the top as well, effectively doubling the ways it can be opened.

Another problem was its JS reliance: when I shrank the screen, the bottom button never showed up.
