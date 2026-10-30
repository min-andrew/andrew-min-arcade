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

In the repo on GitHub, open Settings, then Pages, and set the Source to
GitHub Actions. Every push to `main` then builds and deploys the site.

## Credits

- Font: Atkinson Hyperlegible, from Google Fonts
- Crossword: original puzzle
- Deploy workflow: from the SvelteKit adapter-static docs
