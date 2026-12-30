import { Link, useParams } from 'react-router-dom';
import { BookOpen, CircleCheck, Headphones, Layers, Lightbulb, MessageCircleQuestion, Mic, PenLine } from 'lucide-react';
import { Card, PageHeader, Progress } from '../components/ui';
import { ChunkList } from '../components/ChunkList';
import { Listening, Practice, SelfRating } from '../components/exercises';
import { Recorder } from '../components/Recorder';
import { LESSONS } from '../content/week1';
import { completeLesson } from '../lib/state';
import { update, useStore } from '../lib/store';
import { play } from '../lib/sound';

const STEPS = ['Warm-up', 'Chunks', 'Listening', 'Foco', 'Prática', 'Speaking', 'Concluir'];
const goTo = (i: number) => {
  play('tap');
  document.getElementById(`etapa-${i}`)?.scrollIntoView({ behavior: 'smooth' });
};

export default function LessonPage() {
  const { id } = useParams();
  const s = useStore();
  const l = LESSONS.find((x) => x.id === id);
  if (!l) return <p>Aula não encontrada. <Link className="underline" to="/trilha">Voltar à trilha</Link></p>;

  const listened = !!s.scores[l.id];
  const spoke = !!s.answers[`${l.id}-speaking`]?.trim() || !!s.answers[`${l.id}-speaking-rec`];
  const done = !!s.lessons[l.id];

  return (
    <div key={l.id} className="stagger space-y-4">
      <PageHeader title={l.title} subtitle={`Semana 1, dia ${l.day} · ${l.goal}`} icon={BookOpen} />
      <nav aria-label="Etapas da aula" className="sticky top-[5.25rem] z-20 rounded-2xl border border-line bg-surface/90 p-2 shadow-lg shadow-black/20 backdrop-blur-xl">
        <ol className="mb-2 flex gap-1.5 overflow-x-auto py-1">
          {STEPS.map((label, i) => {
            const ok = (i === 2 && listened) || (i === 5 && spoke) || (i === 6 && done);
            return (
              <li key={label} className="shrink-0 grow">
                <button className={`btn w-full px-2.5! py-1.5! text-xs! ${ok ? 'border-success! text-success' : ''}`} onClick={() => goTo(i)}>{ok ? '✓' : i + 1} {label}</button>
              </li>
            );
          })}
        </ol>
        <Progress value={Number(listened) + Number(spoke) + Number(done)} max={3} label="Andamento da aula" />
      </nav>
      <span id="etapa-0" className="block scroll-mt-56" />
      <Card title="1. Warm-up" icon={MessageCircleQuestion} tone="amber"><p className="text-xl font-semibold" lang="en">{l.warmup}</p><p className="text-sm text-muted">Responda em voz alta antes de seguir.</p></Card>
      <span id="etapa-1" className="block scroll-mt-56" />
      <Card title="2. Useful chunks" icon={Layers}><ChunkList chunks={l.chunks} /></Card>
      <span id="etapa-2" className="block scroll-mt-56" />
      <Card title="3. Listening" icon={Headphones} tone="cyan"><Listening id={l.id} dialogue={l.dialogue} questions={l.questions} /></Card>
      <span id="etapa-3" className="block scroll-mt-56" />
      <Card title="4. Language focus" icon={Lightbulb} tone="amber"><p className="rounded-xl border-l-4 border-warning bg-warning/10 p-3 font-medium">{l.focus}</p></Card>
      <span id="etapa-4" className="block scroll-mt-56" />
      <Card title="5. Guided practice" icon={PenLine} tone="green"><Practice {...l.practice} /></Card>
      <span id="etapa-5" className="block scroll-mt-56" />
      <Card title="6. Speaking challenge" icon={Mic} tone="pink">
        <p className="mb-3" lang="en">{l.speaking[0]}</p>
        <Recorder context={`${l.id}-speaking`} />
        <p className="my-3 text-sm text-muted">Depois de gravar, ouça, escolha um ponto para melhorar e grave de novo.</p>
        <SelfRating context={`${l.id}-speaking`} />
      </Card>
      <span id="etapa-6" className="block scroll-mt-56" />
      <Card title="Concluir aula" icon={CircleCheck} tone="green">
        {done ? (
          <p className="text-success">✓ Aula concluída. Os chunks estão na fila de revisão.</p>
        ) : (
          <>
            <ul className="mb-3 text-sm">
              <li>{listened ? '✓' : '○'} Conferir as perguntas de listening</li>
              <li>{spoke ? '✓' : '○'} Gravar ou escrever a resposta de speaking</li>
            </ul>
            <button className="btn-primary" disabled={!listened || !spoke} onClick={() => update((st) => completeLesson(st, l.id, l.chunks.map((c) => c.id), l.title))}>
              Concluir aula
            </button>
          </>
        )}
      </Card>
    </div>
  );
}
