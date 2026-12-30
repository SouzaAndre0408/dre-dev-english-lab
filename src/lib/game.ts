import { LESSONS } from '../content/week1';
import { isMastered } from './review';
import { blocksOf, doneMinutes, type State } from './state';

export const XP = { lesson: 40, block: 10, rating: 5, mastered: 15 };
export const XP_PER_LEVEL = 150;

/** XP é calculado do que foi feito: repetir um clique não soma duas vezes */
export function xpOf(s: State) {
  const blocks = Object.values(s.sessions).reduce((n, d) => n + Object.values(d.done).filter(Boolean).length, 0);
  const ratings = new Set(s.ratings.map((r) => `${r.date}|${r.context}`)).size;
  return (
    Object.keys(s.lessons).length * XP.lesson +
    blocks * XP.block +
    ratings * XP.rating +
    Object.values(s.cards).filter(isMastered).length * XP.mastered
  );
}

export const levelOf = (xp: number) => ({ level: Math.floor(xp / XP_PER_LEVEL) + 1, into: xp % XP_PER_LEVEL });

const fullDay = (s: State) =>
  Object.values(s.sessions).some((d) => d.mode === 'full' && doneMinutes(d) >= blocksOf('full').reduce((n, b) => n + b.minutes, 0));

export type Achievement = { id: string; icon: string; title: string; desc: string; done: (s: State) => boolean };

export const ACHIEVEMENTS: Achievement[] = [
  { id: 'voice', icon: '🎙️', title: 'Primeira fala', desc: 'Grave sua voz pela primeira vez.', done: (s) => Object.keys(s.answers).some((k) => k.endsWith('-rec')) },
  { id: 'lesson', icon: '📘', title: 'Primeira aula', desc: 'Conclua uma aula.', done: (s) => Object.keys(s.lessons).length > 0 },
  { id: 'block', icon: '⏱️', title: 'Começou o treino', desc: 'Conclua um bloco da sessão diária.', done: (s) => Object.values(s.sessions).some((d) => doneMinutes(d) > 0) },
  { id: 'full', icon: '🔥', title: 'Hora completa', desc: 'Faça os 60 minutos em um dia.', done: fullDay },
  { id: 'three', icon: '📆', title: 'Três dias de prática', desc: 'Pratique em três dias diferentes.', done: (s) => Object.values(s.sessions).filter((d) => doneMinutes(d) > 0).length >= 3 },
  { id: 'self', icon: '🪞', title: 'Escuta crítica', desc: 'Faça uma autoavaliação de speaking.', done: (s) => s.ratings.length > 0 },
  { id: 'master', icon: '🧠', title: 'Fixou de verdade', desc: 'Domine um item na revisão espaçada.', done: (s) => Object.values(s.cards).some(isMastered) },
  { id: 'week1', icon: '🏆', title: 'Semana 1 concluída', desc: 'Conclua as 4 aulas, o roleplay e a avaliação.', done: (s) => [...LESSONS.map((l) => l.id), 's1d5', 's1d6'].every((id) => s.lessons[id]) },
];
