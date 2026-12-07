// Input: mouse and keyboard, translated from screen pixels into the game's
// own 1280×800 coordinates. Clicking a hotspot walks Mira there and then
// acts; clicking the inventory strip picks an item to use; Tab cycles the
// hotspots so the whole game is playable from the keyboard alone.
import { HOTSPOTS, VIEW } from './config.js';
import { clickAt, hotspotAt, keyAction } from './world.js';
import { unlockAudio } from './audio.js';

const STRIP_Y = VIEW.height - 44;
const STRIP_H = 34;
const SLOT_W = 150;
const STRIP_X0 = (VIEW.width - SLOT_W * 3) / 2;

// Which inventory slot, if any, sits under scene point (x, y)?
export function slotAt(x, y) {
  if (y < STRIP_Y || y > STRIP_Y + STRIP_H) return null;
  const i = Math.floor((x - STRIP_X0) / SLOT_W);
  if (i < 0 || i > 2) return null;
  return i;
}

function toScene(canvas, clientX, clientY) {
  const rect = canvas.getBoundingClientRect();
  return {
    x: ((clientX - rect.left) / rect.width) * VIEW.width,
    y: ((clientY - rect.top) / rect.height) * VIEW.height,
  };
}

// Wire a canvas and a world together; returns the live UI state the painter
// reads (what is hovered) and a detach function for tidy shutdowns.
export function bindInput(canvas, world, ui) {
  let tabIndex = -1;

  function onMove(event) {
    const p = toScene(canvas, event.clientX, event.clientY);
    ui.mouse = p;
    ui.hovered = hotspotAt(p.x, p.y);
    ui.hoveredSlot = slotAt(p.x, p.y);
    canvas.style.cursor = ui.hovered || ui.hoveredSlot !== null ? 'pointer' : 'default';
  }

  function onClick(event) {
    unlockAudio();
    const p = toScene(canvas, event.clientX, event.clientY);
    const slot = slotAt(p.x, p.y);
    if (slot !== null) {
      const id = world.inventory[slot];
      if (id) world.selected = world.selected === id ? null : id;
      return;
    }
    clickAt(world, p.x, p.y);
  }

  function onKey(event) {
    if (event.key === 'Tab') {
      event.preventDefault();
      tabIndex = (tabIndex + 1) % HOTSPOTS.length;
      const hot = HOTSPOTS[tabIndex];
      ui.hovered = hot;
      ui.mouse = { x: hot.x + hot.w / 2, y: hot.y + hot.h / 2 };
      return;
    }
    if (event.key === 'Enter' && ui.hovered) {
      unlockAudio();
      clickAt(world, ui.hovered.x + ui.hovered.w / 2, ui.hovered.y + ui.hovered.h / 2);
      return;
    }
    if (event.key === 'm' || event.key === 'M') {
      // Mute lives in audio.js; import it lazily to keep this module small.
      import('./audio.js').then((a) => a.toggleMute());
      return;
    }
    keyAction(world, event.key);
  }

  canvas.addEventListener('pointermove', onMove);
  canvas.addEventListener('click', onClick);
  window.addEventListener('keydown', onKey);
  return function detach() {
    canvas.removeEventListener('pointermove', onMove);
    canvas.removeEventListener('click', onClick);
    window.removeEventListener('keydown', onKey);
  };
}
