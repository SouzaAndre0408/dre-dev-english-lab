// @ts-expect-error o teste roda no Node; o app não usa os tipos do Node
import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { THEMES } from './themes';

const css = readFileSync('src/index.css', 'utf8').replace(/\r\n/g, '\n');

describe('temas', () => {
  // nova e claro são os blocos base; os demais precisam das próprias cores
  it.each(THEMES.filter((t) => t.id !== 'nova' && t.id !== 'claro').map((t) => t.id))('%s tem bloco próprio de cores', (id) => {
    const block = css.match(new RegExp(`^:root\\[data-theme="${id}"\\] \\{([^}]*)\\}`, 'm'));
    expect(block?.[1]).toContain('--g1:');
  });

  it('cada tema tem fundo diferente dos outros do mesmo grupo', () => {
    const bg = THEMES.map((t) => t.swatch[0]);
    expect(new Set(bg).size).toBe(bg.length);
  });
});
