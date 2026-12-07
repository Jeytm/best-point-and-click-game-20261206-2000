# The Last Lantern of Emberwick

[![make.fun](https://make.fun/badge/best-point-and-click-game-20261206-2000.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![rank](https://make.fun/badge/best-point-and-click-game-20261206-2000/Jeytm/best-point-and-click-game-20261206-2000/rank.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)
[![reward](https://make.fun/badge/best-point-and-click-game-20261206-2000/Jeytm/best-point-and-click-game-20261206-2000/reward.svg)](https://make.fun/bounty/best-point-and-click-game-20261206-2000?utm_source=github&utm_medium=readme&utm_campaign=best-point-and-click-game-20261206-2000)

An original point-and-click adventure for the [make.fun bounty](https://make.fun/bounty/best-point-and-click-game-20261206-2000): **Make the best point and click game**.

## The game

Mira, the lantern-keeper of Emberwick, has one job before night falls: light the last lantern in the village square. The wick blew into the old well, the baker lost it, and only the sleepy cat knows where it fell.

- **A painted dusk square** — moon, hills, cobbles, warm bakery windows, all drawn on canvas.
- **Click to walk** — Mira walks where you click, then acts when she arrives.
- **Hotspots that answer back** — hover a glowing thing and the cursor tells you the verb: Look, Read, Light, Talk, Pet.
- **An NPC who remembers** — Bram the baker greets you differently after you meet him, find the jar, and recover the wick.
- **A real puzzle chain** — pet the cat → find the firefly jar → light the well → recover the wick → light the lantern.
- **Inventory strip** — brass key, firefly jar, lantern wick; click a slot, then click a hotspot to use it.
- **Keyboard play** — Tab cycles hotspots, Enter uses one, 1/2/3 pick an inventory slot, M mutes.
- **Synthesized sound** — WebAudio chimes, knocks and purrs; no audio files, no network.

## Play it

```sh
node serve.ts
# open http://localhost:8080
```

The game is plain static files under `game/` — no build step, no network request. Screenshots are real renders of the game's own code, staged with `?shot=start|play|talk|end` (see `shots.json`).

## Hand it in

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
# writes out/game/, out/screenshots/ and out/dossier.json
```

## Structure

- `game/index.html` — the page: one canvas, one module script.
- `game/src/main.js` — bootstrap and game loop (plus one-frame `?shot=` mode).
- `game/src/config.js` — constants, palette, hotspot geometry, dialogue lines.
- `game/src/world.js` — state, inventory, and the puzzle rules.
- `game/src/render.js` — the painter: sky, square, characters, dialogue, inventory.
- `game/src/input.js` — mouse, touch and keyboard input.
- `game/src/shots.js` — deterministic screenshot scenes.
- `game/src/rng.js` — the seeded random source behind the stars and cobbles.
- `game/src/audio.js` — synthesized WebAudio cues.
- `main.ts` — the entry program: copies `game/` + `screenshots/`, writes `dossier.json`.
- `vendor/makefun-game.ts` — the kit's dossier library, unchanged.
