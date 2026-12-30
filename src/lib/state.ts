import { newCard, type Card } from './review';
import { dayKey } from './dates';
import { THEMES, type ThemeId } from './themes';

export type BlockId = 'chunks' | 'listening' | 'speaking' | 'grammar' | 'review';

export type Block = { id: BlockId; title: string; minutes: number };

export const FULL_SESSION: Block[] = [
  { id: 'chunks', title: 'Chunks + Active Recall', minutes: 10 },
  { id: 'listening', title: 'Listening + Shadowing', minutes: 15 },
  { id: 'speaking', title: 'Speaking + Roleplay', minutes: 20 },
  { id: 'grammar', title: 'Grammar in Context', minutes: 10 },
  { id: 'review', title: 'Correção + Review', minutes: 5 },
];

export const SHORT_SESSION: Block[] = [
  { id: 'chunks', title: 'Chunks + Active Recall', minutes: 7 },
  { id: 'speaking', title: 'Speaking', minutes: 10 },
  { id: 'review', title: 'Review', minutes: 3 },
];

export type DaySession = {
  mode: 'full' | 'short';
  lesson: string;
  done: Partial<Record<BlockId, boolean>>;
  seconds: Partial<Record<BlockId, number>>;
  running: { block: BlockId; since: number } | null;
};

export type Mistake = { id: string; original: string; fixed: string; note: string; category: string; date: string };

export type State = {
  version: 1;
  prefs: { theme: ThemeId; sound: boolean; motion: boolean; name: string; accent: 'en-US' | 'en-GB'; voice: string; rate: number };
  lessons: Record<string, string>; // id -> data de conclusão
  sessions: Record<string, DaySession>; // yyyy-mm-dd
  cards: Record<string, Card>; // chunk ou erro
  sentences: Record<string, string>; // frase própria por chunk
  mistakes: Mistake[];
  answers: Record<string, string>; // textos escritos pelo estudante
  scores: Record<string, { right: number; total: number; date: string }>;
  ratings: { date: string; context: string; values: Record<string, number> }[];
  activity: { date: string; text: string }[];
};

export const emptyState = (): State => ({
  version: 1,
  prefs: { theme: 'system', sound: true, motion: false, name: '', accent: 'en-US', voice: '', rate: 1 },
  lessons: {}, sessions: {}, cards: {}, sentences: {}, mistakes: [], answers: {}, scores: {}, ratings: [], activity: [],
});

const isObj = (v: unknown): v is Record<string, unknown> => !!v && typeof v === 'object' && !Array.isArray(v);

function pick<T>(v: unknown, ok: (x: unknown) => boolean): Record<string, T> {
  if (!isObj(v)) return {};
  return Object.fromEntries(Object.entries(v).filter(([, x]) => ok(x))) as Record<string, T>;
}
const list = <T>(v: unknown, keys: string[]): T[] =>
  Array.isArray(v) ? (v.filter((x) => isObj(x) && keys.every((k) => typeof x[k] === 'string')) as T[]) : [];
const str = (x: unknown) => typeof x === 'string';

/** aceita só o que tem o formato certo; o resto volta ao padrão */
export function normalize(raw: unknown): State {
  const base = emptyState();
  if (!isObj(raw)) return base;
  const p = isObj(raw.prefs) ? raw.prefs : {};
  // 'light' e 'dark' vêm da primeira versão do app
  const theme = p.theme === 'light' ? 'claro' : p.theme === 'dark' ? 'nova' : (p.theme as string) === 'floresta' ? 'neon' : p.theme;
  if (theme === 'system' || THEMES.some((t) => t.id === theme)) base.prefs.theme = theme as ThemeId;
  if (typeof p.sound === 'boolean') base.prefs.sound = p.sound;
  if (typeof p.motion === 'boolean') base.prefs.motion = p.motion;
  if (p.accent === 'en-US' || p.accent === 'en-GB') base.prefs.accent = p.accent;
  if (typeof p.name === 'string') base.prefs.name = p.name;
  if (typeof p.voice === 'string') base.prefs.voice = p.voice;
  if (typeof p.rate === 'number' && p.rate >= 0.5 && p.rate <= 1.5) base.prefs.rate = p.rate;
  base.lessons = pick(raw.lessons, str);
  base.sessions = pick(raw.sessions, (s) => isObj(s) && (s.mode === 'full' || s.mode === 'short') && str(s.lesson) && isObj(s.done) && isObj(s.seconds));
  base.cards = pick(raw.cards, (c) => isObj(c) && Number.isInteger(c.stage) && str(c.due));
  base.sentences = pick(raw.sentences, str);
  base.answers = pick(raw.answers, str);
  base.scores = pick(raw.scores, (s) => isObj(s) && typeof s.right === 'number' && typeof s.total === 'number' && str(s.date));
  base.mistakes = list(raw.mistakes, ['id', 'original', 'fixed', 'note', 'category', 'date']);
  base.ratings = list<State['ratings'][number]>(raw.ratings, ['date', 'context']).filter((r) => isObj(r.values));
  base.activity = list(raw.activity, ['date', 'text']);
  return base;
}

/* ---------- operações (todas puras) ---------- */

/** dias em que houve prática: minutos de sessão ou qualquer atividade (aula, listening, fala) */
export const practiceDays = (s: State) =>
  new Set([...Object.keys(s.sessions).filter((d) => doneMinutes(s.sessions[d]) > 0), ...s.activity.map((a) => a.date)]);

export const addActivity = (s: State, text: string): State => ({
  ...s,
  activity: [{ date: dayKey(), text }, ...s.activity].slice(0, 100),
});

/** concluir duas vezes não duplica nada */
export function completeLesson(s: State, id: string, chunkIds: string[], title: string): State {
  if (s.lessons[id]) return s;
  const cards = { ...s.cards };
  chunkIds.forEach((c) => (cards[c] ??= newCard()));
  return addActivity({ ...s, cards, lessons: { ...s.lessons, [id]: dayKey() } }, `Aula concluída: ${title}`);
}

export function addMistake(s: State, m: Omit<Mistake, 'id' | 'date'>): State {
  if (s.mistakes.some((x) => x.original === m.original && x.fixed === m.fixed)) return s;
  const id = `err-${Date.now().toString(36)}-${s.mistakes.length}`;
  return { ...s, mistakes: [{ ...m, id, date: dayKey() }, ...s.mistakes], cards: { ...s.cards, [id]: newCard() } };
}

export const blocksOf = (mode: DaySession['mode']) => (mode === 'short' ? SHORT_SESSION : FULL_SESSION);

export const doneMinutes = (s?: DaySession) =>
  s ? blocksOf(s.mode).filter((b) => s.done[b.id]).reduce((n, b) => n + b.minutes, 0) : 0;

export const spentSeconds = (s?: DaySession, now = Date.now()) => {
  if (!s) return 0;
  const saved = Object.values(s.seconds).reduce((a, b) => a + (b ?? 0), 0);
  return saved + (s.running ? Math.max(0, Math.round((now - s.running.since) / 1000)) : 0);
};

export function stopTimer(d: DaySession, now = Date.now()): DaySession {
  if (!d.running) return d;
  const { block, since } = d.running;
  return { ...d, running: null, seconds: { ...d.seconds, [block]: (d.seconds[block] ?? 0) + Math.max(0, Math.round((now - since) / 1000)) } };
}
