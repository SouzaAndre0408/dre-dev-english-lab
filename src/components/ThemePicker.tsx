import { Check, Monitor, Moon, Sun } from 'lucide-react';
import { THEMES, type ThemeId } from '../lib/themes';
import { update, useStore } from '../lib/store';
import { play } from '../lib/sound';

/** temas separados em escuros e claros; compact é a versão do menu do topo */
export function ThemePicker({ compact = false }: { compact?: boolean }) {
  const current = useStore().prefs.theme;
  const choose = (theme: ThemeId) => {
    play('tap');
    update((s) => ({ ...s, prefs: { ...s.prefs, theme } }));
  };
  return (
    <div className="space-y-4">
      <button className={`btn w-full ${current === 'system' ? 'border-g1! bg-g1/15!' : ''}`} aria-pressed={current === 'system'} onClick={() => choose('system')}>
        <Monitor className="size-4" /> Seguir o sistema {current === 'system' && <Check className="size-4 text-success" />}
      </button>
      {[true, false].map((dark) => (
        <fieldset key={String(dark)}>
          <legend className="mb-2 flex items-center gap-2 text-xs font-bold tracking-widest text-muted uppercase">
            {dark ? <Moon className="size-4" /> : <Sun className="size-4" />} {dark ? 'Escuros' : 'Claros'}
          </legend>
          <div className={compact ? 'grid grid-cols-1 gap-1.5' : 'grid gap-3 sm:grid-cols-3 lg:grid-cols-5'}>
            {THEMES.filter((t) => t.dark === dark).map((t) => (
              <button
                key={t.id} aria-pressed={current === t.id} onClick={() => choose(t.id)}
                className={`group lift cursor-pointer rounded-2xl border-2 text-left ${compact ? 'flex items-center gap-2 p-1.5' : 'p-2.5'} ${current === t.id ? 'border-g1 bg-g1/15' : 'border-line bg-bg/40'}`}
              >
                <span aria-hidden="true" className={`relative block shrink-0 overflow-hidden rounded-xl transition-transform group-hover:scale-105 ${compact ? 'h-7 w-11' : 'mb-2 h-16 w-full'}`} style={{ background: t.swatch[0] }}>
                  <span className="absolute -right-2 -bottom-3 size-3/4 rounded-full blur-[2px]" style={{ background: `linear-gradient(135deg, ${t.swatch[1]}, ${t.swatch[2]})`, aspectRatio: '1', height: 'auto' }} />
                  {!compact && <span className="absolute top-2 left-2 h-1.5 w-1/2 rounded-full" style={{ background: t.swatch[1] }} />}
                  {!compact && <span className="absolute top-5 left-2 h-1.5 w-1/3 rounded-full opacity-70" style={{ background: t.swatch[2] }} />}
                </span>
                <span className="min-w-0">
                  <strong className="flex items-center gap-1 text-sm">{t.name}{current === t.id && <Check className="size-4 shrink-0 text-success" />}</strong>
                  {!compact && <span className="block text-xs text-muted">{t.desc}</span>}
                </span>
              </button>
            ))}
          </div>
        </fieldset>
      ))}
    </div>
  );
}
