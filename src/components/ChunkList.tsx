import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Eye, EyeOff, Volume2 } from 'lucide-react';
import { play } from '../lib/sound';
import type { Chunk } from '../content/week1';
import { update, useStore } from '../lib/store';
import { canSpeak } from '../lib/speech';
import { isDue, isMastered } from '../lib/review';
import { useSpeaker } from './exercises';

/** a tradução só aparece depois da tentativa ou a pedido */
/** destaca a parte que o estudante troca (...) */
const withSlots = (text: string) =>
  text.split('...').flatMap((part, i) => (i ? [<span key={i} className="mx-1 inline-block w-12 border-b-2 border-dashed border-accent align-baseline" aria-label="complete" />, part] : [part]));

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
          <li key={c.id} className="lift min-w-0 space-y-2 rounded-2xl border border-line border-l-4 border-l-(--c-vocab) bg-bg/50 p-4">
            <div className="flex items-start justify-between gap-2">
              <p className="text-lg font-bold" lang="en">{withSlots(c.en)}</p>
              <span className="tag shrink-0">{status}</span>
            </div>
            <div className="flex flex-wrap gap-2">
              <button className="btn" disabled={!canSpeak} onClick={() => say([{ text: c.example }])}><Volume2 className="size-4" /> Ouvir exemplo</button>
              <button className="btn" aria-expanded={!!open[c.id]} onClick={() => { play('tap'); setOpen({ ...open, [c.id]: !open[c.id] }); }}>
                {open[c.id] ? <EyeOff className="size-4" /> : <Eye className="size-4" />}
                {open[c.id] ? 'Ocultar' : 'Mostrar'} sentido
              </button>
            </div>
            <AnimatePresence initial={false}>
              {open[c.id] && (
                <motion.div className="overflow-hidden text-sm" initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }}>
                  <p className="font-semibold text-accent">{c.pt}</p>
                  <p className="text-muted italic" lang="en">“{c.example}”</p>
                </motion.div>
              )}
            </AnimatePresence>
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
