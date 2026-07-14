// Web Audio API Synthesizer for Kids Math Club encouraging sounds
// This avoids external network requests and works reliably offline/sandboxed

let soundEnabled = true;

// Initialize sound configuration from local storage if available
if (typeof window !== "undefined") {
  const stored = localStorage.getItem("icse_math_sound_enabled");
  if (stored !== null) {
    soundEnabled = stored === "true";
  }
}

export const getSoundEnabled = (): boolean => {
  return soundEnabled;
};

export const setSoundEnabled = (enabled: boolean) => {
  soundEnabled = enabled;
  if (typeof window !== "undefined") {
    localStorage.setItem("icse_math_sound_enabled", String(enabled));
  }
};

/**
 * Creates an AudioContext safely, respecting browser autoplay policies
 */
function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const AudioCtx = window.AudioContext || (window as any).webkitAudioContext;
  if (!AudioCtx) return null;
  return new AudioCtx();
}

/**
 * Plays a cheerful ascending chime when a math problem is answered correctly.
 */
export function playSuccessSound() {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  
  // Ascending major chord (C5 -> E5 -> G5 -> C6)
  const notes = [523.25, 659.25, 783.99, 1046.50]; 
  const duration = 0.12; // duration of each note

  notes.forEach((freq, index) => {
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    osc.type = "sine";
    osc.frequency.setValueAtTime(freq, now + index * 0.08);

    // Cute retro-synth decay envelope
    gainNode.gain.setValueAtTime(0, now + index * 0.08);
    gainNode.gain.linearRampToValueAtTime(0.15, now + index * 0.08 + 0.02);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + index * 0.08 + duration);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start(now + index * 0.08);
    osc.stop(now + index * 0.08 + duration);
  });
}

/**
 * Plays a special, majestic triumphant fanfare when a badge is unlocked or a lesson is completed.
 */
export function playFanfareSound() {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;

  // Energetic rising and vibrating chord
  // Notes: C5 -> G5 -> C6 -> E6 -> G6
  const notes = [523.25, 783.99, 1046.50, 1318.51, 1567.98];
  
  notes.forEach((freq, index) => {
    const osc = ctx.createOscillator();
    const gainNode = ctx.createGain();

    // Use a warmer triangle wave for full sound
    osc.type = "triangle";
    osc.frequency.setValueAtTime(freq, now + index * 0.06);

    gainNode.gain.setValueAtTime(0, now + index * 0.06);
    gainNode.gain.linearRampToValueAtTime(0.12, now + index * 0.06 + 0.03);
    gainNode.gain.exponentialRampToValueAtTime(0.001, now + index * 0.06 + 0.4);

    osc.connect(gainNode);
    gainNode.connect(ctx.destination);

    osc.start(now + index * 0.06);
    osc.stop(now + index * 0.06 + 0.4);
  });
}

/**
 * Plays a soft, cute bubble pop sound for general clicks.
 */
export function playBubblePopSound() {
  if (!soundEnabled) return;
  const ctx = getAudioContext();
  if (!ctx) return;

  const now = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();

  osc.type = "sine";
  // Pitch slide downwards quickly for a "pop" effect
  osc.frequency.setValueAtTime(400, now);
  osc.frequency.exponentialRampToValueAtTime(150, now + 0.08);

  gainNode.gain.setValueAtTime(0.12, now);
  gainNode.gain.exponentialRampToValueAtTime(0.001, now + 0.08);

  osc.connect(gainNode);
  gainNode.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + 0.08);
}
