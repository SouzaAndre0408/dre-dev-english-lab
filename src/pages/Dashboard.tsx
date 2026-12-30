import type { CSSProperties } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'motion/react';
import { ArrowRight, BookOpen, ChartColumn, Check, ChevronRight, Flame, Layers, ListChecks, Map as MapIcon, Medal, Mic, Repeat, type LucideIcon } from 'lucide-react';
import { Card, IconBadge, Progress, Ring, TONES, type Tone } from '../components/ui';
import { BLOCK_LOOK } from '../components/look';
import { dueItems } from '../components/ReviewQueue';
import { dayTitle, WEEKS } from '../content/curriculum';
import { ALL_CHUNKS, LESSONS } from '../content/week1';
import { brDate, dayKey } from '../lib/dates';
import { blocksOf, doneMinutes, practiceDays } from '../lib/state';
import { ACHIEVEMENTS } from '../lib/game';
import { play } from '../lib/sound';
import { useStore } from '../lib/store';

function Stat({ icon, tone, value, total, label, to }: { icon: LucideIcon; tone: Tone; value: number; total: number; label: string; to: string }) {
  return (
    <Link to={to} onClick={() => play('tap')} className="group card lift block overflow-hidden p-4!" style={{ '--tone': TONES[tone] } as CSSProperties}>
      <span aria-hidden="true" className="accent-line absolute inset-x-0 top-0 h-1 transition-all group-hover:h-1.5" style={{ background: `linear-gradient(90deg, ${TONES[tone]}, transparent)` }} />
      <span className="mb-3 flex items-center gap-3">
        <span className="transition-transform duration-300 group-hover:scale-115 group-hover:-rotate-8"><IconBadge icon={icon} tone={tone} /></span>
        <span className="min-w-0 leading-tight">
          <strong className="text-2xl" style={{ color: TONES[tone] }}>{value}</strong><span className="text-muted">/{total}</span>
          <span className="block text-xs text-muted">{label}</span>
        </span>
      </span>
      <Progress value={value} max={total} label={label} color={TONES[tone]} />
    </Link>
  );
}

const DAY_LINK = ['/aula/s1d1', '/aula/s1d2', '/aula/s1d3', '/aula/s1d4', '/roleplay', '/avaliacao'];

