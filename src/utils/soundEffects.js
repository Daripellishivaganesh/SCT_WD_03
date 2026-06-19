// Web Audio API Synthesized Sound Effects
let audioCtx = null;

function getAudioContext() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume();
  }
  return audioCtx;
}

export function playSound(type, isMuted) {
  if (isMuted) return;

  try {
    const ctx = getAudioContext();
    const now = ctx.currentTime;

    switch (type) {
      case 'correct': {
        // High double chime (C5 then G5)
        playTone(ctx, 523.25, 'sine', now, 0.12); // C5
        playTone(ctx, 783.99, 'sine', now + 0.1, 0.25); // G5
        break;
      }
      case 'incorrect': {
        // Low minor decline (F3 then D3)
        playTone(ctx, 174.61, 'triangle', now, 0.18); // F3
        playTone(ctx, 146.83, 'triangle', now + 0.15, 0.35); // D3
        break;
      }
      case 'click': {
        // Soft digital pop
        playTone(ctx, 800, 'sine', now, 0.04, 0.3);
        break;
      }
      case 'tick': {
        // Subtle woodblock pop for timer alert
        playTone(ctx, 1000, 'triangle', now, 0.06, 0.15);
        break;
      }
      case 'complete': {
        // Upbeat ascending scale (C4 - E4 - G4 - C5)
        playTone(ctx, 261.63, 'sine', now, 0.08); // C4
        playTone(ctx, 329.63, 'sine', now + 0.08, 0.08); // E4
        playTone(ctx, 392.00, 'sine', now + 0.16, 0.08); // G4
        playTone(ctx, 523.25, 'sine', now + 0.24, 0.35); // C5
        break;
      }
      default:
        break;
    }
  } catch (error) {
    console.warn('Failed to play synthesized audio:', error);
  }
}

function playTone(ctx, frequency, type, startTime, duration, maxVolume = 0.2) {
  const osc = ctx.createOscillator();
  const gainNode = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(frequency, startTime);

  gainNode.gain.setValueAtTime(maxVolume, startTime);
  // Linear ramp to zero to avoid pops
  gainNode.gain.exponentialRampToValueAtTime(0.0001, startTime + duration);

  osc.connect(gainNode);
  gainNode.connect(ctx.destination);

  osc.start(startTime);
  osc.stop(startTime + duration);
}
