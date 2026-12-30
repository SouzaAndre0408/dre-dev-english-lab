import { Link, useParams } from 'react-router-dom';
import { BookOpen, CircleCheck, Headphones, Layers, Lightbulb, MessageCircleQuestion, Mic, PenLine } from 'lucide-react';
import { Card, PageHeader, Progress } from '../components/ui';
import { ChunkList } from '../components/ChunkList';
import { Listening, Practice, SelfRating } from '../components/exercises';
import { Recorder } from '../components/Recorder';
import { LESSONS } from '../content/week1';
import { completeLesson } from '../lib/state';
import { update, useStore } from '../lib/store';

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
      <Progress value={Number(listened) + Number(spoke) + Number(done)} max={3} label="Andamento da aula" />
      <Card title="1. Warm-up" icon={MessageCircleQuestion} tone="amber"><p className="text-xl font-semibold" lang="en">{l.warmup}</p><p className="text-sm text-muted">Responda em voz alta antes de seguir.</p></Card>
      <Card title="2. Useful chunks" icon={Layers}><ChunkList chunks={l.chunks} /></Card>
      <Card title="3. Listening" icon={Headphones} tone="cyan"><Listening id={l.id} dialogue={l.dialogue} questions={l.questions} /></Card>
      <Card title="4. Language focus" icon={Lightbulb} tone="amber"><p className="rounded-xl border-l-4 border-warning bg-warning/10 p-3 font-medium">{l.focus}</p></Card>
      <Card title="5. Guided practice" icon={PenLine} tone="green"><Practice {...l.practice} /></Card>
      <Card title="6. Speaking challenge" icon={Mic} tone="pink">
        <p className="mb-3" lang="en">{l.speaking[0]}</p>
        <Recorder context={`${l.id}-speaking`} />
        <p className="my-3 text-sm text-muted">Depois de gravar, ouça, escolha um ponto para melhorar e grave de novo.</p>
        <SelfRating context={`${l.id}-speaking`} />
      </Card>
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
