# PROJECT BREAK — Prototype 0.1

## Contents
- `index.html`: playable 2D combat feel prototype (CPU sparring)
- `server.js`: minimal WebSocket matchmaking/relay server scaffold
- `package.json`: server dependency and start command

## Play locally
Open `index.html` in a modern browser. For the best experience, use landscape orientation on phones.

### Controls
- A / D or ← / →: move
- W / ↑: jump
- J: light attack
- I: heavy attack
- K: guard
- L: dodge
- U: skill
- O: BREAK attack (when the gauge is full)

Touch controls are shown on mobile.

## GitHub Pages
Upload `index.html` to a GitHub repository and enable GitHub Pages in Settings → Pages.
The static client works without a build step.

## Online server scaffold
GitHub Pages cannot host a persistent WebSocket server. Deploy `server.js` to a Node.js hosting service:
1. Install Node.js.
2. Run `npm install`.
3. Run `npm start`.
4. Connect the game client to the deployed WebSocket URL when online mode is implemented.

**Important:** `server.js` is only a matchmaking/message relay scaffold. It does not yet implement authoritative combat, anti-cheat, rollback/prediction, ranked matchmaking, or reconnects. The current `index.html` is a CPU combat prototype, not yet internet PvP.
