import { motion } from 'motion/react';
import { NavLink, Link } from 'react-router-dom';
import {
  Bug, ChartColumn, ClipboardCheck, Headphones, LayoutDashboard, Layers, Map, Medal, Mic, PenLine, Puzzle, Repeat, Settings, Timer, type LucideIcon,
} from 'lucide-react';
import { useStore } from '../lib/store';
import { levelOf, XP_PER_LEVEL, xpOf } from '../lib/game';
import { play } from '../lib/sound';
import { dueItems } from './ReviewQueue';
import { Logo } from './Logo';

export const NAV: [string, [string, string, LucideIcon][]][] = [
  ['Início', [['/', 'Dashboard', LayoutDashboard], ['/trilha', 'Minha trilha', Map]]],
  ['Praticar', [['/sessao', 'Sessão diária', Timer], ['/speaking', 'Speaking Lab', Mic], ['/listening', 'Listening Lab', Headphones], ['/writing', 'Writing Lab', PenLine]]],
  ['Revisar', [['/chunks', 'Chunk Master', Layers], ['/revisao', 'Revisão', Repeat], ['/erros', 'Meus erros', Bug]]],
  ['Evoluir', [['/diagnostico', 'Diagnóstico', ClipboardCheck], ['/projetos', 'Projetos', Puzzle], ['/progresso', 'Progresso', ChartColumn], ['/conquistas', 'Conquistas', Medal]]],
];
export const CONFIG: [string, string, LucideIcon] = ['/configuracoes', 'Configurações', Settings];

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
    <Link to="/" className="group flex items-center gap-3 px-1" aria-label="DRE.dev English Lab, início">
      <Logo className="size-11 drop-shadow-[0_6px_14px_color-mix(in_srgb,var(--g1)_60%,transparent)] transition-transform group-hover:scale-110 group-hover:-rotate-6" />
      <span className="leading-tight">
        <strong className="block text-lg">DRE<span className="text-primary">.dev</span></strong>
        <span className="block text-[0.68rem] font-bold tracking-[0.18em] text-muted uppercase">English Lab</span>
      </span>
    </Link>
  );
}

function Item({ to, label, icon: Icon, badge }: { to: string; label: string; icon: LucideIcon; badge?: number }) {
  return (
    <li>
      <NavLink to={to} end={to === '/'} onClick={() => play('tap')} className="group relative block rounded-xl transition-colors hover:bg-g1/12">
        {({ isActive }) => (
          <>
            {isActive && (
              <motion.span layoutId="nav-active" aria-hidden="true" className="absolute inset-0 rounded-xl bg-linear-to-r from-g1/35 via-g1/15 to-transparent" transition={{ type: 'spring', stiffness: 420, damping: 34 }}>
                <span className="absolute inset-y-2 left-0 w-1 rounded-r bg-linear-to-b from-accent to-g1 shadow-[0_0_12px_var(--accent)]" />
              </motion.span>
            )}
            <span className={`relative flex items-center gap-3 px-3 py-1.5 text-sm transition-transform duration-200 group-hover:translate-x-1.5 ${isActive ? 'font-bold text-fg' : 'text-muted group-hover:text-fg'}`}>
              <Icon aria-hidden="true" className={`size-[1.15rem] transition-transform duration-300 group-hover:scale-125 group-hover:-rotate-12 group-hover:text-accent ${isActive ? 'text-accent' : ''}`} />
              {label}
              {!!badge && <span className="ml-auto rounded-full bg-pink/20 px-2 text-xs font-bold text-pink">{badge}</span>}
            </span>
          </>
        )}
      </NavLink>
    </li>
  );
}

export function SidebarContent() {
  const s = useStore();
  const due = dueItems(s).length;
  const xp = xpOf(s);
  const { level, into } = levelOf(xp);

  return (
    <div className="flex min-h-full flex-col gap-3">
      <Brand />
      <Link to="/conquistas" className="block rounded-2xl border border-line bg-surface/60 px-3 py-2 lift">
        <span className="flex justify-between text-sm font-bold"><span>Nível {level}</span><span className="text-warning">{xp} XP</span></span>
        <span className="mt-1.5 block h-1.5 overflow-hidden rounded-full bg-line" aria-hidden="true">
          <motion.span className="block h-full rounded-full bg-linear-to-r from-g1 to-accent" animate={{ width: `${(into / XP_PER_LEVEL) * 100}%` }} />
        </span>
      </Link>

      <nav aria-label="Navegação principal" className="flex flex-col gap-3">
        {NAV.map(([group, items]) => (
          <Group key={group} title={group}>
            {items.map(([to, label, icon]) => <Item key={to} to={to} label={label} icon={icon} badge={to === '/revisao' ? due : 0} />)}
          </Group>
        ))}
      </nav>
      <ul className="mt-auto border-t border-line pt-2"><Item to={CONFIG[0]} label={CONFIG[1]} icon={CONFIG[2]} /></ul>
      <p className="text-center text-[0.7rem] text-muted">Developed by <strong className="text-fg">André Souza</strong> · DRE.dev</p>
    </div>
  );
}
