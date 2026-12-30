// swatch: fundo, primária, destaque
export const THEMES = [
  { id: 'nova', name: 'DRE.dev Next', desc: 'Roxo elétrico e ciano', dark: true, swatch: ['#090617', '#8b5cf6', '#22d3ee'] },
  { id: 'oceano', name: 'Oceano Profundo', desc: 'Azul royal e turquesa', dark: true, swatch: ['#06111f', '#0ea5e9', '#2dd4bf'] },
  { id: 'gamer', name: 'Arena Gamer', desc: 'Roxo neon e verde', dark: true, swatch: ['#0b0718', '#a855f7', '#39ff88'] },
  { id: 'carbono', name: 'Carbono & Âmbar', desc: 'Grafite, âmbar e laranja', dark: true, swatch: ['#111316', '#f59e0b', '#f97316'] },
  { id: 'floresta', name: 'Aurora Verde', desc: 'Verde-escuro e esmeralda', dark: true, swatch: ['#04130f', '#10b981', '#a3e635'] },
  { id: 'claro', name: 'Manhã Clara', desc: 'Azul intenso e amarelo', dark: false, swatch: ['#f4f8ff', '#2563eb', '#f59e0b'] },
  { id: 'calmo', name: 'Brisa Calma', desc: 'Esmeralda e turquesa', dark: false, swatch: ['#f0faf7', '#0f9d80', '#84cc16'] },
  { id: 'sakura', name: 'Sakura', desc: 'Rosa, magenta e violeta', dark: false, swatch: ['#fff3f8', '#e11d74', '#8b5cf6'] },
  { id: 'ametista', name: 'Lavanda', desc: 'Lilás, violeta e ciano', dark: false, swatch: ['#f7f3ff', '#7c3aed', '#06b6d4'] },
  { id: 'cafe', name: 'Café & Papel', desc: 'Caramelo, cobre e dourado', dark: false, swatch: ['#f8f1e7', '#9a5b2e', '#d6a84f'] },
] as const;

export type ThemeId = (typeof THEMES)[number]['id'] | 'system';

export const resolveTheme = (id: ThemeId, systemDark: boolean) =>
  THEMES.find((t) => t.id === (id === 'system' ? (systemDark ? 'nova' : 'claro') : id)) ?? THEMES[0];
