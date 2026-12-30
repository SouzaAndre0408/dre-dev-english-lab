import { useEffect, useState } from 'react';
import type { Line, Question } from '../content/week1';
import { RUBRIC } from '../content/reference';
import { canSpeak, speak, stopSpeaking, useVoices } from '../lib/speech';
import { update, useStore } from '../lib/store';
import { dayKey } from '../lib/dates';
import { addActivity, addMistake } from '../lib/state';
import { matches } from '../lib/text';

export function useSpeaker() {
  const { prefs } = useStore();
  const voices = useVoices(prefs.accent);
  useEffect(() => () => void stopSpeaking(), []);
  return (lines: { who?: string; text: string }[], onEnd?: () => void, rate = prefs.rate) =>
    speak(lines, { ...prefs, rate, voices, onEnd });
}

/** escuta sem texto, perguntas, transcrição e shadowing */
export function Listening({ id, dialogue, questions }: { id: string; dialogue: Line[]; questions: Question[] }) {
  const s = useStore();
  const say = useSpeaker();
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const [showText, setShowText] = useState(false);
  const [playing, setPlaying] = useState(false);
  const right = questions.filter((q, i) => picked[i] === q.answer).length;

  const play = (slow = false) => {
    setPlaying(true);
    say(dialogue, () => setPlaying(false), slow ? 0.75 : undefined);
  };

  return (
    <div className="space-y-4">
      {canSpeak ? (
        <div className="flex flex-wrap gap-2">
          <button className="btn-primary" onClick={() => play()}>▶ Ouvir</button>
          <button className="btn" onClick={() => play(true)}>Ouvir devagar</button>
          <button className="btn" disabled={!playing} onClick={() => { stopSpeaking(); setPlaying(false); }}>Parar</button>
          <span className="self-center text-xs text-muted">Voz sintética do navegador. Na primeira vez, ouça sem ler.</span>
        </div>
      ) : (
        <p className="text-warning">Este navegador não tem voz sintética. Use a transcrição.</p>
      )}
      {questions.map((q, i) => (
        <fieldset key={q.q} className="space-y-1">
          <legend className="font-medium">{q.q}</legend>
          {q.options.map((o, j) => (
            <label key={o} className="flex items-center gap-2 text-sm">
              <input type="radio" name={`${id}-${i}`} checked={picked[i] === j} onChange={() => { setPicked({ ...picked, [i]: j }); setChecked(false); }} />
              {o}
              {checked && picked[i] === j && <span className={j === q.answer ? 'text-success' : 'text-danger'}>{j === q.answer ? '✓ certo' : '✗ tente de novo'}</span>}
            </label>
          ))}
        </fieldset>
      ))}
      <div className="flex flex-wrap items-center gap-2">
        <button
          className="btn" disabled={Object.keys(picked).length < questions.length}
          onClick={() => {
            setChecked(true);
            update((st) => addActivity({ ...st, scores: { ...st.scores, [id]: { right, total: questions.length, date: dayKey() } } }, `Listening: ${right}/${questions.length}`));
          }}
        >
          Conferir
        </button>
        <button className="btn" aria-expanded={showText} onClick={() => setShowText(!showText)}>{showText ? 'Ocultar' : 'Ver'} transcrição</button>
        {s.scores[id] && <span className="text-sm text-muted">Último resultado: {s.scores[id].right}/{s.scores[id].total}</span>}
      </div>
      {showText && (
        <div className="rounded-lg border border-line p-3">
          <p className="mb-2 text-sm text-muted">Shadowing: ouça uma linha e repita em voz alta, imitando o ritmo.</p>
          <ul className="space-y-2" lang="en">
            {dialogue.map((l, i) => (
              <li key={i} className="flex items-start gap-2">
                <button className="btn shrink-0" aria-label={`Ouvir linha ${i + 1}`} disabled={!canSpeak} onClick={() => say([l])}>▶</button>
                <span><strong>{l.who}:</strong> {l.text}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

export function Practice({ prompt, accept, explain }: { prompt: string; accept: string[]; explain: string }) {
  const [value, setValue] = useState('');
  const [result, setResult] = useState<boolean | null>(null);
  return (
    <form
      className="space-y-2"
      onSubmit={(e) => {
        e.preventDefault();
        if (!value.trim()) return;
        const ok = matches(value, accept);
        setResult(ok);
        if (!ok) update((st) => addMistake(st, { original: value.trim(), fixed: accept[0], note: `${prompt} — ${explain}`, category: 'Exercício' }));
      }}
    >
      <label className="block">
        {prompt}
        <input className="input mt-1" value={value} onChange={(e) => { setValue(e.target.value); setResult(null); }} autoComplete="off" />
      </label>
      <button className="btn">Conferir</button>
      {result !== null && (
        <p role="status" className={result ? 'text-success' : 'text-warning'}>
          {result ? '✓ Correto. ' : 'Ainda não. Salvei em Meus erros. '}{explain}
        </p>
      )}
    </form>
  );
}

/** autoavaliação pela rubrica; não é nota automática */
export function SelfRating({ context }: { context: string }) {
  const [values, setValues] = useState<Record<string, number>>({});
  const [saved, setSaved] = useState(false);
  return (
    <details className="rounded-lg border border-line p-3">
      <summary className="cursor-pointer font-medium">Autoavaliar pela rubrica</summary>
      <p className="my-2 text-sm text-muted">Ouça sua gravação e marque. É a sua percepção, não uma nota automática. Pronúncia não é avaliada.</p>
      <div className="grid gap-3 md:grid-cols-2">
        {RUBRIC.map((r) => (
          <label key={r.id} className="block text-sm">
            {r.name}
            <select className="input mt-1" value={values[r.id] ?? ''} onChange={(e) => { setValues({ ...values, [r.id]: Number(e.target.value) }); setSaved(false); }}>
              <option value="" disabled>Escolha</option>
              {r.levels.map((l, i) => <option key={l} value={i + 1}>{i + 1} — {l}</option>)}
            </select>
          </label>
        ))}
      </div>
      <button
        className="btn mt-3" disabled={saved || Object.keys(values).length < RUBRIC.length}
        onClick={() => { update((st) => ({ ...st, ratings: [{ date: dayKey(), context, values }, ...st.ratings] })); setSaved(true); }}
      >
        {saved ? 'Salvo' : 'Salvar autoavaliação'}
      </button>
    </details>
  );
}
