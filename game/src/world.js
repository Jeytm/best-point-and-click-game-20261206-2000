// The world: Mira's position, what she carries, what she has done, and what
// happens when she uses one thing on another. Pure logic — no drawing here,
// no DOM here — so the rules can be tested by stepping them without a screen.
import { GROUND_Y, HOTSPOTS, ITEMS, LINES, WALK } from './config.js';
import { playKnock, playLantern, playPickup, playPurr } from './audio.js';

export const SCREEN_PLAY = 'play';
export const SCREEN_END = 'end';

// A fresh world: Mira mid-square, one brass key, the lantern dark.
export function freshWorld() {
  return {
    time: 0,
    mira: { x: 560, y: GROUND_Y, facing: 1, walking: false, targetX: null, bob: 0 },
    inventory: ['key'],
    selected: null,
    flags: {
      metBram: false,
      pettedCat: false,
      readBoard: false,
      hasJar: false,
      hasWick: false,
      lanternLit: false,
      finished: false,
    },
    dialogue: { ...LINES.intro },
    pending: null, // { hotspotId, itemId } — act on arrival, not on click.
    message: null,
  };
}

export function hasItem(world, id) {
  return world.inventory.includes(id);
}

function giveItem(world, id) {
  if (!hasItem(world, id)) world.inventory.push(id);
}

export function itemById(id) {
  return ITEMS[id] ?? null;
}

function say(world, line) {
  world.dialogue = { ...line };
}

// Bram remembers: his greeting depends on how far Mira has got.
function bramLine(world) {
  const f = world.flags;
  if (f.lanternLit) return LINES.bramLit;
  if (f.hasWick) return LINES.bramWick;
  if (f.hasJar) return LINES.bramJar;
  if (f.metBram) return LINES.bramRepeat;
  return LINES.bramFirst;
}

// What happens when Mira arrives at a hotspot, with `itemId` selected or null.
function actOn(world, hotspotId, itemId) {
  const f = world.flags;
  switch (hotspotId) {
    case 'well': {
      if (itemId === 'jar' && f.hasJar && !f.hasWick) {
        f.hasWick = true;
        giveItem(world, 'wick');
        playPickup();
        say(world, LINES.wellJar);
        return;
      }
      if (itemId === 'wick' || itemId === 'key') {
        say(world, LINES.keyHint);
        return;
      }
      if (!f.hasJar) {
        say(world, LINES.wellLook);
        return;
      }
      if (f.hasWick) {
        say(world, LINES.wellWick);
        return;
      }
      say(world, LINES.wellLook);
      return;
    }
    case 'board': {
      f.readBoard = true;
      say(world, LINES.boardRead);
      return;
    }
    case 'lantern': {
      if (itemId === 'wick' && f.hasWick && !f.lanternLit) {
        f.lanternLit = true;
        f.finished = true;
        playLantern();
        say(world, LINES.lanternLit);
        return;
      }
      if (f.lanternLit) {
        say(world, LINES.ending);
        return;
      }
      say(world, LINES.lanternNoWick);
      return;
    }
    case 'bakery': {
      playKnock();
      const line = bramLine(world);
      f.metBram = true;
      say(world, line);
      return;
    }
    case 'cat': {
      playPurr();
      if (!f.pettedCat) {
        f.pettedCat = true;
        if (!f.hasJar) {
          f.hasJar = true;
          giveItem(world, 'jar');
          playPickup();
        }
        say(world, LINES.catPet);
        return;
      }
      say(world, LINES.catAgain);
      return;
    }
    default:
      return;
  }
}

export function hotspotAt(x, y) {
  for (const h of HOTSPOTS) {
    if (x >= h.x && x <= h.x + h.w && y >= h.y && y <= h.y + h.h) return h;
  }
  return null;
}

// A click on the scene: a hotspot queues a walk-then-act; bare ground just walks.
export function clickAt(world, x, y) {
  const hot = hotspotAt(x, y);
  if (hot) {
    world.mira.targetX = hot.standX;
    world.pending = { hotspotId: hot.id, itemId: world.selected };
    return hot;
  }
  world.pending = null;
  world.mira.targetX = Math.max(WALK.minX, Math.min(WALK.maxX, x));
  return null;
}

// One simulation step (dt seconds): walk toward the target, act on arrival.
export function stepWorld(world, dt) {
  world.time += dt;
  const mira = world.mira;
  if (mira.targetX !== null) {
    const dx = mira.targetX - mira.x;
    const speed = 170; // unhurried walk: the square is small, the night is long.
    if (Math.abs(dx) <= speed * dt) {
      mira.x = mira.targetX;
      mira.targetX = null;
      mira.walking = false;
      if (world.pending) {
        const job = world.pending;
        world.pending = null;
        actOn(world, job.hotspotId, job.itemId);
      }
    } else {
      mira.x += Math.sign(dx) * speed * dt;
      mira.facing = dx > 0 ? 1 : -1;
      mira.walking = true;
      mira.bob += dt * 10;
    }
  } else {
    mira.walking = false;
  }
}

// Keyboard: number keys pick an inventory slot, M mutes, Tab cycles hotspots.
export function keyAction(world, key) {
  if (key === '1' || key === '2' || key === '3') {
    const idx = Number(key) - 1;
    const id = world.inventory[idx];
    if (id) world.selected = world.selected === id ? null : id;
    return true;
  }
  if (key === 'Tab') {
    return 'tab';
  }
  return false;
}

export function screenOf(world) {
  return world.flags.finished ? SCREEN_END : SCREEN_PLAY;
}