export default function Dashboard() {
  const s = useStore();
  const today = s.sessions[dayKey()];
  const minutes = doneMinutes(today);
  const blocks = blocksOf(today?.mode ?? 'full');
  const goal = blocks.reduce((n, b) => n + b.minutes, 0);
  const current = blocks.find((b) => !today?.done[b.id]);
  const next = LESSONS.find((l) => !s.lessons[l.id]);
  const due = dueItems(s).length;
  const practiced = practiceDays(s);
  const week = Array.from({ length: 7 }, (_, i) => dayKey(i - 6));
  const perDay = week.map((d) => doneMinutes(s.sessions[d]));
  const started = today && (minutes > 0 || Object.keys(today.seconds).length > 0 || today.running);
  const learned = ALL_CHUNKS.filter((c) => s.cards[c.id]).length;
  const nextDay = DAY_LINK.findIndex((_, i) => !s.lessons[`s1d${i + 1}`]);

  return (
    <div className="stagger space-y-4">
      <section className="hero card grid-texture flex flex-wrap items-center justify-between gap-6 overflow-hidden border-g1/40! p-6! md:p-8!">
        <motion.span aria-hidden="true" className="absolute -top-24 right-10 -z-10 size-72 rounded-full bg-g1/30 blur-3xl" animate={{ x: [0, -60, 0], y: [0, 30, 0] }} transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }} />
        <motion.span aria-hidden="true" className="absolute -bottom-28 left-1/4 -z-10 size-64 rounded-full bg-accent/20 blur-3xl" animate={{ x: [0, 70, 0], y: [0, -20, 0] }} transition={{ duration: 15, repeat: Infinity, ease: 'easeInOut' }} />
        <div className="min-w-0 flex-1 basis-72">
          <p className="font-bold text-accent">{s.prefs.name ? `Olá, ${s.prefs.name}!` : <Link to="/configuracoes" className="hover:underline">Olá! Como posso te chamar?</Link>}</p>
          <h1 className="text-gradient my-2 text-3xl leading-tight font-extrabold md:text-4xl">Fale um pouco de inglês,<br className="max-sm:hidden" /> todos os dias.</h1>
          <p className="mb-5 text-muted">{next ? <>Próxima aula: <strong className="text-fg" lang="en">{next.title}</strong></> : 'Aulas publicadas concluídas. Faça o roleplay e a avaliação.'}</p>
          <div className="flex flex-wrap gap-3">
            <Link to="/sessao" onClick={() => play('tap')} className="btn-primary px-6! py-3! text-base!">
              {minutes >= goal ? 'Ver sessão concluída' : started ? 'Continuar sessão' : 'Começar sessão'} <ArrowRight className="size-5" />
            </Link>
            {next && <Link to={`/aula/${next.id}`} className="btn py-3!"><BookOpen className="size-4" /> Abrir aula</Link>}
            {!s.activity.length && <Link to="/diagnostico" className="btn py-3!"><ListChecks className="size-4" /> Fazer diagnóstico</Link>}
          </div>
        </div>
        <div className="transition-transform duration-500 hover:scale-105 max-sm:hidden">
          <Ring value={minutes} max={goal} size={176} label={`${minutes} de ${goal} minutos hoje`}>
            <strong className="block text-4xl font-extrabold">{minutes}</strong>
            <span className="text-xs text-muted">de {goal} min hoje</span>
          </Ring>
        </div>
      </section>

      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        <Stat icon={BookOpen} tone="blue" value={LESSONS.filter((l) => s.lessons[l.id]).length} total={LESSONS.length} label="aulas concluídas" to="/trilha" />
        <Stat icon={Layers} tone="violet" value={learned} total={ALL_CHUNKS.length} label="chunks em estudo" to="/chunks" />
        <Stat icon={Flame} tone="green" value={Math.min(6, week.filter((d) => practiced.has(d)).length)} total={6} label="dias nesta semana" to="/progresso" />
        <Stat icon={Medal} tone="amber" value={ACHIEVEMENTS.filter((a) => a.done(s)).length} total={ACHIEVEMENTS.length} label="conquistas" to="/conquistas" />
      </div>

      <div className="grid items-start gap-4 lg:grid-cols-5">
        <Card title="Plano de hoje" icon={ListChecks} className="lg:col-span-3">
          <ol className="space-y-2">
            {blocks.map((b) => {
              const [icon, tone] = BLOCK_LOOK[b.id];
              const done = !!today?.done[b.id];
              const now = current?.id === b.id;
              return (
                <li key={b.id}>
                  <Link to="/sessao" onClick={() => play('tap')} style={{ borderColor: `color-mix(in srgb, ${TONES[tone]} ${now ? 100 : 35}%, var(--line))`, background: `color-mix(in srgb, ${TONES[tone]} ${now ? 18 : 6}%, transparent)` }} className="group lift flex items-center gap-3 rounded-2xl border p-2.5">
                    <IconBadge icon={done ? Check : icon} tone={done ? 'green' : tone} />
                    <span className="min-w-0 leading-tight">
                      <strong className={`block text-sm ${done ? 'text-muted line-through' : ''}`}>{b.title}</strong>
                      <span className="text-xs text-muted">{b.minutes} min{done ? ' · feito' : ''}</span>
                    </span>
                    <span className="ml-auto flex items-center gap-2">
                      {now && <span className="tag border-g1! text-fg!">agora</span>}
                      <ChevronRight aria-hidden="true" className="size-4 text-muted transition-transform group-hover:translate-x-1.5 group-hover:text-accent" />
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </Card>
        <div className="space-y-4 lg:col-span-2">
          <Card title="Desafio de speaking" icon={Mic} tone="pink">
            <p className="mb-4 text-lg font-medium" lang="en">“{(next ?? LESSONS[0]).speaking[0]}”</p>
            <Link to="/speaking" className="btn-primary w-full"><Mic className="size-4" /> Praticar agora</Link>
          </Card>
          <Card title="Para revisar" icon={Repeat} tone="green">
            {due ? (
              <>
                <p className="mb-3"><strong className="text-3xl text-success">{due}</strong> item(ns) esperando você.</p>
                <Link to="/revisao" className="btn-primary w-full">Revisar agora</Link>
              </>
            ) : <p className="text-muted">Revisões em dia. 🎉</p>}
          </Card>
        </div>
      </div>

      <Card title="Sua semana 1" icon={MapIcon}>
        <ol className="grid grid-cols-2 gap-2 sm:grid-cols-3 lg:grid-cols-6">
          {DAY_LINK.map((to, i) => {
            const done = !!s.lessons[`s1d${i + 1}`];
            return (
              <li key={to}>
                <Link to={to} onClick={() => play('tap')} className={`group lift flex h-full flex-col items-center gap-2 rounded-2xl border p-3 text-center ${i === nextDay ? 'border-g1 bg-g1/15' : 'border-line bg-bg/40'}`}>
                  <span className={`grid size-10 place-items-center rounded-full font-bold transition-transform duration-300 group-hover:scale-115 group-hover:rotate-12 ${done ? 'bg-success/20 text-success' : i === nextDay ? 'bg-linear-to-br from-(--btn1) to-(--btn2) text-on-primary' : 'bg-line/70 text-muted'}`}>
                    {done ? <Check className="size-5" aria-label="concluído" /> : i + 1}
                  </span>
                  <span className="text-xs leading-tight font-semibold" lang="en">{dayTitle(WEEKS[0], i + 1)}</span>
                </Link>
              </li>
            );
          })}
        </ol>
      </Card>

      <div className="grid gap-4 md:grid-cols-2">
        <Card title="Seu ritmo" icon={ChartColumn}>
          <div className="flex h-36 items-end gap-2" role="img" aria-label={`Minutos nos últimos 7 dias: ${perDay.join(', ')}`}>
            {perDay.map((m, i) => (
              <div key={week[i]} title={`${brDate(week[i])}: ${m} min`} className="group flex h-full flex-1 flex-col items-center justify-end gap-1">
                <span className={`text-xs font-bold ${m ? '' : 'opacity-0 group-hover:opacity-100'}`}>{m}</span>
                <motion.span className={`w-full max-w-8 rounded-t-lg transition-[filter] group-hover:brightness-150 ${m ? 'bg-linear-to-t from-g1 to-accent shadow-[0_0_16px_-4px_var(--g1)]' : 'bg-line/60'}`} initial={{ height: 0 }} animate={{ height: m ? `${Math.min(75, (m / 60) * 75)}%` : 4 }} transition={{ delay: i * 0.06 }} />
                <span className="text-[0.68rem] text-muted group-hover:text-fg">{week[i].slice(8)}/{week[i].slice(5, 7)}</span>
              </div>
            ))}
          </div>
        </Card>
        <Card title="Atividade recente" icon={BookOpen}>
          {s.activity.length ? (
            <ul className="space-y-1 text-sm">
              {s.activity.slice(0, 5).map((a, i) => <li key={i} className="flex gap-2 rounded-lg px-2 py-1 transition-colors hover:bg-g1/15"><span className="text-muted">{brDate(a.date).slice(0, 5)}</span><span>{a.text}</span></li>)}
            </ul>
          ) : <p className="text-muted">Nada registrado ainda.</p>}
        </Card>
      </div>
    </div>
  );
}
