import { motion } from 'motion/react';
import { NavLink, Link } from 'react-router-dom';
import {
  BookOpen, Bug, ChartColumn, ClipboardCheck, Headphones, LayoutDashboard, Layers, Map, Medal, Mic, PenLine, Puzzle, Repeat, Settings, Timer, type LucideIcon,
} from 'lucide-react';
import { PHASES, WEEKS } from '../content/curriculum';
import { useStore } from '../lib/store';
import { levelOf, XP_PER_LEVEL, xpOf } from '../lib/game';
import { play } from '../lib/sound';
import { dueItems } from './ReviewQueue';

export const NAV: [string, [string, string, LucideIcon][]][] = [
  ['Início', [['/', 'Dashboard', LayoutDashboard], ['/trilha', 'Minha trilha', Map]]],
  ['Praticar', [['/sessao', 'Sessão diária', Timer], ['/speaking', 'Speaking Lab', Mic], ['/listening', 'Listening Lab', Headphones], ['/writing', 'Writing Lab', PenLine]]],
  ['Fixar', [['/chunks', 'Chunk Master', Layers], ['/revisao', 'Revisão', Repeat], ['/erros', 'Meus erros', Bug]]],
  ['Avaliar', [['/diagnostico', 'Diagnóstico', ClipboardCheck], ['/projetos', 'Projetos', Puzzle]]],
  ['Meu espaço', [['/progresso', 'Progresso', ChartColumn], ['/conquistas', 'Conquistas', Medal], ['/configuracoes', 'Configurações', Settings]]],
];

const PHASE_COLOR = ['var(--success)', 'var(--accent)', 'var(--pink)'];

function Group({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="mb-1 flex items-center gap-2 px-2 text-[0.68rem] font-bold tracking-[0.14em] text-muted uppercase">
        {title}
        <span aria-hidden="true" className="h-px flex-1 bg-linear-to-r from-line to-transparent" />
      </p>
      <ul className="space-y-0.5">{children}</ul>
    </div>
  );
}

export function Brand() {
  return (
    <Link to="/" className="flex items-center gap-3 px-1" aria-label="DRE.dev English Lab, início">
      <span aria-hidden="true" className="grid size-11 place-items-center rounded-2xl bg-linear-to-br from-g1 to-accent text-lg font-black text-white shadow-lg shadow-g1/40">EL</span>
      <span className="leading-tight">
        <strong className="block text-lg">DRE<span className="text-primary">.dev</span></strong>
        <span className="block text-[0.68rem] font-bold tracking-[0.18em] text-muted uppercase">English Lab</span>
      </span>
    </Link>
  );
}

export function SidebarContent() {
  const s = useStore();
  const due = dueItems(s).length;
  const xp = xpOf(s);
  const { level, into } = levelOf(xp);

  return (
    <div className="flex min-h-full flex-col gap-4">
      <Brand />
      <Link to="/conquistas" className="rounded-2xl border border-line bg-surface/60 p-3 lift">
        <span className="flex justify-between text-sm font-bold"><span>Nível {level}</span><span className="text-warning">{xp} XP</span></span>
        <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
          <motion.span className="block h-full rounded-full bg-linear-to-r from-g1 to-accent" animate={{ width: `${(into / XP_PER_LEVEL) * 100}%` }} />
        </span>
      </Link>

      <nav aria-label="Navegação principal" className="flex flex-col gap-4">
        {NAV.map(([group, items], g) => (
          <div key={group} className="contents">
            <Group title={group}>
              {items.map(([to, label, Icon]) => (
                <li key={to}>
                  <NavLink to={to} end={to === '/'} onClick={() => play('tap')} className="group relative block rounded-xl">
                    {({ isActive }) => (
                      <>
                        {isActive && (
                          <motion.span layoutId="nav-active" aria-hidden="true" className="absolute inset-0 rounded-xl bg-linear-to-r from-g1/35 via-g1/15 to-transparent" transition={{ type: 'spring', stiffness: 420, damping: 34 }}>
                            <span className="absolute inset-y-2 left-0 w-1 rounded-r bg-linear-to-b from-accent to-g1 shadow-[0_0_12px_var(--accent)]" />
                          </motion.span>
                        )}
                        <span className={`relative flex items-center gap-3 px-3 py-2 text-sm transition-transform group-hover:translate-x-1 ${isActive ? 'font-bold text-fg' : 'text-muted group-hover:text-fg'}`}>
                          <Icon aria-hidden="true" className={`size-[1.15rem] ${isActive ? 'text-accent' : ''}`} />
                          {label}
                          {to === '/revisao' && due > 0 && <span className="ml-auto rounded-full bg-pink/20 px-2 text-xs font-bold text-pink">{due}</span>}
                        </span>
                      </>
                    )}
                  </NavLink>
                </li>
              ))}
            </Group>
            {g === 0 && (
              <Group title="Fases">
                {PHASES.map((p, i) => {
                  const total = WEEKS.filter((w) => w.phase === p.n).length * 6;
                  const done = Object.keys(s.lessons).filter((id) => WEEKS.find((w) => id.startsWith(`s${w.n}d`))?.phase === p.n).length;
                  return (
                    <li key={p.n}>
                      <Link to="/trilha" onClick={() => play('tap')} className="block rounded-xl px-3 py-1.5 text-sm text-muted hover:text-fg">
                        <span className="flex items-center gap-3">
                          <BookOpen aria-hidden="true" className="size-[1.15rem]" style={{ color: PHASE_COLOR[i] }} />
                          Fase {p.n}
                          <span className="ml-auto text-xs">{done}/{total}</span>
                        </span>
                        <span className="mt-1 ml-8 block h-1 overflow-hidden rounded-full bg-line/70" aria-hidden="true">
                          <span className="block h-full rounded-full" style={{ width: `${(done / total) * 100}%`, background: PHASE_COLOR[i] }} />
                        </span>
                      </Link>
                    </li>
                  );
                })}
              </Group>
            )}
          </div>
        ))}
      </nav>
      <p className="mt-auto pt-4 text-center text-xs text-muted">Developed by <strong className="block text-fg">André Souza</strong> DRE.dev</p>
    </div>
  );
}
