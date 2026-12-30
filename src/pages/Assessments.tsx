import { useState } from 'react';
import { ClipboardCheck, MessagesSquare, Trophy } from 'lucide-react';
import { Card, PageHeader } from '../components/ui';
import { play } from '../lib/sound';
import { Listening, SelfRating } from '../components/exercises';
import { Recorder } from '../components/Recorder';
import { GRAMMAR, LISTENING, READING, SPEAKING_PROMPTS, WRITING } from '../content/diagnostic';
import { ALL_CHUNKS, LESSONS, ROLEPLAY } from '../content/week1';
import { dayKey } from '../lib/dates';
import { addActivity, addMistake, completeLesson } from '../lib/state';
import { update, useStore } from '../lib/store';
import { matches } from '../lib/text';
import { Option } from '../components/Option';

const saveScore = (id: string, right: number, total: number, label: string) => {
  play(right >= total * 0.7 ? 'ok' : 'no');
  update((st) => addActivity({ ...st, scores: { ...st.scores, [id]: { right, total, date: dayKey() } } }, `${label}: ${right}/${total}`));
};

function Fill({ id, label, items }: { id: string; label: string; items: [string, string[]][] }) {
  const s = useStore();
  const [values, setValues] = useState<string[]>(() => items.map(() => ''));
  const [checked, setChecked] = useState(false);
  return (
    <form
      className="space-y-3"
      onSubmit={(e) => {
        e.preventDefault();
        setChecked(true);
        let right = 0;
        items.forEach(([q, accept], i) => {
          if (matches(values[i], accept)) right++;
          else if (values[i].trim()) update((st) => addMistake(st, { original: values[i].trim(), fixed: accept[0], note: q, category: label }));
        });
        saveScore(id, right, items.length, label);
      }}
    >
      {items.map(([q, accept], i) => (
        <label key={q} className="block text-sm">
          {i + 1}. {q}
          <input className="input mt-1" autoComplete="off" value={values[i]} onChange={(e) => { setValues(values.map((v, j) => (j === i ? e.target.value : v))); setChecked(false); }} />
          {checked && <span className={matches(values[i], accept) ? 'text-success' : 'text-warning'}>{matches(values[i], accept) ? '✓ certo' : `Resposta: ${accept[0]}`}</span>}
        </label>
      ))}
      <button className="btn">Conferir</button>
      {s.scores[id] && <p className="text-sm text-muted">Último resultado: {s.scores[id].right}/{s.scores[id].total}</p>}
    </form>
  );
}

