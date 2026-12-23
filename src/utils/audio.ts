// Sound effects via Web Audio API + Speech Synthesis helper for offline-friendly narration

let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const Ctx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function playTone(freq: number, duration = 0.12, type: OscillatorType = 'sine', volume = 0.15) {
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(freq, ctx.currentTime);
    gain.gain.setValueAtTime(volume, ctx.currentTime);
    gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + duration);
    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start();
    osc.stop(ctx.currentTime + duration);
  } catch {
    // Ignore audio errors when blocked
  }
}

export function playSuccessSound() {
  playTone(523.25, 0.1, 'triangle', 0.18);
  setTimeout(() => playTone(659.25, 0.12, 'triangle', 0.18), 90);
  setTimeout(() => playTone(783.99, 0.22, 'triangle', 0.2), 180);
}

export function playTapSound() {
  playTone(440, 0.06, 'sine', 0.1);
}

export function playErrorSound() {
  playTone(220, 0.15, 'sawtooth', 0.08);
  setTimeout(() => playTone(180, 0.2, 'sawtooth', 0.08), 110);
}

export function speakText(
  text: string,
  lang: 'ar-SA' | 'id-ID' = 'id-ID',
  options?: { rate?: number; onEnd?: () => void }
) {
  playTapSound();
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    options?.onEnd?.();
    return;
  }
  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang;
    utterance.rate = options?.rate ?? (lang === 'ar-SA' ? 0.82 : 0.95);
    utterance.pitch = 1.05;
    if (options?.onEnd) {
      utterance.onend = options.onEnd;
      utterance.onerror = options.onEnd;
    }
    window.speechSynthesis.speak(utterance);
  } catch {
    options?.onEnd?.();
  }
}

export function stopSpeaking() {
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    window.speechSynthesis.cancel();
  }
}
