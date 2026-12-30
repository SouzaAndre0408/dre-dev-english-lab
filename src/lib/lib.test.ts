import { describe, expect, it } from 'vitest';
import { grade, isDue, isMastered, newCard } from './review';
import { addMistake, completeLesson, doneMinutes, emptyState, normalize, practiceDays, stopTimer, type DaySession } from './state';
import { matches } from './text';
import { ALL_CHUNKS, LESSONS } from '../content/week1';
import { MODULES, WEEKS } from '../content/curriculum';

const now = new Date(2027, 0, 10);

describe('revisão espaçada', () => {
  it('avança 1, 3, 7 e 14 dias e depois domina', () => {
    let card = newCard(now);
    const due: string[] = [];
    for (let i = 0; i < 4; i++) {
      card = grade(card, 'good', now);
      due.push(card.due);
    }
    expect(due).toEqual(['2027-01-11', '2027-01-13', '2027-01-17', '2027-01-24']);
    expect(isMastered(grade(card, 'good', now))).toBe(true);
  });
  it('erro volta para hoje; difícil mantém o estágio', () => {
    expect(grade({ stage: 3, due: '2027-01-01' }, 'wrong', now)).toEqual({ stage: 0, due: '2027-01-10' });
    expect(grade({ stage: 2, due: '2027-01-01' }, 'hard', now)).toEqual({ stage: 2, due: '2027-01-13' });
    expect(isDue({ stage: 1, due: '2027-01-11' }, '2027-01-10')).toBe(false);
  });
});

describe('estado', () => {
  it('não duplica aula concluída nem erro repetido', () => {
    const once = completeLesson(emptyState(), 's1d1', ['a', 'b'], 'x');
    expect(completeLesson(once, 's1d1', ['a', 'b'], 'x')).toBe(once);
    const m = { original: 'I am agree', fixed: 'I agree', note: '', category: 'Gramática' };
    const withMistake = addMistake(once, m);
    expect(addMistake(withMistake, m)).toBe(withMistake);
  });
  it('soma os minutos só dos blocos concluídos', () => {
    const d: DaySession = { mode: 'full', lesson: 's1d1', done: { chunks: true, review: true }, seconds: {}, running: { block: 'speaking', since: 1000 } };
    expect(doneMinutes(d)).toBe(15);
    expect(stopTimer(d, 61000).seconds.speaking).toBe(60);
  });
  it('backup inválido não quebra nada', () => {
    expect(normalize('lixo')).toEqual(emptyState());
    const s = normalize({ prefs: { theme: 'x', rate: 99 }, cards: { a: { stage: 'um' }, b: { stage: 1, due: '2027-01-01' } }, mistakes: [null, 3] });
    expect(s.prefs.theme).toBe('system');
    expect(Object.keys(s.cards)).toEqual(['b']);
    expect(s.mistakes).toEqual([]);
  });
});

describe('conteúdo', () => {
  it('semana 1 tem 32 chunks e currículo completo', () => {
    expect(ALL_CHUNKS).toHaveLength(32);
    expect(new Set(ALL_CHUNKS.map((c) => c.id)).size).toBe(32);
    expect(WEEKS).toHaveLength(12);
    expect(MODULES).toHaveLength(21);
    LESSONS.forEach((l) => l.questions.forEach((q) => expect(q.options[q.answer]).toBeTruthy()));
  });
  it('confere respostas ignorando pontuação', () => {
    expect(matches(' From,as , at. ', ['from, as, at'])).toBe(true);
    expect(matches('Which team are you on?', ['which team are you on'])).toBe(true);
  });
});

describe('dias com prática', () => {
  it('conta aula concluída mesmo sem minutos cronometrados, sem repetir o dia', () => {
    const s = completeLesson(completeLesson(emptyState(), 's1d1', [], 'A'), 's1d2', [], 'B');
    expect(practiceDays(s).size).toBe(1);
    expect(practiceDays(emptyState()).size).toBe(0);
  });
});
