# astrojs-tryout

UX research written on an [Astro](https://astro.build) bed. Each lab takes one interface problem, builds several working answers to it, and reviews them side by side on real devices.

The goal is a component library: reusable design ideas, tested and documented, ready to copy into other projects. The labs decide what goes into it.

## How an idea becomes a component

1. **Research:** collect sources and constraints, and write down the trade-offs.
2. **Build:** implement the alternatives as real pages, all with the same content.
3. **Review:** try each one by thumb, mouse and keyboard, and record the verdict next to the code.
4. **Extract:** turn the winner, or a combination of winners, into a component that works outside the lab.

## Component library (`/library/`)

Each component has documentation, code examples and a live example in English, Spanish and French.

- [Mobile-friendly menu with submenu](src/library/menu-with-submenu/docs.md), extracted from the menu lab.
- [Mobile-friendly simple menu](src/library/simple-menu/docs.md), the same menu without submenus.

## Labs

### Menus (`/menus/`)

How should a two-level site menu with 3–14 top-level items work, from a 320px phone to a 2560px monitor? There are eight alternatives, each viewable with 3, 5, 7, 10 and 14 items.

- **Status:** all eight alternatives reviewed.
- **Winner:** [Menu plus links](src/menus/menu-plus-links/review.md), which combines the bottom sheet on mobile with Priority+ on desktop. It follows [this brief](llm-briefs/UX-friendly-menu-implementation-brief.md), with submenus added, and is now in the component library.
- **Background:** [research notes and sources](src/pages/menus/research.md).

## Running it

Requires Node.js 22.23.4 or later.

```sh
npm install
npm start
```

| Command | What it does |
|---|---|
| `npm start` | Starts the dev server |
| `npm run build` | Type-checks, then builds to `dist/` |
| `npm run preview` | Serves the build locally |
| `npm run deploy` | Builds and deploys to Cloudflare |

## Where things are

| Path | Contents |
|---|---|
| `src/library/<component>/` | One library component and its `docs.md` |
| `src/library/site/` | Library pages' layout |
| `src/library/examples/` | Translated sample content for the live examples |
| `src/pages/[locale]/library/` | The live examples, one page per language |
| `src/i18n/` | Locales and translated interface text |
| `src/menus/<alternative>/` | One menu alternative: markup, styles and review |
| `src/menus/shared/` | Sample menu data and the list of alternatives |
| `src/menus/lab/` | Lab pages' layout and styles |
| `src/pages/menus/` | Lab routes and research notes |
| `src/styles/` | Fluid type and space tokens, base styles, layout primitives |
| `llm-briefs/` | Implementation briefs for coding agents, with reference HTML and CSS |

The home page (`/`) links to the component library and the UX lab.

## License

See [LICENSE](LICENSE).
