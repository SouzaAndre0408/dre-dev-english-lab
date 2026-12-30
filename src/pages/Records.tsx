import { useRef, useState } from 'react';
import { Bug, ChartColumn, Check, Database, Lock, Medal, Palette, Settings as Gear } from 'lucide-react';
import { Card, PageHeader, Progress } from '../components/ui';
import { ACHIEVEMENTS, levelOf, XP, XP_PER_LEVEL, xpOf } from '../lib/game';
import { THEMES } from '../lib/themes';
import { play } from '../lib/sound';
import { COMMON_ERRORS, RUBRIC } from '../content/reference';
import { brDate, dayKey } from '../lib/dates';
import { addMistake, doneMinutes, normalize, spentSeconds } from '../lib/state';
import { clearAll, update, useStore } from '../lib/store';
import { isMastered } from '../lib/review';
import { canSpeak, useVoices } from '../lib/speech';

export function Mistakes() {
  const s = useStore();
  const blank = { original: '', fixed: '', note: '', category: 'Gramática' };
  const [form, setForm] = useState(blank);
  return (
    <>
      <PageHeader title="Meus erros" subtitle="O que você errar nos exercícios entra aqui e volta na revisão." icon={Bug} tone="pink" />
      <div className="space-y-4">
        <Card title="Registrar um erro">
          <form
            className="grid gap-3 md:grid-cols-2"
            onSubmit={(e) => { e.preventDefault(); update((st) => addMistake(st, form)); setForm(blank); }}
          >
            <input className="input" required aria-label="O que você disse" placeholder="O que você disse" value={form.original} onChange={(e) => setForm({ ...form, original: e.target.value })} />
            <input className="input" required aria-label="Forma recomendada" placeholder="Forma recomendada" value={form.fixed} onChange={(e) => setForm({ ...form, fixed: e.target.value })} />
            <input className="input" aria-label="Explicação" placeholder="Explicação" value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
            <select className="input" aria-label="Categoria" value={form.category} onChange={(e) => setForm({ ...form, category: e.target.value })}>
              {['Gramática', 'Vocabulário', 'Preposição', 'Outro'].map((c) => <option key={c}>{c}</option>)}
            </select>
            <button className="btn-primary justify-self-start">Salvar</button>
          </form>
        </Card>
        <Card title="Registrados">
          {!s.mistakes.length ? (
            <p className="text-muted">Nenhum erro registrado ainda.</p>
          ) : (
            <ul className="space-y-3">
              {s.mistakes.map((m) => (
                <li key={m.id} className="rounded-lg border border-line p-3 text-sm">
                  <p><s>{m.original}</s> → <strong>{m.fixed}</strong></p>
                  <p className="text-muted">{m.note}</p>
                  <p className="text-xs text-muted">
                    {m.category} · {brDate(m.date)} · {s.cards[m.id] && isMastered(s.cards[m.id]) ? 'dominado' : `próxima revisão ${brDate(s.cards[m.id]?.due ?? m.date)}`}
                  </p>
                  <button className="btn mt-2" onClick={() => update((st) => {
                    const { [m.id]: _gone, ...cards } = st.cards;
                    return { ...st, cards, mistakes: st.mistakes.filter((x) => x.id !== m.id) };
                  })}>Remover</button>
                </li>
              ))}
            </ul>
          )}
        </Card>
        <Card title="Erros comuns de brasileiros">
          <div className="table-wrap">
            <table>
              <thead><tr><th>Evite</th><th>Prefira</th><th>Por quê</th></tr></thead>
              <tbody>{COMMON_ERRORS.map(([a, b, c]) => <tr key={a}><td>{a}</td><td><strong>{b}</strong></td><td>{c}</td></tr>)}</tbody>
            </table>
          </div>
        </Card>
      </div>
    </>
  );
}

