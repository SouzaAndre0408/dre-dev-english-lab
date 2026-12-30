import { useEffect, useState } from 'react';
import { NavLink, Route, Routes, useLocation } from 'react-router-dom';
import { update, useReady, useStorageError, useStore } from './lib/store';
import Dashboard from './pages/Dashboard';
import Trail from './pages/Trail';
import LessonPage from './pages/Lesson';
import Session from './pages/Session';
import { Chunks, ListeningLab, Projects, Review, Speaking, Writing } from './pages/Practice';
import { Assessment, Diagnostic, Roleplay } from './pages/Assessments';
import { Mistakes, ProgressPage, Settings } from './pages/Records';

const NAV: [string, string][] = [
  ['/', 'Dashboard'], ['/trilha', 'Trilha'], ['/sessao', 'Sessão diária'], ['/speaking', 'Speaking Lab'],
  ['/listening', 'Listening Lab'], ['/writing', 'Writing Lab'], ['/chunks', 'Chunk Master'], ['/revisao', 'Revisão'],
  ['/erros', 'Meus erros'], ['/diagnostico', 'Diagnóstico'], ['/projetos', 'Projetos'], ['/progresso', 'Progresso'],
  ['/configuracoes', 'Configurações'],
];

export default function App() {
  const ready = useReady();
  const error = useStorageError();
  const { prefs } = useStore();
  const { pathname } = useLocation();
  const [menu, setMenu] = useState(false);
  const [systemDark, setSystemDark] = useState(() => matchMedia('(prefers-color-scheme: dark)').matches);
  const dark = prefs.theme === 'dark' || (prefs.theme === 'system' && systemDark);

  useEffect(() => {
    const m = matchMedia('(prefers-color-scheme: dark)');
    const on = () => setSystemDark(m.matches);
    m.addEventListener('change', on);
    return () => m.removeEventListener('change', on);
  }, []);
  useEffect(() => void (document.documentElement.dataset.theme = dark ? 'dark' : 'light'), [dark]);
  useEffect(() => { setMenu(false); window.scrollTo(0, 0); }, [pathname]);

  if (!ready) return <p className="p-8">Carregando seu progresso…</p>;

  return (
    <div className="lg:flex">
      <a href="#main" className="sr-only focus:not-sr-only focus:absolute focus:z-20 focus:bg-surface focus:p-2" onClick={(e) => { e.preventDefault(); document.getElementById('main')?.focus(); }}>
        Pular para o conteúdo
      </a>
      <header className="flex items-center justify-between border-b border-line bg-surface px-4 py-3 lg:hidden">
        <strong>English Lab</strong>
        <button className="btn" aria-expanded={menu} aria-controls="menu" onClick={() => setMenu(!menu)}>☰ Menu</button>
      </header>
      <nav id="menu" aria-label="Navegação principal" className={`${menu ? 'block' : 'hidden'} border-b border-line bg-surface p-3 lg:sticky lg:top-0 lg:block lg:h-screen lg:w-60 lg:shrink-0 lg:overflow-y-auto lg:border-r lg:border-b-0`}>
        <p className="mb-4 hidden px-3 text-lg font-bold lg:block">English Lab<span className="block text-xs font-normal text-muted">DRE.dev</span></p>
        <ul>
          {NAV.map(([to, label]) => (
            <li key={to}>
              <NavLink to={to} end={to === '/'} className={({ isActive }) => `block rounded-lg px-3 py-1.5 text-sm ${isActive ? 'bg-primary font-semibold text-on-primary' : 'hover:bg-bg'}`}>
                {label}
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
      <div className="min-w-0 flex-1">
        <div className="mx-auto flex max-w-5xl justify-end px-4 pt-3">
          <button className="btn" onClick={() => update((s) => ({ ...s, prefs: { ...s.prefs, theme: dark ? 'light' : 'dark' } }))}>
            {dark ? '☀ Tema claro' : '☾ Tema escuro'}
          </button>
        </div>
        <main id="main" tabIndex={-1} className="mx-auto max-w-5xl px-4 py-4 pb-16">
          {error && <p className="card mb-4 text-danger" role="alert">{error}</p>}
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
            <Route path="/configuracoes" element={<Settings />} />
            <Route path="*" element={<p>Página não encontrada.</p>} />
          </Routes>
        </main>
      </div>
    </div>
  );
}
