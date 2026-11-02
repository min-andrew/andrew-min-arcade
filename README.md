# Andrew's Arcade

A SvelteKit app holding my browser games: a mini crossword and 2048.
The 2048 rules live in a separate package,
[@min-andrew/arcade-core](https://www.npmjs.com/package/@min-andrew/arcade-core).

## Run it

```sh
npm install
npm run dev
```

## Routes

| Route | Page |
| --- | --- |
| `/` | Landing page |
| `/game` | Mini crossword |
| `/2048` | 2048 |
| `/about` | Experience and education |
| `/contact` | Contact links |

## Where things live

- `src/app.css`: design tokens (colors, type scale, spacing, tile colors) and base styles
- `src/lib/components/`: site header, footer, game card, contact link
- `src/lib/crossword/`: puzzle data and the board, cell, and clue components
- `src/lib/game2048/`: `game.svelte.js` (shared game state) and the board, tile, score, and arrow-pad components
- `.github/workflows/deploy.yml`: builds and deploys to GitHub Pages on every push to `main`

## Deploy

GitHub Actions is disabled on this repo, so the site is built locally and
pushed to the `gh-pages` branch (needs Node 20.19+, 22.12+ or 24+):

```sh
npm run deploy
```

In the repo on GitHub, Settings > Pages > Source is set to deploy from the
`gh-pages` branch, root folder.

If Actions is enabled later, set the Source to GitHub Actions instead and
`.github/workflows/deploy.yml` builds and deploys on every push to `main`.

## Credits

- Font: Atkinson Hyperlegible, from Google Fonts
- Crossword: original puzzle
- Deploy workflow: from the SvelteKit adapter-static docs
