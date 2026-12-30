/* sons sintetizados no navegador, sem arquivos de áudio */
export type Sound = 'tap' | 'ok' | 'no' | 'xp' | 'win';

// [frequência, início, duração]
const NOTES: Record<Sound, [number, number, number][]> = {
  tap: [[520, 0, 0.05]],
  ok: [[659, 0, 0.12], [988, 0.1, 0.22]],
  no: [[311, 0, 0.14], [247, 0.12, 0.2]],
  xp: [[784, 0, 0.09], [1047, 0.08, 0.09], [1319, 0.16, 0.2]],
  win: [[523, 0, 0.14], [659, 0.13, 0.14], [784, 0.26, 0.14], [1047, 0.4, 0.22], [784, 0.64, 0.12], [1047, 0.78, 0.6], [1319, 0.78, 0.6]],
};

let enabled = true;
let audio: AudioContext | null = null;
export const setSoundEnabled = (v: boolean) => (enabled = v);

export function play(kind: Sound) {
  if (!enabled || typeof AudioContext === 'undefined') return;
  try {
    audio ??= new AudioContext();
    if (audio.state === 'suspended') void audio.resume();
    for (const [freq, at, dur] of NOTES[kind]) {
      const osc = audio.createOscillator();
      const gain = audio.createGain();
      const t = audio.currentTime + at;
      osc.type = kind === 'tap' ? 'sine' : 'triangle';
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.0001, t);
      gain.gain.exponentialRampToValueAtTime(kind === 'tap' ? 0.05 : 0.14, t + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, t + dur);
      osc.connect(gain).connect(audio.destination);
      osc.start(t);
      osc.stop(t + dur + 0.05);
    }
  } catch {
    /* sem áudio disponível: o app segue mudo */
  }
}
