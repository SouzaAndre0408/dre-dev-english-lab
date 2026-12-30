import { useState } from 'react';
import type { Chunk } from '../content/week1';
import { update, useStore } from '../lib/store';
import { canSpeak } from '../lib/speech';
import { isDue, isMastered } from '../lib/review';
import { useSpeaker } from './exercises';

/** a tradução só aparece depois da tentativa ou a pedido */
export function ChunkList({ chunks }: { chunks: Chunk[] }) {
  const s = useStore();
  const say = useSpeaker();
  const [open, setOpen] = useState<Record<string, boolean>>({});
  return (
    <ul className="grid gap-3 md:grid-cols-2">
      {chunks.map((c) => {
        const card = s.cards[c.id];
        const status = !card ? 'novo' : isMastered(card) ? 'conhecido' : isDue(card) ? 'revisão pendente' : 'em aprendizagem';
        return (
          <li key={c.id} className="min-w-0 space-y-2 rounded-xl border border-line p-3">
            <div className="flex items-start justify-between gap-2">
              <p className="font-semibold" lang="en">{c.en}</p>
              <span className="tag shrink-0">{status}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className="btn" disabled={!canSpeak} onClick={() => say([{ text: c.example }])}>▶ Ouvir exemplo</button>
              <button className="btn" aria-expanded={!!open[c.id]} onClick={() => setOpen({ ...open, [c.id]: !open[c.id] })}>
                {open[c.id] ? 'Ocultar' : 'Mostrar'} sentido
              </button>
            </div>
            {open[c.id] && (
              <div className="text-sm">
                <p>{c.pt}</p>
                <p className="text-muted" lang="en">{c.example}</p>
              </div>
            )}
            <label className="block text-xs text-muted">
              Sua frase com esta expressão
              <input
                className="input mt-1 text-fg" value={s.sentences[c.id] ?? ''}
                onChange={(e) => update((st) => ({ ...st, sentences: { ...st.sentences, [c.id]: e.target.value } }))}
              />
            </label>
          </li>
        );
      })}
    </ul>
  );
}
