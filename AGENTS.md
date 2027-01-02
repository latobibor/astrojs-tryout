## Project

UX research on an Astro bed. Each lab compares several working solutions to one interface problem. The winners go into a component library of reusable design ideas to copy into other projects. See [README.md](README.md) for the process and the status of each lab.

- Don't extract components into the library unless asked.
- Labs are for comparison, so alternatives may repeat each other's code. Don't merge them into shared abstractions.
- Some alternatives are deliberately flawed: `hamburger` is the control sample. Don't "fix" a flaw that its `review.md` or the research notes describe as intentional.

## Labs

`src/menus/` is the only lab so far, and the model for new ones:

- `<alternative>/`: `Menu.astro`, any components it is split into, and `review.md`. Styles follow [Styling](#styling), as in `menu-plus-links`. The other alternatives predate that guide and still use `menu.css` with BEM names: don't copy that, and don't convert them unless asked.
- `shared/`: sample data and `alternatives.ts`, the registry that drives the lab's navigation and index page.
- `lab/`: the frame around the experiments.
- `src/pages/menus/<alternative>/`: `index.astro` shows the review, `[size].astro` shows the menu at each item count.

To add an alternative, create both folders and register it in `alternatives.ts`. Then update the count in `src/pages/menus/index.astro` and the comparison in `src/pages/menus/research.md`.

### Writing

- In `review.md`, "The experiment" describes the design and can be written by an agent. "Review" is the author's own hands-on verdict: never write, reword or infer it.
- When a reviewed design changes, keep the old review and add a new heading for the new version.
- Back claims in `research.md` with a linked source, and check browser support before stating it.

## Library

`src/library/` is self-contained: nothing in it may import from `src/menus/`.

- `<component>/`: one folder to copy into a project, with a `docs.md`. Components don't share code with each other; duplication is deliberate.
- Components contain no text. Labels are props, and each is a whole translatable phrase.
- `components.ts`: the registry that drives the sidebar and the index page.
- `examples/`: translated sample content. `site/`: the frame around the components.
- `src/pages/library/<component>.astro` is the documentation page. `src/pages/[locale]/library/<component>.astro` is the live example it shows in an iframe.

## Component constraints

Build alternatives so that they can be extracted later:

- Where a script is needed, keep it small and record it in the `js` field of `alternatives.ts`.
- Support touch, mouse and keyboard. Open on click or tap, never on hover alone.
- Size touch targets with `--target-size`.
- Site navigation uses the disclosure pattern, not `role="menu"`.
- Take content through props. Don't import sample data into a component; importing its types is fine.

Known obstacle to extraction: the menus rely on tokens (`--target-size`, `--wrapper-max`, `--color-surface` and others) and on `ul` and `a` resets that are defined in `src/menus/lab/lab.css`, not in `src/styles/`.

## Briefs

`llm-briefs/` holds implementation briefs with reference HTML and CSS. A brief's "Decisions already made" are settled. Adapt its names and tokens to this project, and report conflicts instead of silently changing the behaviour.

## Checks

After changing code, run `npm run check` and `npm run typecheck`. There is no lint script or test suite.

## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Styling

Target current browsers; add no legacy fallbacks. Put a feature that some current
browsers still lack behind `@supports`, with a usable fallback.

### Where styles go
Start local. Write styles in the `<style>` of the `.astro` file that owns the
markup, and do NOT wrap them in `@layer`. Unlayered styles beat global layers,
which is how local exceptions work.

Shared styles live in `src/styles/global.css`, always inside a layer. Import it
once, in the base layout. It starts with `@layer reset, tokens, base, layout;`
- `tokens`: custom properties on `:root`
- `base`: bare element defaults (`body`, `h2`, `a`)
- `layout`: a few small, generic layout classes

Import third-party CSS into a layer listed before `base`.

### SCSS
SCSS is welcome where it makes the code clearer: `<style lang="scss">`.
- Use a mixin to group the declarations or the condition behind one intention,
  and name it after that intention, so the code describes itself:

```scss
@mixin when-thumb-dock-is-shown {
  @media (width < 36em) and (pointer: coarse) {
    @content;
  }
}

.menu {
  @include when-thumb-dock-is-shown {
    position: static;
  }
}
```

- Keep a mixin in the component that uses it. When several components need it,
  move it to a partial that outputs no CSS of its own, and load it with `@use`.

### When to move a style up
Move it only when it is reused for the same reason, not because it looks alike.
- Same value → token
- Same intention in several components → mixin in a shared partial
- Same default for an HTML element → `base`
- Same simple arrangement, different content → `layout` class
- Same markup and style → Astro component, not a global class

Delete the local copies after moving, or they will keep overriding it.

### Global layout classes
Reserved names: `.stack`, `.cluster`, `.center`
- These are the only global classes. Ask before adding one, then list it here.
- Don't reuse a reserved name for a component root or part: the global styles
  leak in. Pick another name and tell the user about the near miss.
- Before adding a reserved name, search existing components for it. If it is
  already used, warn the user before continuing.
- If a clash has already happened, suggest renaming all global layout classes
  with an `l-` prefix.
- Use them in markup as they are. Don't redefine them in a component.
- Set each layout variable on the class that uses it, so nesting resets it:

```css
@layer layout {
  .stack {
    --stack-space: var(--space-m);
    display: flex;
    flex-direction: column;
    gap: var(--stack-space);
  }
}
```

### Layout components
Make a layout an Astro component when it needs several elements, named slots or
props.
- Put `display`, `grid-template-*` and `gap` on the component's own element.
- Scoped styles don't reach slotted content. Wrap each slot in an element the
  component owns. If that isn't possible, use `.tile-grid > :global(*)`.

### Naming
- Root: the file name in kebab case: `PromoCard.astro` → `.promo-card`.
- Parts: short names for the role: `.title`, `.media`. No BEM `__` or `--`.
- Variants: data attributes, set through props: `data-variant="featured"`.
- State: real attributes or pseudo-classes: `[aria-expanded="true"]`, `[open]`,
  `:disabled`. Never add ARIA only for styling.
- Prefix `@keyframes` and component custom properties with the component name.
  Astro does not scope either.

### Selectors
- Use a single class, plus an attribute or pseudo-class if needed.
- No styling by ID, no selectors that depend on wrapper depth.
- Use `!important` only for reduced-motion resets.
- Style bare elements only in `base` or for Markdown/CMS content. For that
  content, use `.wrapper :global(h2)` in the component that renders it.

### Components
- Use semantic HTML first. Add a `div` only when layout needs one.
- Rely on base styles. Override them only for a deliberate exception, using a
  token where one exists.
- Don't pass `class` or style a child from its parent. Give the child a prop,
  or wrap it and style the wrapper.
- Use custom elements only to attach behavior, not as styling hooks.

### Component boundaries
A component's border is the limit of its responsibility.
- Inside (the component): padding, border, background, inner layout.
- Outside (the parent): margin, width, `grid-column`/`grid-row`, `align-self`,
  `position` offsets, `z-index`.
- A component fills the space it is given and adapts with container queries.
  Exception: things with a natural size, such as icons, avatars and buttons.
- Exception: components attached to the viewport or the top layer (sticky bars,
  docks, popovers) own their `position`, offsets and `z-index`, and may use
  viewport media queries.
- Space siblings with `gap` on the parent, not margins on the children. For
  uneven spacing, nest layouts.
- To place a child component, wrap it in an element the parent owns and style
  the wrapper.

### Performance
- Set inherited properties (font, color, line-height) once, high in the tree.
- Prefer HTML and CSS, including container queries and `:has()`, to JavaScript.
- Animate only `transform` and `opacity` where possible.
- Give images and video `width` and `height`, or an `aspect-ratio`.

### Example

```astro
---
const { variant } = Astro.props;
---
<article class="promo-card stack" data-variant={variant}>
  <h2 class="title"><slot name="title" /></h2>
  <slot />
</article>

<style>
  .promo-card { --stack-space: var(--space-s); padding: var(--space-m); }
  .promo-card[data-variant="featured"] { border: 2px solid; }
  .title { font-size: var(--text-xl); }
</style>
```

### Before finishing
- Every new class has a rule, and every rule matches markup.
- No raw color, spacing, font size, radius or duration where a token exists.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