function WritingTask({ id, prompt, checklist }: { id: string; prompt: string; checklist: string[] }) {
  const s = useStore();
  return (
    <div className="space-y-3">
      <p lang="en">{prompt}</p>
      <textarea className="input" rows={5} aria-label="Seu texto" value={s.answers[id] ?? ''} onChange={(e) => update((st) => ({ ...st, answers: { ...st.answers, [id]: e.target.value } }))} />
      <p className="text-sm text-muted">Confira você mesmo:</p>
      <ul className="text-sm">
        {checklist.map((c, i) => (
          <li key={c}>
            <label className="flex items-center gap-2">
              <input type="checkbox" checked={s.answers[`${id}-check${i}`] === '1'} onChange={(e) => update((st) => ({ ...st, answers: { ...st.answers, [`${id}-check${i}`]: e.target.checked ? '1' : '' } }))} />
              {c}
            </label>
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Diagnostic() {
  return (
    <div className="space-y-4">
      <PageHeader title="Diagnóstico inicial" subtitle="Cada habilidade é registrada separada. Não define nível CEFR e pode ser feito em partes." icon={ClipboardCheck} />
      <Card title="Speaking" tone="pink">
        <p className="mb-3 text-sm text-muted">Grave até 2 minutos em cada. Guarde as gravações para comparar na semana 12.</p>
        {SPEAKING_PROMPTS.map((p, i) => (
          <div key={p} className="mb-4 space-y-3 border-t border-line pt-3">
            <p className="font-medium" lang="en">{p}</p>
            <Recorder context={`diag-speaking-${i}`} />
            <SelfRating context={`diag-speaking-${i}`} />
          </div>
        ))}
      </Card>
      <Card title="Listening" tone="cyan"><Listening id="diag-listening" {...LISTENING} /></Card>
      <Card title="Reading">
        <p className="mb-4" lang="en">{READING.text}</p>
        <Choices id="diag-reading" label="Reading" questions={READING.questions} />
      </Card>
      <Card title="Grammar e Vocabulary" tone="amber"><Fill id="diag-grammar" label="Grammar" items={GRAMMAR} /></Card>
      <Card title="Writing" tone="amber"><WritingTask id="diag-writing" {...WRITING} /></Card>
    </div>
  );
}

function Choices({ id, label, questions }: { id: string; label: string; questions: typeof READING.questions }) {
  const s = useStore();
  const [picked, setPicked] = useState<Record<number, number>>({});
  return (
    <div className="space-y-3">
      {questions.map((q, i) => (
        <fieldset key={q.q}>
          <legend className="font-medium">{q.q}</legend>
          <div className="mt-1 grid gap-2 sm:grid-cols-3">
            {q.options.map((o, j) => <Option key={o} name={`${id}-${i}`} text={o} checked={picked[i] === j} onChange={() => setPicked({ ...picked, [i]: j })} />)}
          </div>
        </fieldset>
      ))}
      <button className="btn" disabled={Object.keys(picked).length < questions.length} onClick={() => saveScore(id, questions.filter((q, i) => picked[i] === q.answer).length, questions.length, label)}>
        Conferir
      </button>
      {s.scores[id] && <p className="text-sm text-muted">Último resultado: {s.scores[id].right}/{s.scores[id].total}</p>}
    </div>
  );
}

export function Roleplay() {
  const s = useStore();
  return (
    <div className="space-y-4">
      <PageHeader title="Roleplay e revisão" subtitle="Semana 1, dia 5. Cenário: primeiro dia em um time internacional." icon={MessagesSquare} tone="pink" />
      {ROLEPLAY.map((q, i) => (
        <Card key={q} title={`Pergunta ${i + 1}`} tone="pink">
          <p className="mb-3" lang="en">{q}</p>
          <Recorder context={`roleplay-s1-${i}`} />
        </Card>
      ))}
      <Card title="Concluir">
        <p className="mb-3 text-sm text-muted">Responda as perguntas, depois revise os chunks na tela Revisão.</p>
        <button className="btn-primary" disabled={!!s.lessons.s1d5} onClick={() => update((st) => completeLesson(st, 's1d5', [], 'Roleplay da semana 1'))}>
          {s.lessons.s1d5 ? '✓ Concluído' : 'Concluir dia 5'}
        </button>
      </Card>
    </div>
  );
}

// 10 chunks de toda a semana, sempre os mesmos durante o dia
const recallSet = (): [string, string[]][] => {
  const seed = Number(dayKey().replace(/-/g, ''));
  return [...ALL_CHUNKS]
    .filter((c) => !c.en.includes('...'))
    .concat(ALL_CHUNKS.filter((c) => c.en.includes('...')))
    .map((c, i) => ({ c, k: (seed * (i + 7)) % 101 }))
    .sort((a, b) => a.k - b.k)
    .slice(0, 10)
    .map(({ c }) => [`${c.pt} (em inglês)`, [c.en, c.en.replace(/\.\.\./g, '').trim()]]);
};

export function Assessment() {
  const s = useStore();
  const [items] = useState(recallSet);
  const l = LESSONS[2];
  return (
    <div className="space-y-4">
      <PageHeader title="Avaliação semanal" subtitle="Semana 1, dia 6." icon={Trophy} tone="amber" />
      <Card title="Speaking" tone="pink">
        <p className="mb-3">Apresente-se em 1 a 2 minutos, sem ler.</p>
        <Recorder context="aval-s1-speaking" />
        <div className="mt-3"><SelfRating context="aval-s1-speaking" /></div>
      </Card>
      <Card title="Listening" tone="cyan"><Listening id="aval-s1-listening" dialogue={l.dialogue} questions={l.questions} /></Card>
      <Card title="Recall" tone="violet"><Fill id="aval-s1-recall" label="Recall" items={items} /></Card>
      <Card title="Writing" tone="amber">
        <WritingTask id="aval-s1-writing" prompt="Write a short message introducing yourself in the team chat (4 to 6 sentences)." checklist={['Diz quem você é', 'Diz sua função', 'Tem de 4 a 6 frases', 'Usa tom cordial']} />
      </Card>
      <Card title="Concluir">
        <p className="mb-3 text-sm text-muted">Veja em Meus erros o que mais apareceu na semana.</p>
        <button className="btn-primary" disabled={!!s.lessons.s1d6} onClick={() => update((st) => completeLesson(st, 's1d6', [], 'Avaliação da semana 1'))}>
          {s.lessons.s1d6 ? '✓ Concluída' : 'Concluir avaliação'}
        </button>
      </Card>
    </div>
  );
}
