# Andrew's Arcade

A SvelteKit app holding my browser games, starting with a mini crossword.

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
| `/about` | Experience and education |
| `/contact` | Contact links |

## Where things live

- `src/app.css`: design tokens (colors, type scale, spacing) and base styles
- `src/lib/components/`: site header, footer, game card, contact link
- `src/lib/crossword/`: puzzle data and the board, cell, and clue components
- `.github/workflows/deploy.yml`: builds and deploys to GitHub Pages on every push to `main`

## Deploy

In the repo on GitHub, open Settings, then Pages, and set the Source to
GitHub Actions. Every push to `main` then builds and deploys the site.

## Credits

- Font: Atkinson Hyperlegible, from Google Fonts
- Crossword: original puzzle
- Deploy workflow: from the SvelteKit adapter-static docs
