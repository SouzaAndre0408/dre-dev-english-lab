import { useEffect, useRef, useState } from 'react';
import { Route, Routes, useLocation, Link } from 'react-router-dom';
import { AnimatePresence, motion, MotionConfig } from 'motion/react';
import { Menu, Palette, Volume2, VolumeX, X } from 'lucide-react';
import { update, useReady, useStorageError, useStore } from './lib/store';
import { resolveTheme } from './lib/themes';
import { play, setSoundEnabled } from './lib/sound';
import { setMotionForced, systemReducesMotion } from './lib/motion';
import { CONFIG, NAV, SidebarContent } from './components/Sidebar';
import { ThemePicker } from './components/ThemePicker';
import { Search } from './components/Search';
import { Celebrations } from './components/Celebrations';
import { IconBadge, Ring } from './components/ui';
import { blocksOf, doneMinutes } from './lib/state';
import { dayKey } from './lib/dates';
import Dashboard from './pages/Dashboard';
import Trail from './pages/Trail';
import LessonPage from './pages/Lesson';
import Session from './pages/Session';
import { Chunks, ListeningLab, Projects, Review, Speaking, Writing } from './pages/Practice';
import { Assessment, Diagnostic, Roleplay } from './pages/Assessments';
import { Achievements, Mistakes, ProgressPage, Settings } from './pages/Records';

/** em que item do menu a tela atual se encaixa */
function whereAmI(path: string) {
  const at = path.startsWith('/aula') || path === '/roleplay' || path === '/avaliacao' ? '/trilha' : path;
  if (at === CONFIG[0]) return { group: 'Meu espaço', label: CONFIG[1], icon: CONFIG[2] };
  for (const [group, items] of NAV) {
    const item = items.find(([to]) => to === at);
    if (item) return { group, label: item[1], icon: item[2] };
  }
  return { group: 'Início', label: 'English Lab', icon: NAV[0][1][0][2] };
}

