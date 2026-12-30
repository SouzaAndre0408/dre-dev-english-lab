import { Link } from 'react-router-dom';
import { Card, PageHeader, Progress } from '../components/ui';
import { dueItems } from '../components/ReviewQueue';
import { LESSONS } from '../content/week1';
import { brDate, dayKey } from '../lib/dates';
import { blocksOf, doneMinutes } from '../lib/state';
import { useStore } from '../lib/store';

export default function Dashboard() {
  const s = useStore();
  const today = s.sessions[dayKey()];
  const minutes = doneMinutes(today);
  const goal = blocksOf(today?.mode ?? 'full').reduce((n, b) => n + b.minutes, 0);
  const next = LESSONS.find((l) => !s.lessons[l.id]);
  const due = dueItems(s).length;
  const week = Array.from({ length: 7 }, (_, i) => dayKey(-i));
  const weekMinutes = week.reduce((n, d) => n + doneMinutes(s.sessions[d]), 0);
  const weekSessions = week.filter((d) => doneMinutes(s.sessions[d]) > 0).length;
  const started = today && (minutes > 0 || Object.keys(today.seconds).length > 0 || today.running);
  const first = !s.activity.length;

  return (
    <>
      <PageHeader title={s.prefs.name ? `Olá, ${s.prefs.name}` : 'Olá'} subtitle="Vamos praticar inglês hoje?" />
      <div className="space-y-4">
        <Card title="Sessão de hoje">
          <p className="mb-2 text-sm text-muted">{minutes} / {goal} min{today?.mode === 'short' ? ' · sessão reduzida' : ''}</p>
          <Progress value={minutes} max={goal} label="Progresso da sessão de hoje" />
          <Link to="/sessao" className="btn-primary mt-4">{minutes >= goal ? 'Ver sessão concluída' : started ? 'Continuar sessão' : 'Começar sessão'}</Link>
        </Card>
        {first && (
          <Card title="Primeiro acesso">
            <p className="mb-3 text-muted">Faça o diagnóstico para registrar de onde você está saindo. Pode ser em partes.</p>
            <Link to="/diagnostico" className="btn">Fazer diagnóstico</Link>
          </Card>
        )}
        <div className="grid gap-4 md:grid-cols-2">
          <Card title="Próxima aula">
            {next ? (
              <>
                <p className="mb-3">Semana 1, dia {next.day}: <span lang="en">{next.title}</span></p>
                <Link to={`/aula/${next.id}`} className="btn">Continuar aula</Link>
              </>
            ) : (
              <p className="text-muted">Você concluiu as aulas publicadas. Faça o roleplay e a avaliação da semana na Trilha.</p>
            )}
          </Card>
          <Card title="Desafio de speaking">
            <p className="mb-3" lang="en">{(next ?? LESSONS[0]).speaking[0]}</p>
            <Link to="/speaking" className="btn">Praticar</Link>
          </Card>
          <Card title="Para revisar">
            {due ? (
              <>
                <p className="mb-3">{due} item(ns) na fila de hoje.</p>
                <Link to="/revisao" className="btn">Revisar agora</Link>
              </>
            ) : (
              <p className="text-muted">Revisões em dia.</p>
            )}
          </Card>
          <Card title="Últimos 7 dias">
            <p>{weekMinutes} min concluídos</p>
            <p className="text-muted">{weekSessions} dia(s) com prática</p>
          </Card>
        </div>
        <Card title="Atividade recente">
          {s.activity.length ? (
            <ul className="text-sm">
              {s.activity.slice(0, 6).map((a, i) => <li key={i}><span className="text-muted">{brDate(a.date)}</span> · {a.text}</li>)}
            </ul>
          ) : (
            <p className="text-muted">Nada registrado ainda.</p>
          )}
        </Card>
      </div>
    </>
  );
}
