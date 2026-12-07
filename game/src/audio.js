// All sound is synthesized with WebAudio — no audio files, no network.
// The game stays silent until the first click or keypress, as browsers
// require, and every cue is a short, quiet phrase so it never grates.
let ctx = null;
let muted = false;

function ensure() {
  if (ctx) return ctx;
  try {
    const AC = window.AudioContext || window.webkitAudioContext;
    if (!AC) return null;
    ctx = new AC();
  } catch {
    return null;
  }
  return ctx;
}

// Unlock the audio context on the first gesture the browser allows.
export function unlockAudio() {
  const c = ensure();
  if (c && c.state === 'suspended') c.resume().catch(() => {});
}

export function toggleMute() {
  muted = !muted;
  return muted;
}

// One soft note: a sine with a quick fade so clicks never stack harshly.
function note(freq, when, dur, gain) {
  const c = ensure();
  if (!c || muted) return;
  const osc = c.createOscillator();
  const amp = c.createGain();
  osc.type = 'sine';
  osc.frequency.value = freq;
  amp.gain.setValueAtTime(0.0001, c.currentTime + when);
  amp.gain.exponentialRampToValueAtTime(gain, c.currentTime + when + 0.02);
  amp.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + when + dur);
  osc.connect(amp).connect(c.destination);
  osc.start(c.currentTime + when);
  osc.stop(c.currentTime + when + dur + 0.05);
}

// A soft step tick while Mira walks — low, short, easy to ignore.
export function playStep() {
  note(180 + Math.random() * 40, 0, 0.07, 0.03);
}

// A bright two-note chime when something is picked up.
export function playPickup() {
  note(660, 0, 0.25, 0.08);
  note(990, 0.09, 0.35, 0.08);
}

// A warm rising arpeggio when the lantern catches.
export function playLantern() {
  const scale = [523, 659, 784, 1047];
  scale.forEach((f, i) => note(f, i * 0.12, 0.5, 0.07));
}

// A low wooden knock for the bakery door and the well bucket.
export function playKnock() {
  note(140, 0, 0.12, 0.1);
  note(110, 0.08, 0.14, 0.08);
}

// A gentle purr: three quick low pulses.
export function playPurr() {
  note(90, 0, 0.18, 0.07);
  note(95, 0.2, 0.18, 0.06);
  note(88, 0.4, 0.2, 0.06);
}
