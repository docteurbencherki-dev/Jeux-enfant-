import { Capacitor } from '@capacitor/core';
import { TextToSpeech } from '@capacitor-community/text-to-speech';
import type { SpeechPhrase } from '../game/stateLogic';

let sharedCtx: AudioContext | null = null;
let speechToken = 0;
let fallbackEndTimer: number | null = null;
let pauseBetweenTimer: number | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const AudioCtor =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!AudioCtor) return null;
  if (!sharedCtx) {
    try {
      sharedCtx = new AudioCtor();
    } catch {
      return null;
    }
  }
  if (sharedCtx.state === 'suspended') {
    sharedCtx.resume().catch(() => {
      // Autoplay policies may keep context suspended until user gesture
    });
  }
  return sharedCtx;
}

function playTone(
  frequency: number,
  durationSec: number,
  volume: number,
  type: OscillatorType = 'sine',
  startDelaySec = 0,
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

  try {
    const start = ctx.currentTime + startDelaySec;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = type;
    osc.frequency.setValueAtTime(frequency, start);

    gain.gain.setValueAtTime(0.0001, start);
    gain.gain.exponentialRampToValueAtTime(volume, start + 0.015);
    gain.gain.exponentialRampToValueAtTime(0.0001, start + durationSec);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(start);
    osc.stop(start + durationSec + 0.02);
  } catch {
    // Ignore audio errors on restricted devices
  }
}

export function playNumberChime(hz: number, muted: boolean): void {
  if (muted) return;
  // Warm wooden marimba-like note: fundamental + soft octave harmonic
  playTone(hz, 0.36, 0.14, 'sine', 0);
  playTone(hz * 2, 0.18, 0.045, 'triangle', 0);
}

export function playPaintPop(muted: boolean): void {
  if (muted) return;
  const ctx = getAudioContext();
  if (!ctx) return;
  try {
    const now = ctx.currentTime;
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(340, now);
    osc.frequency.exponentialRampToValueAtTime(620, now + 0.09);

    gain.gain.setValueAtTime(0.0001, now);
    gain.gain.exponentialRampToValueAtTime(0.11, now + 0.012);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.12);

    osc.connect(gain);
    gain.connect(ctx.destination);
    osc.start(now);
    osc.stop(now + 0.14);
  } catch {
    // Ignore audio errors
  }
}

export function playCountNote(stepIndex: number, muted: boolean): void {
  if (muted) return;
  const scale = [
    293.66, 329.63, 392.0, 440.0, 523.25, 587.33, 659.25, 783.99, 880.0,
  ];
  const hz = scale[Math.max(0, Math.min(scale.length - 1, stepIndex))];
  playTone(hz, 0.24, 0.11, 'sine', 0);
  playTone(hz * 2, 0.12, 0.035, 'triangle', 0);
}

export function playCelebrate(muted: boolean): void {
  if (muted) return;
  playTone(523.25, 0.22, 0.12, 'triangle', 0); // C5
  playTone(659.25, 0.22, 0.12, 'triangle', 0.09); // E5
  playTone(783.99, 0.28, 0.13, 'triangle', 0.18); // G5
  playTone(1046.5, 0.42, 0.13, 'sine', 0.28); // C6
}

export function playGentleTryAgain(muted: boolean): void {
  if (muted) return;
  playTone(280, 0.18, 0.09, 'sine', 0);
  playTone(220, 0.24, 0.08, 'sine', 0.12);
}

export function playVehicleSound(vehicleId: string, muted: boolean): void {
  if (muted) return;
  switch (vehicleId) {
    case 'car':
      playTone(440, 0.12, 0.08, 'triangle', 0);
      playTone(440, 0.14, 0.08, 'triangle', 0.16);
      break;
    case 'bicycle':
      playTone(1320, 0.18, 0.06, 'sine', 0);
      playTone(1560, 0.22, 0.05, 'sine', 0.08);
      break;
    case 'bus':
      playTone(220, 0.18, 0.09, 'triangle', 0);
      playTone(220, 0.2, 0.08, 'triangle', 0.2);
      break;
    case 'train':
      playTone(392, 0.18, 0.08, 'triangle', 0);
      playTone(493.88, 0.18, 0.07, 'triangle', 0);
      playTone(392, 0.26, 0.08, 'triangle', 0.22);
      playTone(493.88, 0.26, 0.07, 'triangle', 0.22);
      break;
    case 'airplane': {
      const ctx = getAudioContext();
      if (!ctx) return;
      try {
        const now = ctx.currentTime;
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = 'sine';
        osc.frequency.setValueAtTime(220, now);
        osc.frequency.exponentialRampToValueAtTime(520, now + 0.36);
        gain.gain.setValueAtTime(0.0001, now);
        gain.gain.exponentialRampToValueAtTime(0.08, now + 0.08);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.42);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now);
        osc.stop(now + 0.44);
      } catch {
        // Ignore audio errors
      }
      break;
    }
    case 'ambulance':
    case 'fire_truck':
      playTone(620, 0.18, 0.06, 'sine', 0);
      playTone(480, 0.18, 0.06, 'sine', 0.18);
      break;
    case 'excavator':
    case 'garbage_truck':
      playTone(170, 0.14, 0.09, 'triangle', 0);
      playTone(210, 0.18, 0.08, 'triangle', 0.15);
      break;
    case 'ship':
      playTone(164.81, 0.36, 0.09, 'sine', 0);
      playTone(207.65, 0.36, 0.05, 'triangle', 0);
      break;
    default:
      playTone(392, 0.22, 0.09, 'sine', 0);
  }
}

