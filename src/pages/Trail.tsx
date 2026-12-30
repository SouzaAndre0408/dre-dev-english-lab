import { Link } from 'react-router-dom';
import { Map as MapIcon, Rocket, MessagesSquare, Sprout, Boxes } from 'lucide-react';
import { Card, PageHeader, Progress, type Tone } from '../components/ui';
import { dayTitle, MODULES, PHASES, WEEKS } from '../content/curriculum';
import { useStore } from '../lib/store';
import { play } from '../lib/sound';

const LOOK = [[Sprout, 'green'], [MessagesSquare, 'cyan'], [Rocket, 'pink']] as const;

export default function Trail() {
  const s = useStore();
  const link = (week: number, day: number) => (week === 1 ? (day <= 4 ? `/aula/s1d${day}` : day === 5 ? '/roleplay' : '/avaliacao') : null);
  const done = (week: number, day: number) => week === 1 && !!s.lessons[`s1d${day}`];

  return (
    <>
      <PageHeader title="Minha trilha" subtitle="12 semanas, 72 dias. Por enquanto a Semana 1 está publicada." icon={MapIcon} />
      <div className="stagger space-y-4">
        {PHASES.map((p) => (
          <Card key={p.n} title={`Fase ${p.n} — ${p.title}`} icon={LOOK[p.n - 1][0]} tone={LOOK[p.n - 1][1] as Tone}>
            <p className="mb-3 text-muted">{p.goal}</p>
            <div className="space-y-3">
              {WEEKS.filter((w) => w.phase === p.n).map((w) => {
                const completed = [1, 2, 3, 4, 5, 6].filter((d) => done(w.n, d)).length;
                const open = w.n === 1;
                return (
                  <details key={w.n} open={open} className="rounded-2xl border border-line bg-bg/40 p-3 transition-colors hover:border-g1">
                    <summary className="cursor-pointer font-semibold">
                      Semana {w.n} · <span lang="en">{w.title}</span>{' '}
                      <span className="tag">{!open ? 'em breve' : completed === 6 ? 'concluída' : completed ? 'em andamento' : 'não iniciada'}</span>
                    </summary>
                    {open && <div className="mt-3"><Progress value={completed} max={6} label="Progresso da semana 1" /></div>}
                    <ol className="mt-3 grid gap-2 sm:grid-cols-2 lg:grid-cols-3">
                      {[1, 2, 3, 4, 5, 6].map((d) => {
                        const to = link(w.n, d);
                        const body = (
                          <>
                            <span className={`grid size-8 shrink-0 place-items-center rounded-full text-sm font-bold ${done(w.n, d) ? 'bg-success/20 text-success' : 'bg-line/70 text-muted'}`}>{done(w.n, d) ? '✓' : d}</span>
                            <span className="min-w-0 text-sm leading-tight font-semibold" lang="en">{dayTitle(w, d)}{done(w.n, d) && <span className="sr-only"> (concluído)</span>}</span>
                          </>
                        );
                        return (
                          <li key={d}>
                            {to ? (
                              <Link to={to} onClick={() => play('tap')} className="lift flex h-full items-center gap-3 rounded-xl border border-line bg-surface p-3">{body}</Link>
                            ) : (
                              <span className="flex h-full items-center gap-3 rounded-xl border border-dashed border-line p-3 text-muted">{body}</span>
                            )}
                          </li>
                        );
                      })}
                    </ol>
                  </details>
                );
              })}
            </div>
          </Card>
        ))}
        <Card title="Os 21 módulos" icon={Boxes}>
          <details>
            <summary className="cursor-pointer font-medium">Ver todos os módulos</summary>
            <div className="table-wrap mt-3">
              <table>
                <thead><tr><th>Módulo</th><th>Tema</th><th>Aulas</th></tr></thead>
                <tbody>{MODULES.map(([id, name, lessons]) => <tr key={id}><td>{id}</td><td lang="en">{name}</td><td>{lessons}</td></tr>)}</tbody>
              </table>
            </div>
          </details>
        </Card>
      </div>
    </>
  );
}
