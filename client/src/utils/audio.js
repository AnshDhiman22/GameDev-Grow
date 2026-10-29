// High-Performance Tactical Assault Rifle Sound FX Engine
// Uses Web Audio API with zero-latency synchronous synthesis.
// No async buffer delays, no playback lag, and zero garbage collection overhead.

let audioCtx = null;
let isMuted = false;
let sharedNoiseBuffer = null;

/**
 * Get or initialize the AudioContext singleton
 */
export function getAudioContext() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (AudioContextClass) {
      audioCtx = new AudioContextClass();
    }
  }
  // If suspended, always attempt to resume
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

/**
 * Reusable pre-generated noise buffer for zero-delay muzzle blast synthesis
 */
function getNoiseBuffer(ctx) {
  if (!sharedNoiseBuffer || sharedNoiseBuffer.sampleRate !== ctx.sampleRate) {
    const bufferSize = Math.floor(ctx.sampleRate * 0.4); // 400ms buffer
    sharedNoiseBuffer = ctx.createBuffer(1, bufferSize, ctx.sampleRate);
    const data = sharedNoiseBuffer.getChannelData(0);
    for (let i = 0; i < bufferSize; i++) {
      data[i] = Math.random() * 2 - 1;
    }
  }
  return sharedNoiseBuffer;
}

/**
 * Actively resume AudioContext on load or user gesture
 */
export async function unlockAudio() {
  const ctx = getAudioContext();
  if (!ctx) return false;
  if (ctx.state === 'suspended') {
    try {
      await ctx.resume();
    } catch {
      // Browser autoplay restriction
    }
  }
  return ctx.state === 'running';
}

export function setSoundMuted(muted) {
  isMuted = muted;
}

export function isSoundMuted() {
  return isMuted;
}

export function toggleSoundMuted() {
  isMuted = !isMuted;
  if (!isMuted) {
    unlockAudio();
  }
  return isMuted;
}

/**
 * Play authentic tactical assault rifle round immediately
 * Synchronous execution: plays on frame 0 without waiting for promises
 */
export function playRifleShot() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  // If suspended, try waking it up and return (avoids queuing at timestamp 0)
  if (ctx.state === 'suspended') {
    ctx.resume().catch(() => {});
    return;
  }

  if (ctx.state !== 'running') return;

  try {
    const now = ctx.currentTime;

    // 1. Supersonic Muzzle Blast & Powder Crack
    const noise = ctx.createBufferSource();
    noise.buffer = getNoiseBuffer(ctx);
    const offset = Math.random() * 0.25;

    const filter = ctx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(1750 + (Math.random() - 0.5) * 280, now);
    filter.Q.setValueAtTime(2.2, now);

    const noiseGain = ctx.createGain();
    const noiseDuration = 0.065;
    noiseGain.gain.setValueAtTime(0.85 + Math.random() * 0.15, now);
    noiseGain.gain.exponentialRampToValueAtTime(0.001, now + noiseDuration);

    noise.connect(filter);
    filter.connect(noiseGain);

    // 2. Heavy Sub-Bass Chamber Thump (Pitch sweep: ~250Hz -> ~42Hz)
    const osc = ctx.createOscillator();
    osc.type = 'triangle';
    osc.frequency.setValueAtTime(250 + (Math.random() - 0.5) * 30, now);
    osc.frequency.exponentialRampToValueAtTime(42, now + 0.065);

    const oscGain = ctx.createGain();
    oscGain.gain.setValueAtTime(0.95, now);
    oscGain.gain.exponentialRampToValueAtTime(0.001, now + 0.075);

    osc.connect(oscGain);

    // 3. Steel Receiver Resonance
    const bodyOsc = ctx.createOscillator();
    bodyOsc.type = 'sine';
    bodyOsc.frequency.setValueAtTime(460 + (Math.random() - 0.5) * 30, now);
    bodyOsc.frequency.exponentialRampToValueAtTime(110, now + 0.055);

    const bodyGain = ctx.createGain();
    bodyGain.gain.setValueAtTime(0.4, now);
    bodyGain.gain.exponentialRampToValueAtTime(0.001, now + 0.06);

    bodyOsc.connect(bodyGain);

    // 4. Bolt Carrier Slam (~18ms after trigger)
    const boltOsc = ctx.createOscillator();
    boltOsc.type = 'sawtooth';
    boltOsc.frequency.setValueAtTime(1700, now + 0.018);
    boltOsc.frequency.exponentialRampToValueAtTime(650, now + 0.042);

    const boltGain = ctx.createGain();
    boltGain.gain.setValueAtTime(0.001, now);
    boltGain.gain.setValueAtTime(0.32, now + 0.018);
    boltGain.gain.exponentialRampToValueAtTime(0.001, now + 0.048);

    boltOsc.connect(boltGain);

    // 5. Master Mixer with Stereo Panning (Muzzle brake is center-left)
    const masterGain = ctx.createGain();
    masterGain.gain.setValueAtTime(0.9, now);

    noiseGain.connect(masterGain);
    oscGain.connect(masterGain);
    bodyGain.connect(masterGain);
    boltGain.connect(masterGain);

    if (ctx.createStereoPanner) {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(-0.12, now);
      masterGain.connect(panner);
      panner.connect(ctx.destination);
    } else {
      masterGain.connect(ctx.destination);
    }

    noise.start(now, offset, noiseDuration);
    osc.start(now);
    osc.stop(now + 0.08);
    bodyOsc.start(now);
    bodyOsc.stop(now + 0.065);
    boltOsc.start(now + 0.018);
    boltOsc.stop(now + 0.05);
  } catch {
    // Fail gracefully
  }
}

/**
 * Bullet Impact on Steel Target / Spark Ricochet Sound
 */
export function playTargetImpact() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== 'running') return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(3200 + Math.random() * 800, now);
    osc.frequency.exponentialRampToValueAtTime(800, now + 0.04);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.25, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.045);

    if (ctx.createStereoPanner) {
      const panner = ctx.createStereoPanner();
      panner.pan.setValueAtTime(0.35, now);
      osc.connect(gain);
      gain.connect(panner);
      panner.connect(ctx.destination);
    } else {
      osc.connect(gain);
      gain.connect(ctx.destination);
    }

    osc.start(now);
    osc.stop(now + 0.05);
  } catch {
    // Fail gracefully
  }
}

/**
 * Metallic brass casing eject / floor ping sound
 */
export function playCasingPing() {
  if (isMuted) return;
  const ctx = getAudioContext();
  if (!ctx || ctx.state !== 'running') return;

  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(4100 + Math.random() * 500, now);

    const gain = ctx.createGain();
    gain.gain.setValueAtTime(0.08, now);
    gain.gain.exponentialRampToValueAtTime(0.001, now + 0.05);

    osc.connect(gain);
    gain.connect(ctx.destination);

    osc.start(now);
    osc.stop(now + 0.055);
  } catch {
    // Fail gracefully
  }
}
