import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, ChartColumn, Flame, Layers, Medal, Mic, Repeat, type LucideIcon } from 'lucide-react';
import { Card, IconBadge, Progress, Ring, TONES, type Tone } from '../components/ui';
import { dueItems } from '../components/ReviewQueue';
import { ALL_CHUNKS, LESSONS } from '../content/week1';
import { brDate, dayKey } from '../lib/dates';
import { blocksOf, doneMinutes } from '../lib/state';
import { ACHIEVEMENTS } from '../lib/game';
import { useStore } from '../lib/store';

function Stat({ icon, tone, value, total, label, to }: { icon: LucideIcon; tone: Tone; value: number; total: number; label: string; to: string }) {
  return (
    <Link to={to} className="card lift relative block overflow-hidden p-4!">
      <span aria-hidden="true" className="absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, ${TONES[tone]}, transparent)` }} />
      <span className="mb-3 flex items-center gap-3">
        <IconBadge icon={icon} tone={tone} />
        <span className="min-w-0 leading-tight">
          <strong className="text-xl" style={{ color: TONES[tone] }}>{value}</strong><span className="text-muted">/{total}</span>
          <span className="block text-xs text-muted">{label}</span>
        </span>
      </span>
      <Progress value={value} max={total} label={label} color={TONES[tone]} />
    </Link>
  );
}

export default function Dashboard() {
  const s = useStore();
  const today = s.sessions[dayKey()];
  const minutes = doneMinutes(today);
  const goal = blocksOf(today?.mode ?? 'full').reduce((n, b) => n + b.minutes, 0);
  const next = LESSONS.find((l) => !s.lessons[l.id]);
  const due = dueItems(s).length;
  const week = Array.from({ length: 7 }, (_, i) => dayKey(i - 6));
  const perDay = week.map((d) => doneMinutes(s.sessions[d]));
  const started = today && (minutes > 0 || Object.keys(today.seconds).length > 0 || today.running);
  const learned = ALL_CHUNKS.filter((c) => s.cards[c.id]).length;

  return (
    <div className="stagger space-y-4">
      <section className="card grid-texture relative flex flex-wrap items-center justify-between gap-6 overflow-hidden border-g1/40! p-6! md:p-8!">
        <motion.span aria-hidden="true" className="absolute -top-24 right-10 size-72 rounded-full bg-g1/25 blur-3xl" animate={{ x: [0, -60, 0], y: [0, 30, 0] }} transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }} />
        <div className="relative min-w-0 flex-1 basis-72">
          <p className="font-bold text-accent">{s.prefs.name ? `Olá, ${s.prefs.name}!` : 'Olá!'}</p>
          <h1 className="my-2 text-3xl leading-tight font-extrabold md:text-4xl">Fale um pouco de inglês,<br className="max-sm:hidden" /> todos os dias.</h1>
          <p className="mb-4 text-muted">{next ? <>Próxima aula: <strong className="text-fg" lang="en">{next.title}</strong></> : 'Aulas publicadas concluídas. Faça o roleplay e a avaliação.'}</p>
          <div className="flex flex-wrap gap-2">
            <Link to="/sessao" className="btn-primary px-6! py-3!">
              {minutes >= goal ? 'Ver sessão concluída' : started ? 'Continuar sessão' : 'Começar sessão'} <ArrowRight className="size-4" />
            </Link>
            {!s.activity.length && <Link to="/diagnostico" className="btn py-3!">Fazer diagnóstico</Link>}
          </div>
        </div>
        <div className="relative max-sm:mx-auto">
          <Ring value={minutes} max={goal} size={176} label={`${minutes} de ${goal} minutos hoje`}>
            <strong className="block text-4xl font-extrabold">{minutes}</strong>
            <span className="text-xs text-muted">de {goal} min hoje</span>
          </Ring>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat icon={BookOpen} tone="cyan" value={LESSONS.filter((l) => s.lessons[l.id]).length} total={LESSONS.length} label="aulas concluídas" to="/trilha" />
        <Stat icon={Layers} tone="violet" value={learned} total={ALL_CHUNKS.length} label="chunks em estudo" to="/chunks" />
        <Stat icon={Flame} tone="pink" value={perDay.filter(Boolean).length} total={6} label="dias nesta semana" to="/progresso" />
        <Stat icon={Medal} tone="amber" value={ACHIEVEMENTS.filter((a) => a.done(s)).length} total={ACHIEVEMENTS.length} label="conquistas" to="/conquistas" />
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <Card title="Seu ritmo" icon={ChartColumn} tone="cyan">
          <div className="flex h-36 items-end gap-2" role="img" aria-label={`Minutos nos últimos 7 dias: ${perDay.join(', ')}`}>
            {perDay.map((m, i) => (
              <div key={week[i]} className="flex h-full flex-1 flex-col items-center justify-end gap-1">
                <span className="text-xs font-bold">{m || ''}</span>
                <motion.span className={`w-full max-w-8 rounded-t-lg ${m ? 'bg-linear-to-t from-g1 to-accent' : 'bg-line/60'}`} initial={{ height: 0 }} animate={{ height: m ? `${Math.min(75, (m / 60) * 75)}%` : 4 }} transition={{ delay: i * 0.06 }} />
                <span className="text-[0.68rem] text-muted">{week[i].slice(8)}/{week[i].slice(5, 7)}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Desafio de speaking" icon={Mic} tone="pink">
          <p className="mb-4 text-lg font-medium" lang="en">“{(next ?? LESSONS[0]).speaking[0]}”</p>
          <Link to="/speaking" className="btn"><Mic className="size-4" /> Praticar agora</Link>
        </Card>
        <Card title="Para revisar" icon={Repeat} tone="green">
          {due ? (
            <>
              <p className="mb-3"><strong className="text-3xl text-success">{due}</strong> item(ns) esperando você.</p>
              <Link to="/revisao" className="btn-primary">Revisar agora</Link>
            </>
          ) : <p className="text-muted">Revisões em dia. 🎉</p>}
        </Card>
        <Card title="Atividade recente" icon={BookOpen}>
          {s.activity.length ? (
            <ul className="space-y-1 text-sm">
              {s.activity.slice(0, 5).map((a, i) => <li key={i} className="flex gap-2"><span className="text-muted">{brDate(a.date).slice(0, 5)}</span><span>{a.text}</span></li>)}
            </ul>
          ) : <p className="text-muted">Nada registrado ainda.</p>}
        </Card>
      </div>
    </div>
  );
}
