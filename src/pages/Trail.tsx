import { Link } from 'react-router-dom';
import { Map as MapIcon, Rocket, MessagesSquare, Sprout, Boxes } from 'lucide-react';
import { Card, PageHeader, Progress, Soon, type Tone } from '../components/ui';
import { dayTitle, MODULES, PHASES, WEEKS } from '../content/curriculum';
import { useStore } from '../lib/store';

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
            {WEEKS.filter((w) => w.phase === p.n).map((w) => {
              const completed = [1, 2, 3, 4, 5, 6].filter((d) => done(w.n, d)).length;
              return (
                <details key={w.n} open={w.n === 1} className="border-t border-line py-2">
                  <summary className="cursor-pointer font-medium">
                    Semana {w.n} · <span lang="en">{w.title}</span>{' '}
                    <span className="tag">{w.n !== 1 ? 'em breve' : completed === 6 ? 'concluída' : completed ? 'em andamento' : 'não iniciada'}</span>
                  </summary>
                  {w.n === 1 && <div className="my-2"><Progress value={completed} max={6} label="Progresso da semana 1" /></div>}
                  <ol className="mt-2 space-y-1 text-sm">
                    {[1, 2, 3, 4, 5, 6].map((d) => {
                      const to = link(w.n, d);
                      return (
                        <li key={d} className="flex flex-wrap items-center gap-2">
                          <span className="w-12 text-muted">Dia {d}</span>
                          {to ? <Link className="underline underline-offset-4" to={to}>{dayTitle(w, d)}</Link> : <span>{dayTitle(w, d)}</span>}
                          {done(w.n, d) && <span className="text-success">✓ concluído</span>}
                          {!to && <Soon />}
                        </li>
                      );
                    })}
                  </ol>
                </details>
              );
            })}
          </Card>
        ))}
        <Card title="Os 21 módulos" icon={Boxes}>
          <div className="table-wrap">
            <table>
              <thead><tr><th>Módulo</th><th>Tema</th><th>Aulas</th></tr></thead>
              <tbody>{MODULES.map(([id, name, lessons]) => <tr key={id}><td>{id}</td><td lang="en">{name}</td><td>{lessons}</td></tr>)}</tbody>
            </table>
          </div>
        </Card>
      </div>
    </>
  );
}
