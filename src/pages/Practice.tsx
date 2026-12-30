import { useSearchParams } from 'react-router-dom';
import { useState } from 'react';
import { Headphones, Layers, Mic, PenLine, Puzzle, Repeat } from 'lucide-react';
import { Card, PageHeader, Soon } from '../components/ui';
import { ChunkList } from '../components/ChunkList';
import { Listening, SelfRating } from '../components/exercises';
import { Recorder } from '../components/Recorder';
import { ReviewQueue } from '../components/ReviewQueue';
import { LESSONS, ROLEPLAY, ALL_CHUNKS } from '../content/week1';
import { LISTENING } from '../content/diagnostic';
import { PROJECTS } from '../content/curriculum';

const SCENARIOS = [
  ...LESSONS.map((l) => ({ id: `${l.id}-speaking`, title: l.title, prompts: l.speaking })),
  { id: 'roleplay-s1', title: 'First day in an international team', prompts: ROLEPLAY },
];

export function Speaking({ initial = `${LESSONS[0].id}-speaking` }: { initial?: string }) {
  const [id, setId] = useState(initial);
  const [step, setStep] = useState(0);
  const sc = SCENARIOS.find((x) => x.id === id) ?? SCENARIOS[0];
  const context = sc.prompts.length > 1 ? `${sc.id}-${step}` : sc.id;
  return (
    <>
      <PageHeader title="Speaking Lab" subtitle="Grave, ouça, escolha um ponto para melhorar e grave de novo." icon={Mic} tone="pink" />
      <Card tone="pink">
        <label className="block text-sm">
          Cenário
          <select className="input mt-1" value={id} onChange={(e) => { setId(e.target.value); setStep(0); }}>
            {SCENARIOS.map((x) => <option key={x.id} value={x.id}>{x.title}</option>)}
          </select>
        </label>
        <p className="my-4 rounded-2xl border border-pink/40 bg-pink/10 p-5 text-center text-2xl font-bold" lang="en">{sc.prompts[step]}</p>
        {sc.prompts.length > 1 && (
          <div className="mb-4 flex items-center gap-2">
            <button className="btn" disabled={step === 0} onClick={() => setStep(step - 1)}>Anterior</button>
            <button className="btn" disabled={step === sc.prompts.length - 1} onClick={() => setStep(step + 1)}>Próxima pergunta</button>
            <span className="text-sm text-muted">{step + 1} de {sc.prompts.length}</span>
          </div>
        )}
        <Recorder key={context} context={context} />
        <div className="mt-4"><SelfRating key={context} context={context} /></div>
        <p className="mt-3 text-sm text-muted">Transcrição automática e tutor com IA <Soon /></p>
      </Card>
    </>
  );
}

export function ListeningLab() {
  const items = [...LESSONS.map((l) => ({ id: l.id, title: l.title, dialogue: l.dialogue, questions: l.questions })), { id: 'diag-listening', title: 'Report screen (diagnóstico)', ...LISTENING }];
  const [id, setId] = useState(items[0].id);
  const it = items.find((x) => x.id === id)!;
  return (
    <>
      <PageHeader title="Listening Lab" subtitle="Primeira escuta sem texto. Depois, transcrição e shadowing." icon={Headphones} tone="cyan" />
      <Card tone="cyan">
        <label className="mb-4 block text-sm">
          Áudio
          <select className="input mt-1" value={id} onChange={(e) => setId(e.target.value)}>
            {items.map((x) => <option key={x.id} value={x.id}>{x.title}</option>)}
          </select>
        </label>
        <Listening key={it.id} id={it.id} dialogue={it.dialogue} questions={it.questions} />
      </Card>
    </>
  );
}

export function Chunks() {
  const [params, setParams] = useSearchParams();
  const q = params.get('q') ?? '';
  const setQ = (value: string) => setParams(value ? { q: value } : {}, { replace: true });
  const [lesson, setLesson] = useState('');
  const list = ALL_CHUNKS.filter((c) => (!lesson || c.lesson === lesson) && `${c.en} ${c.pt}`.toLowerCase().includes(q.toLowerCase()));
  return (
    <>
      <PageHeader title="Chunk Master" subtitle="Expressões prontas para usar, não palavras soltas." icon={Layers} />
      <Card tone="violet">
        <div className="mb-4 grid gap-3 md:grid-cols-2">
          <input className="input" type="search" aria-label="Buscar chunk" placeholder="Buscar em inglês ou português" value={q} onChange={(e) => setQ(e.target.value)} />
          <select className="input" aria-label="Filtrar por aula" value={lesson} onChange={(e) => setLesson(e.target.value)}>
            <option value="">Todas as aulas</option>
            {LESSONS.map((l) => <option key={l.id} value={l.id}>{l.title}</option>)}
          </select>
        </div>
        {list.length ? <ChunkList chunks={list} /> : <p className="text-muted">Nenhum chunk encontrado.</p>}
      </Card>
    </>
  );
}

export function Review() {
  return (
    <>
      <PageHeader title="Revisão" subtitle="Chunks e erros voltam no mesmo dia e depois de 1, 3, 7 e 14 dias." icon={Repeat} tone="green" />
      <Card tone="green"><ReviewQueue /></Card>
    </>
  );
}

export function Writing() {
  return (
    <>
      <PageHeader title="Writing Lab" icon={PenLine} tone="amber" />
      <Card tone="amber"><p>Mensagens, atualizações, e-mails e descrição de bug. <Soon /></p><p className="mt-2 text-muted">Enquanto isso, há uma produção escrita no diagnóstico e na avaliação semanal.</p></Card>
    </>
  );
}

export function Projects() {
  return (
    <>
      <PageHeader title="Projetos" subtitle="Três entregas avaliativas do ciclo." icon={Puzzle} />
      <div className="space-y-4">
        {PROJECTS.map((p) => (
          <Card key={p.when} title={p.title}>
            <p>{p.what}</p>
            <p className="mt-2 text-sm text-muted">Quando: {p.when} <Soon /></p>
          </Card>
        ))}
      </div>
    </>
  );
}
