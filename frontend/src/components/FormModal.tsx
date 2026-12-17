import { useState, type FormEvent } from 'react';
import { Plus, X } from 'lucide-react';
import Modal from './Modal';
import { ENTITIES } from '../entities';
import type { Draft, Entity, EntityKey, Medicine, StockLine } from '../types';

interface Props {
  kind: EntityKey; item: Entity | null; medicines: Medicine[];
  onClose: () => void; onSave: (body: Draft, id?: string) => Promise<void>;
}

export default function FormModal({ kind, item, medicines, onClose, onSave }: Props) {
  const def = ENTITIES[kind];
  const src = (item ?? {}) as unknown as Draft;
  const [vals, setVals] = useState<Draft>(() => {
    const v: Draft = {};
    for (const f of def.fields) {
      const x = src[f.k];
      v[f.k] = f.t === 'list' ? ((x as string[] | undefined) ?? []).join(', ')
        : f.t === 'bool' ? !!x : f.t === 'stock' ? ((x as StockLine[] | undefined) ?? []) : (x ?? '');
    }
    return v;
  });
  const [customId, setCustomId] = useState('');
  const [busy, setBusy] = useState(false);
  const set = (k: string, v: unknown) => setVals(s => ({ ...s, [k]: v }));

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const body: Draft = {};
    for (const f of def.fields) {
      const v = vals[f.k];
      body[f.k] = f.t === 'number' ? parseFloat(String(v)) || 0
        : f.t === 'list' ? String(v).split(',').map(s => s.trim()).filter(Boolean)
        : f.t === 'text' || !f.t ? String(v).trim() : v;
    }
    if (!item && customId.trim()) body.id = customId.trim();
    setBusy(true);
    try { await onSave(body, item?.id); } finally { setBusy(false); }
  };

  return (
    <Modal title={item ? `Modifier ${def.single} ${item.id}` : `Nouveau ${def.single}`} onClose={onClose}>
      <form onSubmit={submit}>
        {!item && (
          <label>ID (vide = génération automatique)
            <input value={customId} onChange={e => setCustomId(e.target.value)} />
          </label>
        )}
        {def.fields.map(f => {
          if (f.t === 'bool') return (
            <label key={f.k} className="chk">
              <input type="checkbox" checked={!!vals[f.k]} onChange={e => set(f.k, e.target.checked)} /> {f.l}
            </label>
          );
          if (f.t === 'stock') {
            const rows = vals[f.k] as StockLine[];
            const patch = (i: number, p: Partial<StockLine>) => set(f.k, rows.map((r, j) => (j === i ? { ...r, ...p } : r)));
            return (
              <div key={f.k} className="stockedit">
                <span className="lbl">{f.l}</span>
                {rows.map((r, i) => (
                  <div className="srow" key={i}>
                    <select value={r.medicine_id} onChange={e => patch(i, { medicine_id: e.target.value })}>
                      {medicines.map(m => <option key={m.id} value={m.id}>{m.name} ({m.id})</option>)}
                    </select>
                    <input type="number" min={0} value={r.quantity} onChange={e => patch(i, { quantity: parseInt(e.target.value) || 0 })} />
                    <button type="button" className="icon-btn" onClick={() => set(f.k, rows.filter((_, j) => j !== i))}><X size={16} /></button>
                  </div>
                ))}
                <button type="button" className="btn sm ghost" disabled={!medicines.length}
                  onClick={() => set(f.k, [...rows, { medicine_id: medicines[0].id, quantity: 0 }])}>
                  <Plus size={14} /> Ajouter un médicament
                </button>
              </div>
            );
          }
          return (
            <label key={f.k}>{f.l}
              <input type={f.t === 'number' ? 'number' : 'text'} step={f.t === 'number' ? '0.001' : undefined}
                min={f.t === 'number' ? 0 : undefined} required={f.req}
                value={String(vals[f.k] ?? '')} onChange={e => set(f.k, e.target.value)} />
            </label>
          );
        })}
        <div className="foot2">
          <button type="button" className="btn ghost" onClick={onClose}>Annuler</button>
          <button className="btn" disabled={busy}>{busy ? 'Enregistrement…' : 'Enregistrer'}</button>
        </div>
      </form>
    </Modal>
  );
}
