import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import confetti from 'canvas-confetti';
import { useStore } from '../lib/store';
import { ACHIEVEMENTS, levelOf, xpOf } from '../lib/game';
import { play } from '../lib/sound';
import { motionForced } from '../lib/motion';

type Toast = { id: number; icon: string; title: string; text: string };

const burst = () => confetti({ colors: document.documentElement.dataset.theme === 'neon' ? ['#8b2bff', '#39ff14', '#ff4fd8'] : undefined, particleCount: 130, spread: 80, origin: { y: 0.7 }, disableForReducedMotion: !motionForced() });

/** observa o progresso e comemora XP, níveis e conquistas novas */
export function Celebrations() {
  const s = useStore();
  const [toasts, setToasts] = useState<Toast[]>([]);
  const seq = useRef(0);
  const xp = xpOf(s);
  const got = ACHIEVEMENTS.filter((a) => a.done(s)).map((a) => a.id).join();
  // o que já existia ao abrir o app não é comemorado de novo
  const before = useRef({ xp, got });

  useEffect(() => {
    const old = before.current;
    before.current = { xp, got };
    const news = ACHIEVEMENTS.filter((a) => got.split(',').includes(a.id) && !old.got.split(',').includes(a.id));
    const add: Omit<Toast, 'id'>[] = news.map((a) => ({ icon: a.icon, title: 'Conquista desbloqueada', text: a.title }));
    const levelUp = levelOf(xp).level > levelOf(old.xp).level;
    if (xp > old.xp) add.unshift({ icon: levelUp ? '🚀' : '✨', title: levelUp ? `Nível ${levelOf(xp).level}!` : `+${xp - old.xp} XP`, text: 'Bom trabalho, continue praticando.' });
    if (!add.length) return;
    const list = add.slice(0, 3).map((t) => ({ ...t, id: ++seq.current }));
    setToasts((prev) => [...prev, ...list]);
    if (news.length || levelUp) {
      play('win');
      void burst();
    } else play('xp');
    // sem limpeza: cada aviso some no seu tempo
    setTimeout(() => setToasts((prev) => prev.filter((t) => !list.some((n) => n.id === t.id))), 4200);
  }, [xp, got]);

  return (
    <div aria-live="polite" className="pointer-events-none fixed right-3 bottom-3 z-50 flex w-[min(92vw,340px)] flex-col gap-2">
      <AnimatePresence>
        {toasts.map((t) => (
          <motion.div
            key={t.id} layout
            initial={{ opacity: 0, x: 60, scale: 0.9 }} animate={{ opacity: 1, x: 0, scale: 1 }} exit={{ opacity: 0, x: 60 }}
            className="card flex items-center gap-3 border-g1/60! p-4!"
          >
            <span aria-hidden="true" className="grid size-11 shrink-0 place-items-center rounded-2xl bg-linear-to-br from-g1 to-accent text-xl">{t.icon}</span>
            <span className="min-w-0">
              <strong className="block">{t.title}</strong>
              <span className="text-sm text-muted">{t.text}</span>
            </span>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