function clearSpeechTimers(): void {
  if (fallbackEndTimer !== null) {
    window.clearTimeout(fallbackEndTimer);
    fallbackEndTimer = null;
  }
  if (pauseBetweenTimer !== null) {
    window.clearTimeout(pauseBetweenTimer);
    pauseBetweenTimer = null;
  }
}

export function stopSpeaking(): void {
  speechToken += 1;
  clearSpeechTimers();
  if (Capacitor.isNativePlatform()) {
    TextToSpeech.stop().catch(() => {
      // Ignore native TTS stop errors
    });
    return;
  }
  if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
    try {
      window.speechSynthesis.cancel();
    } catch {
      // Ignore cancel errors
    }
  }
}

function pickBestVoice(
  voices: SpeechSynthesisVoice[],
  langCode: 'ar-SA' | 'en-US',
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const prefix = langCode.slice(0, 2).toLowerCase();

  // Exact match first
  const exact = voices.find(
    (v) => v.lang.toLowerCase() === langCode.toLowerCase(),
  );
  if (exact) return exact;

  // For Arabic, prefer common clear dialects/MSA
  if (prefix === 'ar') {
    const preferred = ['ar-sa', 'ar-ae', 'ar-eg', 'ar-dz', 'ar-ma', 'ar-001'];
    for (const tag of preferred) {
      const match = voices.find((v) => v.lang.toLowerCase().startsWith(tag));
      if (match) return match;
    }
  } else {
    const preferred = ['en-us', 'en-gb', 'en-au', 'en-ca'];
    for (const tag of preferred) {
      const match = voices.find((v) => v.lang.toLowerCase().startsWith(tag));
      if (match) return match;
    }
  }

  return voices.find((v) => v.lang.toLowerCase().startsWith(prefix)) || null;
}

export function speakPhrases(
  phrases: SpeechPhrase[],
  muted: boolean,
  callbacks?: {
    onStart?: (langCode: 'ar-SA' | 'en-US') => void;
    onEnd?: () => void;
  },
): void {
  stopSpeaking();
  if (muted || phrases.length === 0) {
    callbacks?.onEnd?.();
    return;
  }

  const currentToken = speechToken;

  // Inside Capacitor Android/iOS APK, use the device's native TTS engine
  // because WebView's window.speechSynthesis is often missing or silent.
  if (Capacitor.isNativePlatform()) {
    const speakNativeIndex = async (idx: number): Promise<void> => {
      if (currentToken !== speechToken) return;
      if (idx >= phrases.length) {
        callbacks?.onEnd?.();
        return;
      }
      const phrase = phrases[idx];
      callbacks?.onStart?.(phrase.langCode);
      try {
        await TextToSpeech.speak({
          text: phrase.text,
          lang: phrase.langCode,
          rate: phrase.langCode.startsWith('ar') ? 0.85 : 0.88,
          pitch: 1.05,
          volume: 1.0,
        });
      } catch {
        // Ignore missing voice errors so the UI pulse finishes cleanly
      }
      if (currentToken !== speechToken) return;
      if (idx + 1 < phrases.length) {
        pauseBetweenTimer = window.setTimeout(() => {
          void speakNativeIndex(idx + 1);
        }, 180);
      } else {
        callbacks?.onEnd?.();
      }
    };
    void speakNativeIndex(0);
    return;
  }

  const hasSpeech =
    typeof window !== 'undefined' && 'speechSynthesis' in window;

  // Visual speaking pulse even if browser voices are unavailable (e.g. headless)
  if (!hasSpeech) {
    callbacks?.onStart?.(phrases[0].langCode);
    fallbackEndTimer = window.setTimeout(() => {
      if (currentToken === speechToken) {
        callbacks?.onEnd?.();
      }
    }, 650);
    return;
  }

  const synth = window.speechSynthesis;
  const voices = synth.getVoices ? synth.getVoices() : [];

  const speakIndex = (idx: number) => {
    if (currentToken !== speechToken) return;
    if (idx >= phrases.length) {
      callbacks?.onEnd?.();
      return;
    }

    const phrase = phrases[idx];
    callbacks?.onStart?.(phrase.langCode);

    let finished = false;
    const finishStep = () => {
      if (finished || currentToken !== speechToken) return;
      finished = true;
      clearSpeechTimers();
      if (idx + 1 < phrases.length) {
        pauseBetweenTimer = window.setTimeout(() => {
          speakIndex(idx + 1);
        }, 180);
      } else {
        callbacks?.onEnd?.();
      }
    };

    try {
      const utterance = new SpeechSynthesisUtterance(phrase.text);
      utterance.lang = phrase.langCode;
      utterance.rate = phrase.langCode.startsWith('ar') ? 0.85 : 0.88;
      utterance.pitch = 1.06;
      utterance.volume = 1;

      const bestVoice = pickBestVoice(voices, phrase.langCode);
      if (bestVoice) {
        utterance.voice = bestVoice;
      }

      utterance.onend = finishStep;
      utterance.onerror = finishStep;

      // Safety timer so speaking pulse always settles even on voices that drop onend
      fallbackEndTimer = window.setTimeout(
        finishStep,
        Math.min(2600, Math.max(900, phrase.text.length * 140)),
      );

      synth.speak(utterance);
    } catch {
      fallbackEndTimer = window.setTimeout(finishStep, 550);
    }
  };

  speakIndex(0);
}
