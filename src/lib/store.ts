import Dexie, { type Table } from 'dexie';
import { useSyncExternalStore } from 'react';
import { emptyState, normalize, type State } from './state';

export type Recording = { id?: number; context: string; date: string; seconds: number; blob: Blob };

// prefixo no nome: páginas do GitHub Pages da mesma conta dividem a mesma origem
class DB extends Dexie {
  kv!: Table<{ key: string; value: unknown }, string>;
  recordings!: Table<Recording, number>;
  constructor() {
    super('dre-english-lab');
    this.version(1).stores({ kv: 'key', recordings: '++id, context' });
  }
}
export const db = new DB();

let state: State = emptyState();
let ready = false;
let failed = '';
const listeners = new Set<() => void>();
const emit = () => listeners.forEach((l) => l());
const subscribe = (l: () => void) => {
  listeners.add(l);
  return () => void listeners.delete(l);
};

export async function loadState() {
  try {
    const row = await db.kv.get('state');
    state = normalize(row?.value);
  } catch {
    failed = 'Não foi possível acessar o armazenamento deste navegador. O progresso não será salvo.';
  }
  ready = true;
  emit();
}

export function update(fn: (s: State) => State) {
  const next = fn(state);
  if (next === state) return;
  state = next;
  emit();
  db.kv.put({ key: 'state', value: next }).catch(() => {
    failed = 'Não foi possível salvar. Exporte um backup em Configurações.';
    emit();
  });
}

export const useStore = () => useSyncExternalStore(subscribe, () => state);
export const useReady = () => useSyncExternalStore(subscribe, () => ready);
export const useStorageError = () => useSyncExternalStore(subscribe, () => failed);

export async function clearAll() {
  await db.recordings.clear();
  update(() => emptyState());
}
