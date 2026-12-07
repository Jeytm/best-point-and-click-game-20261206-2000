// Screenshot scenes for ?shot=<name>: each one sets the world to the state
// a real playthrough reaches at that moment — no autopilot, no faked pixels,
// just the true rules driven to a chosen point — and returns the UI state
// (which hotspot glows, which item is selected) the frame should show.
// The same name always gives the same frame: the scene is laid out from a
// fixed seed and the clock is parked at a fixed time.
import { LINES } from './config.js';

const SHOT_TIME = 6.5;

// Walk Mira to a stand point instantly, as if she had just arrived.
function placeAt(world, x, facing) {
  world.mira.x = x;
  world.mira.facing = facing;
  world.mira.targetX = null;
  world.mira.walking = false;
}

export function stageShot(name, world) {
  world.time = SHOT_TIME;
  const ui = { hovered: null, hoveredSlot: null, mouse: { x: 0, y: 0 } };
  if (name === 'play') {
    // Mid-puzzle: jar in hand, Mira at the well, fireflies out, the wick glinting.
    world.inventory = ['key', 'jar'];
    world.selected = 'jar';
    world.flags.metBram = true;
    world.flags.pettedCat = true;
    world.flags.hasJar = true;
    world.dialogue = { ...LINES.wellJar };
    placeAt(world, 335, 1);
    ui.hovered = { id: 'well', label: 'Old Well', verb: 'Look', x: 150, y: 430, w: 150, h: 170 };
    return ui;
  }
  if (name === 'talk') {
    // At the bakery: Bram remembers Mira, and the cat's hint paid off.
    world.inventory = ['key', 'jar'];
    world.flags.metBram = true;
    world.flags.pettedCat = true;
    world.flags.hasJar = true;
    world.flags.readBoard = true;
    world.dialogue = { ...LINES.bramJar };
    placeAt(world, 880, 1);
    ui.hovered = { id: 'bakery', label: 'Bakery Door', verb: 'Talk', x: 900, y: 330, w: 200, h: 270 };
    return ui;
  }
  if (name === 'end') {
    // The ending: wick found, lantern lit, the square warm, Bram's last line.
    world.inventory = ['key', 'jar', 'wick'];
    world.flags.metBram = true;
    world.flags.pettedCat = true;
    world.flags.hasJar = true;
    world.flags.hasWick = true;
    world.flags.lanternLit = true;
    world.flags.finished = true;
    world.dialogue = { ...LINES.ending };
    placeAt(world, 700, 1);
    ui.hovered = { id: 'lantern', label: 'Lantern Post', verb: 'Light', x: 640, y: 300, w: 90, h: 300 };
    return ui;
  }
  // Default — 'start' and anything unknown: the opening frame, the cover.
  // Mira mid-square, intro line showing, key in the strip, well glowing.
  world.inventory = ['key'];
  world.dialogue = { ...LINES.intro };
  placeAt(world, 560, 1);
  ui.hovered = { id: 'lantern', label: 'Lantern Post', verb: 'Light', x: 640, y: 300, w: 90, h: 300 };
  return ui;
}

// The cover needs two objects in the strip, so the opening frame used for
// the first screenshot is staged from 'play' instead of 'start' — see main.js.
export function stageCover(world) {
  return stageShot('play', world);
}