export function ProgressPage() {
  const s = useStore();
  const days = Object.entries(s.sessions).filter(([, d]) => doneMinutes(d) > 0 || spentSeconds(d) > 0).sort().reverse();
  const stats: [string, number][] = [
    ['Minutos concluídos', days.reduce((n, [, d]) => n + doneMinutes(d), 0)],
    ['Dias com prática', days.filter(([, d]) => doneMinutes(d) > 0).length],
    ['Aulas concluídas', Object.keys(s.lessons).length],
    ['Itens dominados', Object.values(s.cards).filter(isMastered).length],
  ];
  return (
    <>
      <PageHeader title="Progresso" subtitle="Atividade realizada não é o mesmo que proficiência." icon={ChartColumn} tone="cyan" />
      <div className="space-y-4">
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
          {stats.map(([label, n]) => <Card key={label}><p className="text-gradient text-3xl font-extrabold">{n}</p><p className="text-sm text-muted">{label}</p></Card>)}
        </div>
        <Card title="Atividade por dia">
          {days.length ? (
            <ul className="text-sm">{days.slice(0, 14).map(([date, d]) => <li key={date}>{brDate(date)}: {doneMinutes(d)} min concluídos · {Math.round(spentSeconds(d) / 60)} min cronometrados</li>)}</ul>
          ) : <p className="text-muted">Conclua um bloco da sessão diária para começar.</p>}
        </Card>
        <Card title="Resultados de exercícios">
          {Object.keys(s.scores).length ? (
            <ul className="text-sm">{Object.entries(s.scores).map(([id, r]) => <li key={id}>{id}: {r.right}/{r.total} em {brDate(r.date)}</li>)}</ul>
          ) : <p className="text-muted">Ainda não avaliado.</p>}
        </Card>
        <Card title="Autoavaliações de speaking">
          {s.ratings.length ? (
            <div className="table-wrap">
              <table>
                <thead><tr><th>Data</th>{RUBRIC.map((r) => <th key={r.id}>{r.name}</th>)}</tr></thead>
                <tbody>{s.ratings.slice(0, 20).map((x, i) => <tr key={i}><td>{brDate(x.date)}</td>{RUBRIC.map((r) => <td key={r.id}>{Number(x.values[r.id]) || '—'}</td>)}</tr>)}</tbody>
              </table>
            </div>
          ) : <p className="text-muted">Ainda não avaliado.</p>}
        </Card>
      </div>
    </>
  );
}

