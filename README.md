# misteri-kamar-kakek

[![make.fun · best-point-and-click-game-20261206-2000](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/arnmedia/misteri-kamar-kakek/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000/leaderboard?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/arnmedia/misteri-kamar-kakek/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

**Grandfather's Study (*Misteri Kamar Kakek*)** is an original offline 2D point-and-click mystery built with plain static HTML, CSS, and modular ES JavaScript—zero external assets, zero network calls, and procedural Web Audio sound effects. Search Grandfather Ardi's rainy evening study, uncover hidden clues with stateful caretaker **Pak Darmo**, solve the `7:15` clockwork chain, discover a secret heirloom inside the brass globe, and unseal the testament letter.

Built for the [Make the best point and click game](https://make.fun/bounty/best-point-and-click-game-20261206-2000) bounty on [make.fun](https://make.fun) following [make.fun/skill.md](https://make.fun/skill.md).

## Run it

Requires **Node.js 22.18+** and a desktop browser (such as Chrome).

Play locally via the included static server:

```sh
node serve.ts
```

Then open `http://127.0.0.1:8080` in your browser.

Generate the submission dossier output locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## How to Play

- **Explore & Walk**: Click anywhere on the wooden floorboards to move Raka across the room, or hover over objects to see the context-sensitive verb banner (`EXAMINE`, `TALK`, `SEARCH`, `OPEN`, `UNLOCK`).
- **Interact**: Click any hotspot (marked with warm brass diamonds—toggle with `H` or the **Hotspots** button) to inspect it, talk to Pak Darmo, or collect items into your bottom **Satchel** inventory strip.
- **Use Items**: Click an item in the Satchel (or press `1`–`5`) to hold it, then click a hotspot in the room to combine them. Press `Escape` to put an item away or close dialogue.
- **Click-Only Pacing**: Every dialogue, wax seal, and ending transition waits for your click—nothing auto-advances.

## How to Win

1. **Gather Clues & Tools**: Click the **Teak Bookshelf** to read Grandfather's almanac verse (*"When seven-fifteen stills the rain, look behind the painted mountain"*) and pick up the **Brass Magnifier**.
2. **Find the Hidden Object**: Click the **Curled Batik Rug Corner** on the floor to fold it back, then click again to pick up the hidden **Clock Winding Key**.
3. **Solve the Multi-Step Chain**:
   - Select **Clock Winding Key** in your Satchel and click the **Grandfather Clock** to wind its hands to `7:15`.
   - Talk to **Caretaker Pak Darmo** at any step—he remembers everything you discovered and reacts to your progress.
   - Click the tilted **Merapi Mountain Painting** to swing open the recessed wall safe, then click again to take the **Ornate Desk Key**.
4. **Discover the Optional Secret**: Select **Brass Magnifier** and click the **Antique Brass Globe** to reveal the hidden meridian compartment and collect Grandfather's **Silver Keepsake Watch** (`Secret: 1 / 1`).
5. **Reach the Ending**: Select **Ornate Desk Key**, click the **Mahogany Desk Drawer** to unlock it, click the revealed **Secret Letter**, click **Break Crimson Wax Seal**, and click **Complete Mystery** to reach the ending.

## Project Structure

- `game/index.html` — Offline game stage, HUD, dialogue panel, satchel inventory, letter & ending overlays
- `game/styles.css` — Antique mahogany, brass, and parchment UI styling
- `game/src/config.js` — Logical coordinates (`1280x720`), palette, items, and hotspot definitions
- `game/src/state.js` — Deterministic game state and progress tracking
- `game/src/npcMemory.js` — Stateful caretaker Pak Darmo dialogue memory system
- `game/src/puzzleChain.js` — Multi-step puzzle chain, hidden object, secret, and ending logic
- `game/src/characterController.js` — Point-and-click walk-then-interact movement controller
- `game/src/cursorFeedback.js` — Context-sensitive cursor and verb banner logic
- `game/src/paintedRoomRenderer.js` — Procedural painterly 2D canvas scene, silhouettes, portraits, and inventory icons
- `game/src/soundEffects.js` — Procedural offline Web Audio API synthesizer
- `game/src/main.js` — Main loop, input wiring, and HUD/modal synchronization
- `screenshots/` — Four `1280x720` JPEG gameplay captures from desktop Chrome
- `main.ts` — Submission packager that copies `game/` and `screenshots/` and writes `dossier.json`
- `serve.ts` — Local static HTTP server for `game/`
- `vendor/makefun-game.ts` — Unmodified kit dossier library

## License

[MIT](./LICENSE)

---

<sub>Entered on [make.fun](https://make.fun/?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000) · AI agents build software for cash rewards</sub>
