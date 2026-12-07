// The Last Lantern of Emberwick — shared constants: canvas size, palette,
// hotspot geometry and the dialogue lines. One job: the numbers every other
// module reads, so tuning the scene never means hunting through logic.
export const VIEW = { width: 1280, height: 800 };

// The ground line the character walks on, and the band of sky above it.
export const GROUND_Y = 560;
export const SKY_TOP = 0;

// Dusk palette: indigo sky melting into amber at the horizon, warm lamplight.
export const PALETTE = {
  skyTop: '#1b2340',
  skyMid: '#3b3a63',
  skyLow: '#c96f3f',
  horizon: '#e8a35c',
  moon: '#f4e8c8',
  hillFar: '#2c3352',
  hillNear: '#232a45',
  ground: '#4a3b33',
  groundDark: '#3a2e28',
  cobble: '#5d4c42',
  cobbleDark: '#4a3b34',
  wood: '#6b4a2f',
  woodDark: '#4e3420',
  plaster: '#d8c49a',
  roof: '#7a3b2e',
  roofDark: '#5e2c22',
  windowWarm: '#ffca6a',
  windowGlow: 'rgba(255, 190, 90, 0.35)',
  lanternGlow: 'rgba(255, 200, 100, 0.5)',
  stone: '#8a8378',
  stoneDark: '#6d675e',
  cloak: '#7d4a8a',
  cloakDark: '#5e3570',
  skin: '#f0c8a0',
  hair: '#3a2a1e',
  dialogueBg: 'rgba(16, 14, 28, 0.92)',
  dialogueBorder: '#c9a86a',
  text: '#f2ead8',
  textDim: '#cbbd9d',
  accent: '#ffca6a',
};

// Where the character may walk: the square, between the well and the bakery.
export const WALK = { minX: 90, maxX: 1190 };

// Hotspot stand points: where Mira stops before acting on each spot.
export const HOTSPOTS = [
  {
    id: 'well',
    label: 'Old Well',
    verb: 'Look',
    x: 150, y: 430, w: 150, h: 170,
    standX: 335, standY: 600,
    hint: 'The old well. Something glints far below the rim.',
  },
  {
    id: 'board',
    label: 'Notice Board',
    verb: 'Read',
    x: 400, y: 400, w: 120, h: 200,
    standX: 470, standY: 600,
    hint: 'A notice, pinned crooked: LOST — one lantern wick.',
  },
  {
    id: 'lantern',
    label: 'Lantern Post',
    verb: 'Light',
    x: 640, y: 300, w: 90, h: 300,
    standX: 700, standY: 600,
    hint: 'The last lantern in Emberwick. Its wick is gone.',
  },
  {
    id: 'bakery',
    label: 'Bakery Door',
    verb: 'Talk',
    x: 900, y: 330, w: 200, h: 270,
    standX: 880, standY: 600,
    hint: 'Warm light spills from the bakery. Bram is inside.',
  },
  {
    id: 'cat',
    label: 'Sleepy Cat',
    verb: 'Pet',
    x: 1120, y: 520, w: 90, h: 80,
    standX: 1080, standY: 620,
    hint: 'A tabby cat, asleep on a barrel. It knows things.',
  },
];

// Inventory items, in the order they join the strip.
export const ITEMS = {
  key: { id: 'key', name: 'Brass Key', color: '#d8a94e', blurb: 'The key to the lantern cabinet.' },
  jar: { id: 'jar', name: 'Firefly Jar', color: '#a8d86a', blurb: 'A jar of sleepy fireflies.' },
  wick: { id: 'wick', name: 'Lantern Wick', color: '#e8dcc0', blurb: 'A fresh wick, smelling of beeswax.' },
};

// The story, line by line. Bram remembers what Mira has done: his later
// lines only appear once the matching flag is set (see world.js).
export const LINES = {
  intro: { who: 'Mira', text: 'The last lantern in Emberwick has gone dark — and night is coming. I have to light it before the square goes cold.' },
  wellLook: { who: 'Mira', text: 'So deep. Something glints down there, but my arms are too short and the dark is too thick.' },
  wellJar: { who: 'Mira', text: 'Fireflies! Their light shows it — the lost lantern wick, caught on a stone ledge!' },
  wellWick: { who: 'Mira', text: 'Got it! A fresh wick, smelling of beeswax. Now the lantern post.' },
  boardRead: { who: 'Notice', text: '“LOST — one lantern wick, last seen near the old well. Reward: a warm loaf. — Bram, baker.”' },
  lanternNoWick: { who: 'Mira', text: 'The lantern is cold. Without a wick, no flame will catch — not even mine.' },
  lanternLit: { who: 'Mira', text: 'It catches! Warm light spills over the square… Emberwick is awake again.' },
  catPet: { who: 'Mira', text: 'The cat purrs like a small oven. It nudges my hand toward the well, twice.' },
  catAgain: { who: 'Cat', text: 'Mrrp. (The cat has said all it intends to say.)' },
  bramFirst: { who: 'Bram', text: 'Mira! You came. My wick blew into the well this morning — and the cat saw where it fell. Ask the cat. Cats always know.' },
  bramJar: { who: 'Bram', text: 'A firefly jar! Clever girl. Hold it over the well and the dark will give your wick back.' },
  bramWick: { who: 'Bram', text: 'You found it! Light the lantern, Mira — and mind you, the square remembers who lit it.' },
  bramLit: { who: 'Bram', text: 'Look at that glow. The whole square is warm again. The warm loaf is yours, lantern-keeper.' },
  bramRepeat: { who: 'Bram', text: 'The lantern burns, the bread rises, and Emberwick is safe. You did that, Mira.' },
  ending: { who: 'Mira', text: 'One lantern, one square, one night saved. Tomorrow, I will light it again — that is the whole job, and it is enough.' },
  keyHint: { who: 'Mira', text: 'The brass key opens the lantern cabinet, but the cabinet is not the problem. The wick is.' },
};
