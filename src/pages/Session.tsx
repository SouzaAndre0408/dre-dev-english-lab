import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { Headphones, Layers, Mic, PartyPopper, PenLine, Repeat, Timer, type LucideIcon } from 'lucide-react';
import { Card, PageHeader, Progress, TONES, type Tone } from '../components/ui';
import { play } from '../lib/sound';
import { ChunkList } from '../components/ChunkList';
import { Listening, Practice, SelfRating } from '../components/exercises';
import { Recorder } from '../components/Recorder';
import { ReviewQueue } from '../components/ReviewQueue';
import { LESSONS, ROLEPLAY, type Lesson } from '../content/week1';
import { dayKey } from '../lib/dates';
import { addActivity, blocksOf, doneMinutes, spentSeconds, stopTimer, type BlockId, type DaySession } from '../lib/state';
import { update, useStore } from '../lib/store';

const LOOK: Record<BlockId, [LucideIcon, Tone]> = {
  chunks: [Layers, 'violet'], listening: [Headphones, 'cyan'], speaking: [Mic, 'pink'], grammar: [PenLine, 'amber'], review: [Repeat, 'green'],
};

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
  const [icon, tone] = LOOK[block.id];
  const spent = spentSeconds({ ...day, seconds: { [block.id]: day.seconds[block.id] }, running: day.running?.block === block.id ? day.running : null });

  function complete() {
    play('ok');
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
      <PageHeader title="Sessão diária" subtitle={`Aula base: ${lesson.title}`} icon={Timer} />
      <div className="space-y-4">
        <Card>
          <p className="mb-2 text-sm text-muted">{minutes} / {goal} min concluídos · tempo cronometrado {mmss(spentSeconds(day))}</p>
          <Progress value={minutes} max={goal} label="Progresso da sessão" />
          {!touched && (
            <button className="btn mt-3" onClick={() => { save((d) => ({ ...d, mode: d.mode === 'full' ? 'short' : 'full' })); setCurrent('chunks'); }}>
              {day.mode === 'full' ? 'Hoje tenho pouco tempo (20 min)' : 'Voltar à sessão de 60 min'}
            </button>
          )}
          <ol className="mt-4 grid grid-cols-2 gap-2 md:grid-cols-5">
            {blocks.map((b, i) => (
              <li key={b.id}>
                <button
                  className="lift flex h-full w-full cursor-pointer flex-col gap-1 rounded-2xl border-2 p-3 text-left"
                  style={{ borderColor: b.id === block.id ? TONES[LOOK[b.id][1]] : 'var(--line)', background: b.id === block.id ? `color-mix(in srgb, ${TONES[LOOK[b.id][1]]} 16%, transparent)` : undefined }}
                  aria-current={b.id === block.id ? 'step' : undefined}
                  onClick={() => { play('tap'); setCurrent(b.id); }}
                >
                  <span className="flex items-center justify-between" style={{ color: TONES[LOOK[b.id][1]] }}>
                    {(() => { const I = LOOK[b.id][0]; return <I aria-hidden="true" className="size-5" />; })()}
                    <span className="text-xs font-bold">{day.done[b.id] ? '✓ feito' : i + 1}</span>
                  </span>
                  <span className="text-sm leading-tight font-semibold">{b.title}</span>
                  <span className="text-xs text-muted">{b.minutes} min</span>
                </button>
              </li>
            ))}
          </ol>
        </Card>
        {minutes >= goal && (
          <Card title="Sessão concluída" icon={PartyPopper} tone="green">
            <p className="mb-3">Você praticou os {blocks.length} blocos de hoje. {day.mode === 'short' && 'A sessão reduzida não conta como a meta de 60 minutos.'}</p>
            <p className="mb-3 text-muted">
              {s.lessons[lesson.id] ? 'Na próxima, siga para a aula seguinte.' : 'Se ainda não concluiu a aula base, faça isso para mandar os chunks à revisão.'}
            </p>
            <Link className="btn" to={`/aula/${lesson.id}`}>Abrir a aula</Link>
          </Card>
        )}
        <Card key={block.id} title={block.title} icon={icon} tone={tone}>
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
