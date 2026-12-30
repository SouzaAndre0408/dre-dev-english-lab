import { useEffect, useRef, useState } from 'react';
import { Mic, Square, Trash2 } from 'lucide-react';
import { Wave } from './Wave';
import { db, type Recording, update, useStore } from '../lib/store';
import { dayKey, brDate } from '../lib/dates';
import { addActivity } from '../lib/state';

function Player({ rec, onDelete }: { rec: Recording; onDelete: () => void }) {
  const [url, setUrl] = useState('');
  useEffect(() => {
    const u = URL.createObjectURL(rec.blob);
    setUrl(u);
    return () => URL.revokeObjectURL(u);
  }, [rec.blob]);
  return (
    <li className="flex flex-wrap items-center gap-2">
      <audio controls src={url || undefined} className="max-w-full" aria-label={`Gravação de ${brDate(rec.date)}`} />
      <span className="text-xs text-muted">{brDate(rec.date)} · {rec.seconds}s</span>
      <button className="btn" onClick={onDelete}><Trash2 className="size-4" /> Excluir</button>
    </li>
  );
}

/** grava a fala; se o microfone não der, o estudante responde digitando */
export function Recorder({ context }: { context: string }) {
  const s = useStore();
  const [list, setList] = useState<Recording[]>([]);
  const [status, setStatus] = useState<'idle' | 'asking' | 'recording'>('idle');
  const [error, setError] = useState('');
  const media = useRef<MediaRecorder | null>(null);
  const [live, setLive] = useState<MediaStream | null>(null);
  const supported = typeof MediaRecorder !== 'undefined' && !!navigator.mediaDevices?.getUserMedia;

  const refresh = () =>
    db.recordings.where('context').equals(context).toArray().then((r) => setList(r.reverse())).catch(() => setError('Não foi possível ler as gravações.'));

  const alive = useRef(true);
  useEffect(() => {
    alive.current = true;
    setError('');
    refresh();
    // ao sair da tela, encerra a gravação e libera o microfone
    return () => {
      alive.current = false;
      if (media.current?.state === 'recording') media.current.stop();
    };
  }, [context]);

  async function start() {
    setError('');
    setStatus('asking');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      if (!alive.current) return stream.getTracks().forEach((t) => t.stop());
      const rec = new MediaRecorder(stream);
      const parts: Blob[] = [];
      const began = Date.now();
      rec.ondataavailable = (e) => parts.push(e.data);
      rec.onstop = async () => {
        stream.getTracks().forEach((t) => t.stop());
        if (alive.current) setLive(null);
        const seconds = Math.round((Date.now() - began) / 1000);
        try {
          await db.recordings.add({ context, date: dayKey(), seconds, blob: new Blob(parts, { type: rec.mimeType }) });
          // marca que houve fala neste exercício (libera a conclusão da aula)
          update((st) => addActivity({ ...st, answers: { ...st.answers, [`${context}-rec`]: '1' } }, 'Fala gravada'));
        } catch {
          setError('Não foi possível salvar a gravação.');
        }
        if (alive.current) {
          setStatus('idle');
          refresh();
        }
      };
      rec.start();
      media.current = rec;
      setLive(stream);
      setStatus('recording');
    } catch {
      setStatus('idle');
      setError('Microfone indisponível ou permissão negada. Libere o microfone nas permissões do site ou responda digitando abaixo.');
    }
  }

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap items-center gap-3">
        {status === 'recording' ? (
          <button className="btn-primary" onClick={() => media.current?.stop()}><Square className="size-4" /> Parar gravação</button>
        ) : (
          <button className="btn-primary" onClick={start} disabled={!supported || status === 'asking'}><Mic className="size-4" /> Gravar resposta</button>
        )}
        <span className="text-sm text-muted" role="status">
          {status === 'recording' ? 'Microfone ativo: gravando' : status === 'asking' ? 'Aguardando permissão do microfone…' : !supported ? 'Este navegador não grava áudio.' : 'A gravação fica só neste navegador.'}
        </span>
      </div>
      {live && <Wave stream={live} />}
      {error && <p className="text-sm text-danger" role="alert">{error}</p>}
      {list.length > 0 && (
        <ul className="space-y-2">
          {list.map((r) => (
            <Player key={r.id} rec={r} onDelete={() => db.recordings.delete(r.id!).then(refresh)} />
          ))}
        </ul>
      )}
      <label className="block text-sm">
        Ou escreva sua resposta em inglês
        <textarea
          className="input mt-1" rows={3} value={s.answers[context] ?? ''}
          onChange={(e) => update((st) => ({ ...st, answers: { ...st.answers, [context]: e.target.value } }))}
        />
      </label>
    </div>
  );
}
