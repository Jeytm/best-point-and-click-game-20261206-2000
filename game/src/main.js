// Bootstrap and the game loop. In normal play this runs requestAnimationFrame,
// steps the world and repaints. With ?shot=<name> it instead stages that
// scene, paints exactly one frame and stops — that is how the screenshots
// are taken: the same code, the same world, frozen at a chosen moment.
import { VIEW } from './config.js';
import { freshWorld, stepWorld } from './world.js';
import { drawFrame } from './render.js';
import { bindInput } from './input.js';
import { stageShot } from './shots.js';

const canvas = document.getElementById('game');
const ctx = canvas.getContext('2d');
const status = document.getElementById('status');

function fitCanvas() {
  // The scene is always 1280×800; the canvas scales to the window.
  const scale = Math.min(window.innerWidth / VIEW.width, window.innerHeight / VIEW.height);
  canvas.width = VIEW.width;
  canvas.height = VIEW.height;
  canvas.style.width = `${Math.floor(VIEW.width * scale)}px`;
  canvas.style.height = `${Math.floor(VIEW.height * scale)}px`;
}

const params = new URLSearchParams(window.location.search);
const shot = params.get('shot');
const world = freshWorld();
const ui = { hovered: null, hoveredSlot: null, mouse: { x: 0, y: 0 } };

fitCanvas();
window.addEventListener('resize', fitCanvas);

if (shot) {
  // Screenshot mode: stage, paint once, stop. The clock is parked by
  // stageShot, so the frame is identical on every load.
  const shotUi = stageShot(shot, world);
  Object.assign(ui, shotUi);
  drawFrame(ctx, world, ui);
  document.title = `The Last Lantern of Emberwick — shot ${shot}`;
} else {
  bindInput(canvas, world, ui);
  let last = performance.now();
  let announced = '';
  function frame(now) {
    const dt = Math.min(0.05, (now - last) / 1000);
    last = now;
    stepWorld(world, dt);
    drawFrame(ctx, world, ui);
    // Screen-reader status line: announce the dialogue when it changes.
    const line = world.dialogue ? `${world.dialogue.who}: ${world.dialogue.text}` : '';
    if (line && line !== announced) {
      announced = line;
      if (status) status.textContent = line;
    }
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}
