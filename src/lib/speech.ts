import { useEffect, useState } from 'react';

export const canSpeak = typeof window !== 'undefined' && 'speechSynthesis' in window;

export function useVoices(accent: string) {
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  useEffect(() => {
    if (!canSpeak) return;
    const load = () => setVoices(speechSynthesis.getVoices().filter((v) => v.lang.toLowerCase().startsWith('en')));
    load();
    speechSynthesis.addEventListener('voiceschanged', load);
    return () => speechSynthesis.removeEventListener('voiceschanged', load);
  }, []);
  // o sotaque escolhido vem primeiro
  return [...voices].sort((a, b) => Number(b.lang.replace('_', '-') === accent) - Number(a.lang.replace('_', '-') === accent));
}

/** fala as linhas em sequência; cada pessoa recebe uma voz diferente quando houver */
export function speak(
  lines: { who?: string; text: string }[],
  opts: { accent: string; voice: string; rate: number; voices: SpeechSynthesisVoice[]; onEnd?: () => void; onLine?: (i: number) => void },
) {
  if (!canSpeak) return opts.onEnd?.();
  speechSynthesis.cancel();
  const main = opts.voices.find((v) => v.name === opts.voice) ?? opts.voices[0];
  const others = opts.voices.filter((v) => v !== main);
  const speakers = [...new Set(lines.map((l) => l.who ?? ''))];
  lines.forEach((line, i) => {
    const u = new SpeechSynthesisUtterance(line.text);
    const index = speakers.indexOf(line.who ?? '');
    const voice = index % 2 === 0 ? main : (others[0] ?? main);
    if (voice) u.voice = voice;
    u.lang = voice?.lang ?? opts.accent;
    u.rate = opts.rate;
    u.onstart = () => opts.onLine?.(i);
    if (i === lines.length - 1) u.onend = u.onerror = () => opts.onEnd?.();
    speechSynthesis.speak(u);
  });
}

export const stopSpeaking = () => canSpeak && speechSynthesis.cancel();
