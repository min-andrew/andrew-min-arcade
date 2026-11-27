# Andrew's Arcade

A SvelteKit app holding my browser games: a mini crossword, 2048, and
Battleship. The 2048 and Battleship rules live in a separate package,
[@min-andrew/arcade-core](https://www.npmjs.com/package/@min-andrew/arcade-core).
Accounts and Battleship games are stored by the
[arcade API](https://github.com/min-andrew/andrew-min-arcade-api), which only
this app's server talks to.

## Run it

```sh
npm install
npm run dev
```

Battleship and accounts need the API running too, at `http://localhost:3000`
by default.

## Routes

| Route | Page |
| --- | --- |
| `/` | Landing page |
| `/game` | Mini crossword |
| `/2048` | 2048 |
| `/games/battleship` | Battleship: your games and open games |
| `/games/battleship/[id]` | One Battleship game |
| `/login` | Log in |
| `/register` | Create an account |
| `/about` | Experience and education |
| `/contact` | Contact links |

## Where things live

- `src/app.css`: design tokens (colors, type scale, spacing, tile colors) and base styles
- `src/lib/components/`: site header, footer, game card, contact link, login and register form
- `src/lib/crossword/`: puzzle data and the board, cell, and clue components
- `src/lib/game2048/`: `game.svelte.js` (shared game state) and the board, tile, score, and arrow-pad components
- `src/lib/battleship/`: the board, cell icons, and game list
- `src/lib/server/api.js`: calls the API from the server
- `src/hooks.server.js`: sends the session cookie to the API and loads the logged-in user

## Deploy

The app runs on Render as a Node web service (needs Node 22.17+):

- Build command: `npm install && npm run build`
- Start command: `node build`
- Environment: `API_URL` (the API's address), `ORIGIN` (this site's own
  address), and `NODE_VERSION=24`

Every push to `main` redeploys it.

## Credits

- Font: Atkinson Hyperlegible, from Google Fonts
- Crossword: original puzzle
