import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Card, PageHeader, Progress } from '../components/ui';
import { ChunkList } from '../components/ChunkList';
import { Listening, Practice, SelfRating } from '../components/exercises';
import { Recorder } from '../components/Recorder';
import { ReviewQueue } from '../components/ReviewQueue';
import { LESSONS, ROLEPLAY, type Lesson } from '../content/week1';
import { dayKey } from '../lib/dates';
import { addActivity, blocksOf, doneMinutes, spentSeconds, stopTimer, type BlockId, type DaySession } from '../lib/state';
import { update, useStore } from '../lib/store';

const mmss = (n: number) => `${Math.floor(n / 60)}:${String(n % 60).padStart(2, '0')}`;

function Content({ block, lesson }: { block: BlockId; lesson: Lesson }) {
  if (block === 'chunks') return <ChunkList chunks={lesson.chunks} />;
  if (block === 'listening') return <Listening key={lesson.id} id={lesson.id} dialogue={lesson.dialogue} questions={lesson.questions} />;
  if (block === 'speaking')
    return (
      <div className="space-y-3">
        <p lang="en">{lesson.speaking[0]}</p>
        <Recorder context={`${lesson.id}-speaking`} />
        <details>
          <summary className="cursor-pointer">Perguntas de roleplay</summary>
          <ol className="ml-5 list-decimal" lang="en">{ROLEPLAY.map((q) => <li key={q}>{q}</li>)}</ol>
        </details>
        <SelfRating context={`${lesson.id}-speaking`} />
      </div>
    );
  if (block === 'grammar') return <div className="space-y-3"><p>{lesson.focus}</p><Practice key={lesson.id} {...lesson.practice} /></div>;
  return <ReviewQueue />;
}

export default function Session() {
  const s = useStore();
  const date = dayKey();
  const next = LESSONS.find((l) => !s.lessons[l.id]) ?? LESSONS[LESSONS.length - 1];
  const day: DaySession = s.sessions[date] ?? { mode: 'full', lesson: next.id, done: {}, seconds: {}, running: null };
  const blocks = blocksOf(day.mode);
  const lesson = LESSONS.find((l) => l.id === day.lesson) ?? next;
  const [current, setCurrent] = useState<BlockId>(() => day.running?.block ?? blocks.find((b) => !day.done[b.id])?.id ?? blocks[0].id);
  const block = blocks.find((b) => b.id === current) ?? blocks[0];
  const [, tick] = useState(0);

  useEffect(() => {
    if (!day.running) return;
    const t = setInterval(() => tick((n) => n + 1), 1000);
    return () => clearInterval(t);
  }, [day.running]);

  const save = (fn: (d: DaySession) => DaySession) =>
    update((st) => ({ ...st, sessions: { ...st.sessions, [date]: fn(st.sessions[date] ?? day) } }));

  const touched = Object.keys(day.done).length > 0 || Object.keys(day.seconds).length > 0 || !!day.running;
  const goal = blocks.reduce((n, b) => n + b.minutes, 0);
  const minutes = doneMinutes(day);
  const spent = spentSeconds({ ...day, seconds: { [block.id]: day.seconds[block.id] }, running: day.running?.block === block.id ? day.running : null });

  function complete() {
    update((st) => {
      const d = stopTimer(st.sessions[date] ?? day);
      if (d.done[block.id]) return st;
      return addActivity({ ...st, sessions: { ...st.sessions, [date]: { ...d, done: { ...d.done, [block.id]: true } } } }, `Bloco concluído: ${block.title}`);
    });
    const after = blocks.find((b) => b.id !== block.id && !day.done[b.id]);
    if (after) {
      setCurrent(after.id);
      window.scrollTo({ top: 0 });
    }
  }

  return (
    <>
      <PageHeader title="Sessão diária" subtitle={`Aula base: ${lesson.title}`} />
      <div className="space-y-4">
        <Card>
          <p className="mb-2 text-sm text-muted">{minutes} / {goal} min concluídos · tempo cronometrado {mmss(spentSeconds(day))}</p>
          <Progress value={minutes} max={goal} label="Progresso da sessão" />
          {!touched && (
            <button className="btn mt-3" onClick={() => { save((d) => ({ ...d, mode: d.mode === 'full' ? 'short' : 'full' })); setCurrent('chunks'); }}>
              {day.mode === 'full' ? 'Hoje tenho pouco tempo (20 min)' : 'Voltar à sessão de 60 min'}
            </button>
          )}
          <ol className="mt-4 flex flex-wrap gap-2">
            {blocks.map((b, i) => (
              <li key={b.id}>
                <button className={b.id === block.id ? 'btn-primary' : 'btn'} aria-current={b.id === block.id ? 'step' : undefined} onClick={() => setCurrent(b.id)}>
                  {day.done[b.id] ? '✓' : i + 1} {b.title} · {b.minutes} min
                </button>
              </li>
            ))}
          </ol>
        </Card>
        {minutes >= goal && (
          <Card title="Sessão concluída">
            <p className="mb-3">Você praticou os {blocks.length} blocos de hoje. {day.mode === 'short' && 'A sessão reduzida não conta como a meta de 60 minutos.'}</p>
            <p className="mb-3 text-muted">
              {s.lessons[lesson.id] ? 'Na próxima, siga para a aula seguinte.' : 'Se ainda não concluiu a aula base, faça isso para mandar os chunks à revisão.'}
            </p>
            <Link className="btn" to={`/aula/${lesson.id}`}>Abrir a aula</Link>
          </Card>
        )}
        <Card title={block.title}>
          <div className="mb-4 flex flex-wrap items-center gap-2">
            {day.running?.block === block.id ? (
              <button className="btn" onClick={() => save(stopTimer)}>Pausar cronômetro</button>
            ) : (
              <button className="btn" onClick={() => save((d) => ({ ...stopTimer(d), running: { block: block.id, since: Date.now() } }))}>Iniciar cronômetro</button>
            )}
            <span className="tabular-nums text-sm text-muted">{mmss(spent)} de {block.minutes}:00</span>
          </div>
          <Content block={block.id} lesson={lesson} />
          <button className="btn-primary mt-5" disabled={!!day.done[block.id]} onClick={complete}>
            {day.done[block.id] ? '✓ Bloco concluído' : 'Concluir este bloco'}
          </button>
        </Card>
      </div>
    </>
  );
}
