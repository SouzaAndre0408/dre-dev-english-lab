import { describe, expect, it } from 'vitest';
import { search } from './search';

const entries = [
  { kind: 'Página', title: 'Revisão', detail: 'Revisar', to: '/revisao' },
  { kind: 'Chunk', title: "I'm from...", detail: 'Sou de...', to: '/chunks' },
  { kind: 'Aula', title: 'Your role and area', detail: 'Explicar sua função.', to: '/aula/s1d2' },
];
const titles = (q: string) => search(entries, q).map((e) => e.title);

describe('busca', () => {
  it('ignora acentos, maiúsculas e apóstrofo curvo', () => {
    expect(titles('REVISAO')).toEqual(['Revisão']);
    expect(titles('i’m')).toEqual(["I'm from..."]);
    expect(titles('funcao')).toEqual(['Your role and area']);
  });
  it('exige todas as palavras e não traz nada sem termo', () => {
    expect(titles('role area')).toEqual(['Your role and area']);
    expect(titles('role brasil')).toEqual([]);
    expect(titles('  ')).toEqual([]);
  });
});
