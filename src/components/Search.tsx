import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { BookMarked, BookOpen, Layers, Search as SearchIcon, type LucideIcon } from 'lucide-react';
import { CONFIG, NAV } from './Sidebar';
import { ALL_CHUNKS, LESSONS } from '../content/week1';
import { WEEKS } from '../content/curriculum';
import { COMMON_ERRORS } from '../content/reference';
import { search, type Entry } from '../lib/search';
import { play } from '../lib/sound';

type Item = Entry & { icon: LucideIcon; tone: string };

const PAGES: Item[] = [...NAV.flatMap(([group, items]) => items.map((item) => [group, ...item] as const)), ['Meu espaço', ...CONFIG] as const]
  .map(([group, to, title, icon]) => ({ kind: 'Página', title, detail: group, to, icon, tone: 'var(--c-geral)' }));

const INDEX: Item[] = [
  ...PAGES,
  ...LESSONS.map((l) => ({ kind: 'Aula', title: l.title, detail: l.goal, to: `/aula/${l.id}`, icon: BookOpen, tone: 'var(--c-geral)' })),
  ...ALL_CHUNKS.map((c) => ({ kind: 'Chunk', title: c.en, detail: `${c.pt} · ${c.example}`, to: `/chunks?q=${encodeURIComponent(c.en)}`, icon: Layers, tone: 'var(--c-vocab)' })),
  ...WEEKS.slice(1).flatMap((w) => w.days.map((day) => ({ kind: 'Em breve', title: day, detail: `Semana ${w.n}: ${w.title}`, to: '/trilha', icon: BookOpen, tone: 'var(--c-geral)' }))),
  ...COMMON_ERRORS.map(([wrong, right]) => ({ kind: 'Erro comum', title: right, detail: `em vez de "${wrong}"`, to: '/erros', icon: BookMarked, tone: 'var(--c-review)' })),
];

export function Search() {
  const dialog = useRef<HTMLDialogElement>(null);
  const navigate = useNavigate();
  const [q, setQ] = useState('');
  const [at, setAt] = useState(0);
  const found = q.trim() ? search(INDEX, q) : PAGES;

  const open = () => {
    if (dialog.current?.open) return;
    play('tap');
    setQ('');
    setAt(0);
    dialog.current?.showModal();
  };
  const go = (item?: Item) => {
    if (!item) return;
    dialog.current?.close();
    navigate(item.to);
  };

  useEffect(() => {
    // Ctrl+K em qualquer lugar; "/" só quando não se está digitando
    const key = (e: KeyboardEvent) => {
      const typing = (e.target as Element).closest?.('input, textarea, select, [contenteditable]');
      if (((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') || (e.key === '/' && !typing)) {
        e.preventDefault();
        open();
      }
    };
    addEventListener('keydown', key);
    return () => removeEventListener('keydown', key);
  }, []);
  useEffect(() => document.getElementById(`busca-${at}`)?.scrollIntoView({ block: 'nearest' }), [at]);

  return (
    <>
      <button className="btn px-2.5! md:w-56 md:justify-start!" aria-label="Pesquisar" title="Pesquisar (Ctrl+K)" onClick={open}>
        <SearchIcon className="size-4" />
        <span className="font-normal text-muted max-md:hidden">Pesquisar…</span>
        <kbd className="ml-auto rounded-md border border-line px-1.5 text-[0.65rem] text-muted max-md:hidden">Ctrl K</kbd>
      </button>

      <dialog ref={dialog} aria-label="Pesquisar" onClick={(e) => e.target === e.currentTarget && dialog.current?.close()} className="mx-auto mt-[10vh] w-[min(36rem,calc(100vw-1.5rem))] rounded-3xl border border-line bg-surface p-0 text-fg shadow-2xl shadow-black/50 backdrop:bg-black/60 backdrop:backdrop-blur-sm">
        <div className="p-3">
          <input
            className="input text-base!" type="search" autoFocus placeholder="Buscar página, aula, chunk ou expressão" role="combobox" aria-expanded="true" aria-controls="busca-lista" aria-activedescendant={found.length ? `busca-${at}` : undefined} aria-label="Termo da busca"
            value={q}
            onChange={(e) => { setQ(e.target.value); setAt(0); }}
            onKeyDown={(e) => {
              if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
                e.preventDefault();
                if (found.length) setAt((at + (e.key === 'ArrowDown' ? 1 : found.length - 1)) % found.length);
              } else if (e.key === 'Enter') {
                e.preventDefault();
                go(found[at]);
              }
            }}
          />
          <ul id="busca-lista" role="listbox" aria-label="Resultados" className="mt-2 max-h-[55vh] space-y-1 overflow-y-auto">
            {found.map((item, i) => (
              <li key={`${item.kind}${item.title}`} id={`busca-${i}`} role="option" aria-selected={i === at}>
                <button type="button" tabIndex={-1} onPointerMove={() => setAt(i)} onClick={() => go(item)} className={`flex w-full items-center gap-3 rounded-2xl border p-2 text-left ${i === at ? 'border-g1 bg-g1/15' : 'border-transparent'}`}>
                  <item.icon aria-hidden="true" className="size-5 shrink-0" style={{ color: item.tone }} />
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-bold">{item.title}</span>
                    <span className="block truncate text-xs text-muted">{item.detail}</span>
                  </span>
                  <span className="tag shrink-0">{item.kind}</span>
                </button>
              </li>
            ))}
          </ul>
          {!found.length && <p className="p-3 text-sm text-muted">Nada encontrado para “{q}”.</p>}
        </div>
      </dialog>
    </>
  );
}
