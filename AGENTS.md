## Project

UX research on an Astro bed. Each lab compares several working solutions to one interface problem. The final goal is a component library of reusable design ideas to copy into other projects. See [README.md](README.md) for the process and the status of each lab.

- The library doesn't exist yet. Don't create its folder or extract components into it unless asked.
- Labs are for comparison, so alternatives may repeat each other's code. Don't merge them into shared abstractions.
- Some alternatives are deliberately flawed: `hamburger` is the control sample. Don't "fix" a flaw that its `review.md` or the research notes describe as intentional.

## Labs

`src/menus/` is the only lab so far, and the model for new ones:

- `<alternative>/`: `Menu.astro`, `menu.css` and `review.md`. Each alternative has its own BEM block prefix (e.g. `pp-nav`).
- `shared/`: sample data and `alternatives.ts`, the registry that drives the lab's navigation and index page.
- `lab/`: the frame around the experiments.
- `src/pages/menus/<alternative>/`: `index.astro` shows the review, `[size].astro` shows the menu at each item count.

To add an alternative, create both folders and register it in `alternatives.ts`. Then update the count in `src/pages/menus/index.astro` and the comparison in `src/pages/menus/research.md`.

### Writing

- In `review.md`, "The experiment" describes the design and can be written by an agent. "Review" is the author's own hands-on verdict: never write, reword or infer it.
- When a reviewed design changes, keep the old review and add a new heading for the new version.
- Back claims in `research.md` with a linked source, and check browser support before stating it.

## Component constraints

Build alternatives so that they can be extracted later:

- Prefer HTML and CSS over JavaScript. Where a script is needed, keep it small and record it in the `js` field of `alternatives.ts`.
- Put newer CSS features behind `@supports`, with a usable fallback.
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

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
