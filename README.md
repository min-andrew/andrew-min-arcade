# Andrew's Arcade

A SvelteKit app holding my browser games: a mini crossword, 2048,
Battleship, and Liar's Dice. It's written in strict TypeScript. The rules for
the last three, and the types shared with the API, live in a separate package,
[@min-andrew/arcade-core](https://www.npmjs.com/package/@min-andrew/arcade-core).
Accounts and multiplayer games are handled by the
[arcade API](https://github.com/min-andrew/andrew-min-arcade-api). Only this
app's server calls it, except for the Liar's Dice socket, which the browser
opens directly.

## Run it

```sh
npm install
npm run dev
npm run typecheck
```

Battleship, Liar's Dice, and accounts need the API running too, at `http://localhost:3000`
by default.

## Routes

| Route | Page |
| --- | --- |
| `/` | Landing page |
| `/game` | Mini crossword |
| `/2048` | 2048 |
| `/games/battleship` | Battleship: your games and open games |
| `/games/battleship/[id]` | One Battleship game |
| `/games/liars-dice` | Liar's Dice: your rooms and open rooms |
| `/games/liars-dice/[id]` | One Liar's Dice room |
| `/login` | Log in |
| `/register` | Create an account |
| `/about` | Experience and education |
| `/contact` | Contact links |

## How Liar's Dice connects

1. The browser opens a websocket to the API, then asks this app for a ticket.
   The app gets one from the API using the player's session cookie.
2. The browser sends the ticket as its first message on the socket. A ticket
   works once and expires after 30 seconds.
3. The API sends each player the room as they're allowed to see it, so other
   players' dice never reach the browser before a reveal.

If the connection drops, the page keeps retrying with a new ticket each time.
A player who isn't back within 30 seconds is out of the game.

## Where things live

- `src/app.css`: design tokens (colors, type scale, spacing, tile colors) and base styles
- `src/lib/components/`: site header, footer, game card, contact link, login and register form
- `src/lib/crossword/`: puzzle data and the board, cell, and clue components
- `src/lib/game2048/`: `game.svelte.ts` (shared game state) and the board, tile, score, and arrow-pad components
- `src/lib/battleship/`: the board, cell icons, and game list
- `src/lib/liars/`: `connection.svelte.ts` (the websocket and reconnecting) and the room, player list, bid form, dice, and reveal components
- `src/lib/server/api.ts`: calls the API from the server
- `src/hooks.server.ts`: sends the session cookie to the API, loads the logged-in user, and wakes the API for logged-out visitors

## Deploy

The app runs on Render as a Node web service (needs Node 22.17+):

- Build command: `npm install && npm run build`
- Start command: `node build`
- Environment: `API_URL` (the API's public address, also used for the websocket), `ORIGIN` (this site's own
  address), and `NODE_VERSION=24`

Every push to `main` redeploys it.

## Credits

- Font: Atkinson Hyperlegible, from Google Fonts
- Crossword: original puzzle
