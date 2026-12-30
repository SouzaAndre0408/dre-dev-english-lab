import { dayKey } from './dates';

/** dias até a próxima revisão em cada estágio */
export const INTERVALS = [0, 1, 3, 7, 14];

export type Card = { stage: number; due: string };
export type Grade = 'good' | 'hard' | 'wrong';

export const newCard = (now = new Date()): Card => ({ stage: 0, due: dayKey(0, now) });

export function grade(card: Card, result: Grade, now = new Date()): Card {
  if (result === 'wrong') return { stage: 0, due: dayKey(0, now) };
  if (result === 'hard') return { stage: card.stage, due: dayKey(INTERVALS[card.stage] ?? 14, now) };
  const stage = card.stage + 1;
  // passou do último intervalo: dominado
  return { stage, due: dayKey(INTERVALS[stage] ?? 14, now) };
}

export const isMastered = (card: Card) => card.stage >= INTERVALS.length;
export const isDue = (card: Card, today = dayKey()) => !isMastered(card) && card.due <= today;