export default function App() {
  const ready = useReady();
  const error = useStorageError();
  const s = useStore();
  const { pathname } = useLocation();
  const [menu, setMenu] = useState(false);
  const [themes, setThemes] = useState(false);
  const themeBox = useRef<HTMLDivElement>(null);
  const [systemDark, setSystemDark] = useState(() => matchMedia('(prefers-color-scheme: dark)').matches);
  const theme = resolveTheme(s.prefs.theme, systemDark);
  setSoundEnabled(s.prefs.sound);
  setMotionForced(s.prefs.motion);

  useEffect(() => {
    const m = matchMedia('(prefers-color-scheme: dark)');
    const on = () => setSystemDark(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  useEffect(() => void (document.documentElement.dataset.theme = theme.id), [theme.id]);
  useEffect(() => void (document.documentElement.dataset.motion = s.prefs.motion ? 'on' : 'system'), [s.prefs.motion]);
  useEffect(() => { setMenu(false); setThemes(false); window.scrollTo(0, 0); }, [pathname]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => { if (e.key === 'Escape') { setMenu(false); setThemes(false); } };
    const outside = (e: PointerEvent) => !themeBox.current?.contains(e.target as Node) && setThemes(false);
    // posição do mouse para o brilho dos cartões
    const glow = (e: PointerEvent) => {
      const card = (e.target as Element).closest?.<HTMLElement>('.card');
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--mx', `${e.clientX - r.left}px`);
      card.style.setProperty('--my', `${e.clientY - r.top}px`);
    };
    addEventListener('keydown', esc);
    addEventListener('pointerdown', outside);
    addEventListener('pointermove', glow, { passive: true });
    return () => { removeEventListener('keydown', esc); removeEventListener('pointerdown', outside); removeEventListener('pointermove', glow); };
  }, []);

  if (!ready) return <p className="p-8">Carregando seu progresso…</p>;

  const here = whereAmI(pathname);
  const today = s.sessions[dayKey()];
  const goal = blocksOf(today?.mode ?? 'full').reduce((n, b) => n + b.minutes, 0);
  const minutes = doneMinutes(today);
  const setPrefs = (p: Partial<typeof s.prefs>) => update((st) => ({ ...st, prefs: { ...st.prefs, ...p } }));

  return (
    <MotionConfig reducedMotion={s.prefs.motion ? 'never' : 'user'}>
      <div className="lg:flex">
        <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-50 focus:bg-surface focus:p-2" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>
          Pular para o conteúdo
        </a>

        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 overflow-y-auto border-r border-line bg-side p-3 shadow-[14px_0_40px_-30px_rgb(0_0_0/0.8)] lg:block">
          <SidebarContent />
        </aside>

        {/* telas estreitas: o mesmo menu, em gaveta */}
        <AnimatePresence>
          {menu && (
            <div className="fixed inset-0 z-40 lg:hidden">
              <motion.button aria-label="Fechar menu" className="absolute inset-0 bg-black/60" onClick={() => setMenu(false)} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} />
              <motion.aside id="menu" className="relative h-full w-72 max-w-[85vw] overflow-y-auto border-r border-line bg-side p-3" initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }} transition={{ type: 'spring', stiffness: 360, damping: 36 }}>
                <button className="btn absolute top-3 right-3 px-2!" aria-label="Fechar menu" onClick={() => setMenu(false)}><X className="size-4" /></button>
                <SidebarContent />
              </motion.aside>
            </div>
          )}
        </AnimatePresence>

        <div className="min-w-0 flex-1">
          <header className="sticky top-0 z-30 px-3 pt-3 md:px-6">
            <div className="mx-auto flex max-w-5xl items-center gap-3 rounded-3xl border border-line bg-surface/80 px-3 py-2.5 shadow-xl shadow-black/20 backdrop-blur-xl">
              <button className="btn px-2! lg:hidden" aria-label="Abrir menu" aria-expanded={menu} aria-controls="menu" onClick={() => { play('tap'); setMenu(true); }}><Menu className="size-5" /></button>
              <span className="max-sm:hidden"><IconBadge icon={here.icon} /></span>
              <span className="min-w-0 leading-tight">
                <small className="block text-[0.68rem] font-bold tracking-[0.14em] text-muted uppercase">{here.group}</small>
                <strong className="block truncate">{here.label}</strong>
              </span>
              <span className="ml-auto flex items-center gap-2">
                <Search />
                <button className="btn px-2.5! max-sm:hidden!" aria-pressed={s.prefs.sound} aria-label="Sons" title={s.prefs.sound ? 'Som ligado' : 'Som desligado'} onClick={() => { setSoundEnabled(!s.prefs.sound); setPrefs({ sound: !s.prefs.sound }); play('ok'); }}>
                  {s.prefs.sound ? <Volume2 className="size-4" /> : <VolumeX className="size-4" />}
                </button>
                <div ref={themeBox} className="relative">
                  <button className="btn px-2.5!" aria-label="Escolher tema" title={`Tema: ${theme.name}`} aria-expanded={themes} onClick={() => { play('tap'); setThemes(!themes); }}>
                    <Palette className="size-4" />
                  </button>
                  <AnimatePresence>
                    {themes && (
                      <motion.div className="fixed inset-x-3 top-20 max-h-[calc(100dvh-6rem)] overflow-y-auto rounded-3xl border border-line bg-surface p-3 shadow-2xl shadow-black/40 sm:absolute sm:inset-x-auto sm:top-12 sm:right-0 sm:w-64" initial={{ opacity: 0, y: -8, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }} exit={{ opacity: 0, y: -8, scale: 0.96 }}>
                        <ThemePicker compact />
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
                <Link to="/sessao" className="flex items-center gap-2" aria-label={`Sessão de hoje: ${minutes} de ${goal} minutos`}>
                  <Ring value={minutes} max={goal} size={44} label="Sessão de hoje"><span className="text-[0.65rem] font-bold">{minutes}</span></Ring>
                  <span className="text-xs leading-tight text-muted max-md:hidden"><strong className="block text-sm text-fg">{minutes} de {goal}</strong>min hoje</span>
                </Link>
              </span>
            </div>
          </header>

          <main id="main" tabIndex={-1} className="mx-auto max-w-5xl px-3 py-5 pb-20 md:px-6">
            {error && <p className="card mb-4 text-danger" role="alert">{error}</p>}
            {!s.prefs.motion && systemReducesMotion() && pathname === '/' && (
              <p className="card mb-4 flex flex-wrap items-center gap-3 p-3! text-sm">
                Seu Windows está com os efeitos de animação desligados, por isso o app está parado.
                <button className="btn" onClick={() => setPrefs({ motion: true })}>Ligar animações no app</button>
              </p>
            )}
            <motion.div key={pathname} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.28 }}>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/trilha" element={<Trail />} />
                <Route path="/sessao" element={<Session />} />
                <Route path="/aula/:id" element={<LessonPage />} />
                <Route path="/roleplay" element={<Roleplay />} />
                <Route path="/avaliacao" element={<Assessment />} />
                <Route path="/speaking" element={<Speaking />} />
                <Route path="/listening" element={<ListeningLab />} />
                <Route path="/writing" element={<Writing />} />
                <Route path="/chunks" element={<Chunks />} />
                <Route path="/revisao" element={<Review />} />
                <Route path="/erros" element={<Mistakes />} />
                <Route path="/diagnostico" element={<Diagnostic />} />
                <Route path="/projetos" element={<Projects />} />
                <Route path="/progresso" element={<ProgressPage />} />
                <Route path="/conquistas" element={<Achievements />} />
                <Route path="/configuracoes" element={<Settings />} />
                <Route path="*" element={<p>Página não encontrada.</p>} />
              </Routes>
            </motion.div>
          </main>
        </div>
        <Celebrations />
      </div>
    </MotionConfig>
  );
}
