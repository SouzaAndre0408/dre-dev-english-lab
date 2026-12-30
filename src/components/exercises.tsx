import { useEffect, useState } from 'react';
import type { Line, Question } from '../content/week1';
import { RUBRIC } from '../content/reference';
import { canSpeak, speak, stopSpeaking, useVoices } from '../lib/speech';
import { Play, Square, Turtle, Volume2 } from 'lucide-react';
import { play as sfx } from '../lib/sound';
import { update, useStore } from '../lib/store';
import { dayKey } from '../lib/dates';
import { addActivity, addMistake } from '../lib/state';
import { matches } from '../lib/text';

export function useSpeaker() {
  const { prefs } = useStore();
  const voices = useVoices(prefs.accent);
  useEffect(() => () => void stopSpeaking(), []);
  return (lines: { who?: string; text: string }[], onEnd?: () => void, rate = prefs.rate, onLine?: (i: number) => void) =>
    speak(lines, { ...prefs, rate, voices, onEnd, onLine });
}

/** escuta sem texto, perguntas, transcrição e shadowing */
export function Listening({ id, dialogue, questions }: { id: string; dialogue: Line[]; questions: Question[] }) {
  const s = useStore();
  const say = useSpeaker();
  const [picked, setPicked] = useState<Record<number, number>>({});
  const [checked, setChecked] = useState(false);
  const [showText, setShowText] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [line, setLine] = useState(-1);
  const people = [...new Set(dialogue.map((l) => l.who))];
  const right = questions.filter((q, i) => picked[i] === q.answer).length;

  const play = (slow = false) => {
    setPlaying(true);
    say(dialogue, () => { setPlaying(false); setLine(-1); }, slow ? 0.75 : undefined, setLine);
  };

  return (
    <div className="space-y-4">
      {canSpeak ? (
        <div className="flex flex-wrap gap-2">
          <button className="btn-primary" onClick={() => play()}><Play className="size-4" /> Ouvir</button>
          <button className="btn" onClick={() => play(true)}><Turtle className="size-4" /> Ouvir devagar</button>
          <button className="btn" disabled={!playing} onClick={() => { stopSpeaking(); setPlaying(false); setLine(-1); }}><Square className="size-4" /> Parar</button>
          {playing && <span className="eq self-center" role="img" aria-label="Tocando"><i /><i /><i /><i /></span>}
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
            sfx(right === questions.length ? 'ok' : 'no');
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
            {dialogue.map((l, i) => {
              const second = people.indexOf(l.who) % 2 === 1;
              return (
                <li key={i} className={`flex items-end gap-2 ${second ? 'flex-row-reverse' : ''}`}>
                  <span aria-hidden="true" className={`grid size-9 shrink-0 place-items-center rounded-full font-bold text-white ${second ? 'bg-linear-to-br from-pink to-g1' : 'bg-linear-to-br from-g1 to-accent'}`}>{l.who[0]}</span>
                  <span className={`max-w-[80%] rounded-2xl border p-3 transition-colors ${line === i ? 'border-accent bg-accent/15' : 'border-line bg-bg/60'}`}>
                    <strong className="block text-xs text-muted">{l.who}</strong>{l.text}
                  </span>
                  <button className="btn shrink-0 px-2!" aria-label={`Ouvir linha ${i + 1}`} disabled={!canSpeak} onClick={() => say([l])}><Volume2 className="size-4" /></button>
                </li>
              );
            })}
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
        sfx(ok ? 'ok' : 'no');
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