export function Settings() {
  const s = useStore();
  const voices = useVoices(s.prefs.accent);
  const [message, setMessage] = useState('');
  const file = useRef<HTMLInputElement>(null);
  const set = (p: Partial<typeof s.prefs>) => update((st) => ({ ...st, prefs: { ...st.prefs, ...p } }));

  function exportBackup() {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([JSON.stringify({ app: 'english-lab', ...s }, null, 2)], { type: 'application/json' }));
    a.download = `english-lab-${dayKey()}.json`;
    a.click();
    URL.revokeObjectURL(a.href);
    setMessage('Backup exportado. Ele não inclui as gravações de áudio.');
  }

  async function importBackup(f: File) {
    try {
      const raw = JSON.parse(await f.text());
      if (raw?.app !== 'english-lab') throw new Error();
      if (!confirm('Substituir o progresso atual pelo do arquivo?')) return;
      update(() => normalize(raw));
      setMessage('Backup importado.');
    } catch {
      setMessage('Este arquivo não é um backup válido do English Lab. Nada foi alterado.');
    }
  }

  return (
    <>
      <PageHeader title="Configurações" icon={Gear} />
      <div className="space-y-4">
        <Card title="Tema" icon={Palette} tone="pink">
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[{ id: 'system' as const, name: 'Do sistema', desc: 'Segue o seu computador', swatch: ['#090617', '#f4f8ff', '#8b5cf6'] }, ...THEMES].map((t) => (
              <button key={t.id} aria-pressed={s.prefs.theme === t.id} onClick={() => { play('tap'); set({ theme: t.id }); }} className={`lift cursor-pointer rounded-2xl border-2 p-3 text-left ${s.prefs.theme === t.id ? 'border-g1 bg-g1/15' : 'border-line'}`}>
                <span className="mb-2 flex h-9 overflow-hidden rounded-lg" aria-hidden="true">{t.swatch.map((c) => <span key={c} className="flex-1" style={{ background: c }} />)}</span>
                <strong className="flex items-center gap-1 text-sm">{t.name}{s.prefs.theme === t.id && <Check className="size-4 text-success" />}</strong>
                <span className="text-xs text-muted">{t.desc}</span>
              </button>
            ))}
          </div>
        </Card>
        <Card title="Preferências" icon={Gear}>
          <div className="grid gap-3 md:grid-cols-2">
            <label className="block text-sm">Como posso te chamar?<input className="input mt-1" value={s.prefs.name} onChange={(e) => set({ name: e.target.value })} /></label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={s.prefs.sound} onChange={(e) => set({ sound: e.target.checked })} /> Sons de acerto, erro e conquista</label>
            <label className="flex items-center gap-2 text-sm"><input type="checkbox" checked={s.prefs.motion} onChange={(e) => set({ motion: e.target.checked })} /> Animações sempre ligadas, mesmo com os efeitos do Windows desligados</label>
            <label className="block text-sm">Variedade do inglês
              <select className="input mt-1" value={s.prefs.accent} onChange={(e) => set({ accent: e.target.value as typeof s.prefs.accent, voice: '' })}>
                <option value="en-US">Americano</option><option value="en-GB">Britânico</option>
              </select>
            </label>
            <label className="block text-sm">Voz
              <select className="input mt-1" value={s.prefs.voice} disabled={!canSpeak} onChange={(e) => set({ voice: e.target.value })}>
                <option value="">Automática</option>
                {voices.map((v) => <option key={v.name} value={v.name}>{v.name} ({v.lang})</option>)}
              </select>
            </label>
            <label className="block text-sm">Velocidade da voz: {s.prefs.rate}x<input type="range" className="mt-2 block w-full" min={0.7} max={1.2} step={0.05} value={s.prefs.rate} onChange={(e) => set({ rate: Number(e.target.value) })} /></label>
          </div>
        </Card>
        <Card title="Seus dados" icon={Database} tone="cyan">
          <p className="mb-3 text-sm text-muted">Tudo fica neste navegador. Nada é enviado pelo app.</p>
          <div className="flex flex-wrap gap-2">
            <button className="btn" onClick={exportBackup}>Exportar backup</button>
            <button className="btn" onClick={() => file.current?.click()}>Importar backup</button>
            <input ref={file} type="file" accept="application/json,.json" className="hidden" onChange={(e) => { const f = e.target.files?.[0]; if (f) importBackup(f); e.target.value = ''; }} />
            <button className="btn text-danger" onClick={() => { if (confirm('Apagar todo o progresso e as gravações deste navegador? Não dá para desfazer.')) clearAll().then(() => setMessage('Dados apagados.')); }}>Apagar tudo</button>
          </div>
          {message && <p className="mt-3 text-sm" role="status">{message}</p>}
        </Card>
      </div>
    </>
  );
}

export function Achievements() {
  const s = useStore();
  const xp = xpOf(s);
  const { level, into } = levelOf(xp);
  return (
    <>
      <PageHeader title="Conquistas" subtitle="XP e medalhas mostram o que você praticou. Não medem fluência." icon={Medal} tone="amber" />
      <div className="space-y-4">
        <Card>
          <p className="mb-2 flex justify-between font-bold"><span>Nível {level}</span><span className="text-warning">{xp} XP</span></p>
          <Progress value={into} max={XP_PER_LEVEL} label="XP para o próximo nível" />
          <p className="mt-2 text-sm text-muted">Aula: {XP.lesson} XP · bloco da sessão: {XP.block} · item dominado: {XP.mastered} · autoavaliação: {XP.rating}</p>
        </Card>
        <ul className="stagger grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {ACHIEVEMENTS.map((a) => {
            const got = a.done(s);
            return (
              <li key={a.id} className={`card lift text-center ${got ? 'border-warning/60!' : ''}`}>
                <span aria-hidden="true" className={`mx-auto mb-2 grid size-16 place-items-center rounded-full text-3xl ${got ? 'bg-linear-to-br from-g1 to-accent shadow-lg shadow-g1/40' : 'bg-line/60 grayscale'}`}>{a.icon}</span>
                <strong className="block">{a.title}</strong>
                <span className="block text-xs text-muted">{a.desc}</span>
                <span className={`mt-2 inline-flex items-center gap-1 text-xs font-bold ${got ? 'text-success' : 'text-muted'}`}>
                  {got ? <><Check className="size-3" /> Desbloqueada</> : <><Lock className="size-3" /> Bloqueada</>}
                </span>
              </li>
            );
          })}
        </ul>
      </div>
    </>
  );
}
