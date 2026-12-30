import type { CSSProperties, ReactNode } from 'react';
import { motion } from 'motion/react';
import type { LucideIcon } from 'lucide-react';

/** identidade visual: blue geral, violet vocabulário, cyan listening, pink speaking, amber escrita e gramática, green revisão */
export const TONES = {
  blue: 'var(--c-geral)', violet: 'var(--c-vocab)', cyan: 'var(--c-listening)', pink: 'var(--c-speaking)', amber: 'var(--c-writing)', green: 'var(--c-review)',
} as const;
export type Tone = keyof typeof TONES;

export function IconBadge({ icon: Icon, tone = 'blue', size = 'md' }: { icon: LucideIcon; tone?: Tone; size?: 'md' | 'lg' }) {
  const color = TONES[tone];
  return (
    <span
      aria-hidden="true"
      className={`grid shrink-0 place-items-center rounded-2xl border ${size === 'lg' ? 'size-14' : 'size-10'}`}
      style={{ color, borderColor: `color-mix(in srgb, ${color} 40%, transparent)`, background: `color-mix(in srgb, ${color} 16%, transparent)` }}
    >
      <Icon className={size === 'lg' ? 'size-7' : 'size-5'} />
    </span>
  );
}

export function PageHeader({ title, subtitle, icon, tone }: { title: string; subtitle?: string; icon?: LucideIcon; tone?: Tone }) {
  return (
    <header className="mb-6 flex items-center gap-4">
      {icon && <IconBadge icon={icon} tone={tone} size="lg" />}
      <div className="min-w-0">
        <h1 className="text-gradient text-2xl font-extrabold md:text-3xl">{title}</h1>
        <motion.span className="my-1 block h-1 rounded-full bg-linear-to-r from-g1 to-accent" initial={{ width: 0 }} animate={{ width: 56 }} transition={{ duration: 0.5 }} />
        {subtitle && <p className="text-muted">{subtitle}</p>}
      </div>
    </header>
  );
}

export function Card({ title, children, className = '', icon, tone = 'blue' }: { title?: string; children: ReactNode; className?: string; icon?: LucideIcon; tone?: Tone }) {
  return (
    <section className={`card relative overflow-hidden ${className}`} style={{ '--tone': TONES[tone] } as CSSProperties}>
      <span aria-hidden="true" className="accent-line absolute inset-x-0 top-0 h-1" style={{ background: `linear-gradient(90deg, ${TONES[tone]}, transparent)` }} />
      {title && (
        <div className="mb-3 flex items-center gap-3">
          {icon && <IconBadge icon={icon} tone={tone} />}
          <h2 className="text-lg font-bold">{title}</h2>
        </div>
      )}
      {children}
    </section>
  );
}

export function Progress({ value, max, label, color }: { value: number; max: number; label: string; color?: string }) {
  return (
    <div role="progressbar" aria-label={label} aria-valuenow={value} aria-valuemin={0} aria-valuemax={max} className="h-2.5 overflow-hidden rounded-full bg-line/70">
      <motion.div
        className="progress-fill h-full rounded-full"
        style={{ background: color ?? 'linear-gradient(90deg, var(--g1), var(--g2), var(--g3))' }}
        initial={{ width: 0 }}
        animate={{ width: `${max ? Math.min(100, (value / max) * 100) : 0}%` }}
        transition={{ duration: 0.9, ease: [0.2, 0.7, 0.3, 1] }}
      />
    </div>
  );
}

export function Ring({ value, max, size = 160, label, children }: { value: number; max: number; size?: number; label: string; children: ReactNode }) {
  const pct = max ? Math.min(1, value / max) : 0;
  return (
    <div className="ring-glow relative grid shrink-0 place-items-center" style={{ width: size, height: size }} role="img" aria-label={label}>
      <svg viewBox="0 0 100 100" className="absolute inset-0 -rotate-90 overflow-visible" aria-hidden="true">
        <defs>
          <linearGradient id="ring" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0" style={{ stopColor: 'var(--g1)' }} />
            <stop offset="1" style={{ stopColor: 'var(--g3)' }} />
          </linearGradient>
        </defs>
        <circle cx="50" cy="50" r="43" fill="none" strokeWidth="9" className="stroke-line/60" />
        <motion.circle
          cx="50" cy="50" r="43" fill="none" strokeWidth="9" strokeLinecap="round" stroke="url(#ring)"
          style={{ filter: 'drop-shadow(0 0 5px var(--g1))' }}
          initial={{ pathLength: 0, opacity: 0 }} animate={{ pathLength: pct, opacity: pct ? 1 : 0 }} transition={{ duration: 1.1, ease: 'easeOut' }}
        />
      </svg>
      <div className="relative text-center">{children}</div>
    </div>
  );
}

export const Soon = () => <span className="tag">Em desenvolvimento</span>;
