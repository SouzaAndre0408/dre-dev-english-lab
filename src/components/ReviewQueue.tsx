import { useState } from 'react';
import { motion } from 'motion/react';
import { play } from '../lib/sound';
import { ALL_CHUNKS } from '../content/week1';
import { grade, isDue, type Grade } from '../lib/review';
import { addActivity, type State } from '../lib/state';
import { update, useStore } from '../lib/store';
import { canSpeak } from '../lib/speech';
import { useSpeaker } from './exercises';

type Item = { id: string; ask: string; hint: string; answer: string; extra: string };

export function itemFor(s: State, id: string): Item | null {
  const c = ALL_CHUNKS.find((x) => x.id === id);
  if (c) return { id, ask: c.pt, hint: 'Diga em inglês antes de ver a resposta.', answer: c.en, extra: c.example };
  const m = s.mistakes.find((x) => x.id === id);
  if (m) return { id, ask: m.original, hint: 'Como fica o jeito certo?', answer: m.fixed, extra: m.note };
  return null;
}

export const dueItems = (s: State) =>
  Object.entries(s.cards).filter(([, c]) => isDue(c)).map(([id]) => itemFor(s, id)).filter((x): x is Item => !!x);

export function ReviewQueue() {
  const s = useStore();
  const say = useSpeaker();
  // cada item aparece uma vez por visita, mesmo que continue vencendo hoje
  const [seen, setSeen] = useState<string[]>([]);
  const [shown, setShown] = useState(false);
  const [typed, setTyped] = useState('');
  const queue = dueItems(s).filter((i) => !seen.includes(i.id));
  const item = queue[0];

  if (!item)
    return (
      <p className="text-muted">
        {seen.length ? `Revisão concluída: ${seen.length} item(ns).` : 'Nada para revisar hoje. Conclua uma aula para alimentar a fila.'}
        {seen.length > 0 && dueItems(s).length > 0 && (
          <button className="btn ml-2" onClick={() => setSeen([])}>Repetir os que faltaram</button>
        )}
      </p>
    );

  const answer = (g: Grade) => {
    play(g === 'wrong' ? 'no' : 'ok');
    update((st) => addActivity({ ...st, cards: { ...st.cards, [item.id]: grade(st.cards[item.id], g) } }, 'Revisão feita'));
    setSeen([...seen, item.id]);
    setShown(false);
    setTyped('');
  };

  return (
    <div className="space-y-3">
      <p className="text-sm text-muted">{queue.length} restante(s)</p>
      <motion.p key={item.id} initial={{ rotateX: -90, opacity: 0 }} animate={{ rotateX: 0, opacity: 1 }} className="rounded-2xl border border-g1/40 bg-g1/10 p-6 text-center text-2xl font-bold">{item.ask}</motion.p>
      <p className="text-sm text-muted">{item.hint}</p>
      <input className="input" aria-label="Sua resposta (opcional)" placeholder="Sua resposta (opcional)" value={typed} onChange={(e) => setTyped(e.target.value)} />
      {!shown ? (
        <button className="btn-primary" onClick={() => setShown(true)}>Mostrar resposta</button>
      ) : (
        <div className="space-y-3">
          <motion.div lang="en" initial={{ scale: 0.92, opacity: 0 }} animate={{ scale: 1, opacity: 1 }} className="rounded-2xl border border-success/40 bg-success/10 p-4 text-center">
            <p className="text-xl font-bold text-success">{item.answer}</p>
            <p className="text-sm text-muted">{item.extra}</p>
          </motion.div>
          <div className="flex flex-wrap gap-2">
            <button className="btn" disabled={!canSpeak} onClick={() => say([{ text: item.answer.replace(/\.\.\./g, ' ') }])}>▶ Ouvir</button>
            <button className="btn-primary" onClick={() => answer('good')}>Acertei</button>
            <button className="btn" onClick={() => answer('hard')}>Com dificuldade</button>
            <button className="btn" onClick={() => answer('wrong')}>Errei</button>
          </div>
        </div>
      )}
    </div>
  );
}
