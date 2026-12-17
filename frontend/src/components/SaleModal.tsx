import { useState, type FormEvent } from 'react';
import { Plus, X } from 'lucide-react';
import Modal from './Modal';
import { PAY } from './SalesView';
import { fmtPrice } from '../entities';
import type { Customer, Draft, Medicine, PaymentMethod, Pharmacy } from '../types';

interface Line { medicine_id: string; quantity: number }
interface Props {
  customers: Customer[]; pharmacies: Pharmacy[]; medicines: Medicine[];
  onClose: () => void; onSave: (body: Draft) => Promise<void>;
}

export default function SaleModal({ customers, pharmacies, medicines, onClose, onSave }: Props) {
  const [customer, setCustomer] = useState(customers[0]?.id ?? '');
  const [pharmacy, setPharmacy] = useState(pharmacies[0]?.id ?? '');
  const [pay, setPay] = useState<PaymentMethod>('cash');
  const [rx, setRx] = useState('');
  const [lines, setLines] = useState<Line[]>([{ medicine_id: medicines[0]?.id ?? '', quantity: 1 }]);
  const [busy, setBusy] = useState(false);

  const stockOf = (mid: string) =>
    pharmacies.find(p => p.id === pharmacy)?.medicines_stock?.find(s => s.medicine_id === mid)?.quantity ?? 0;
  const med = (id: string) => medicines.find(m => m.id === id);
  const total = lines.reduce((n, l) => n + (med(l.medicine_id)?.price ?? 0) * l.quantity, 0);
  const needsRx = lines.some(l => med(l.medicine_id)?.requires_prescription);
  const patch = (i: number, p: Partial<Line>) => setLines(ls => ls.map((l, j) => (j === i ? { ...l, ...p } : l)));
  const ready = customer && pharmacy && lines.length > 0 && lines.every(l => l.medicine_id && l.quantity > 0);

  const submit = async (e: FormEvent) => {
    e.preventDefault();
    const body: Draft = { customer_id: customer, pharmacy_id: pharmacy, payment_method: pay, items: lines };
    if (rx.trim()) body.prescription_id = rx.trim();
    setBusy(true);
    try { await onSave(body); } finally { setBusy(false); }
  };

  return (
    <Modal title="Nouvelle vente" onClose={onClose}>
      <form onSubmit={submit}>
        <label>Client
          <select value={customer} onChange={e => setCustomer(e.target.value)} required>
            {customers.map(c => <option key={c.id} value={c.id}>{c.name} ({c.id})</option>)}
          </select>
        </label>
        <label>Pharmacie
          <select value={pharmacy} onChange={e => setPharmacy(e.target.value)} required>
            {pharmacies.map(p => <option key={p.id} value={p.id}>{p.name} — {p.city}</option>)}
          </select>
        </label>
        <label>Paiement
          <select value={pay} onChange={e => setPay(e.target.value as PaymentMethod)}>
            {(Object.keys(PAY) as PaymentMethod[]).map(k => <option key={k} value={k}>{PAY[k]}</option>)}
          </select>
        </label>

        <div className="stockedit">
          <span className="lbl">Articles</span>
          {lines.map((l, i) => {
            const st = stockOf(l.medicine_id);
            return (
              <div className="srow" key={i}>
                <select value={l.medicine_id} onChange={e => patch(i, { medicine_id: e.target.value })}>
                  {medicines.map(m => <option key={m.id} value={m.id}>{m.name} — stock {stockOf(m.id)}</option>)}
                </select>
                <input type="number" min={1} value={l.quantity} className={l.quantity > st ? 'bad' : ''}
                  onChange={e => patch(i, { quantity: parseInt(e.target.value) || 0 })} />
                <button type="button" className="icon-btn" disabled={lines.length === 1} onClick={() => setLines(ls => ls.filter((_, j) => j !== i))}><X size={16} /></button>
              </div>
            );
          })}
          <button type="button" className="btn sm ghost" disabled={!medicines.length}
            onClick={() => setLines(ls => [...ls, { medicine_id: medicines.find(m => !ls.some(l => l.medicine_id === m.id))?.id ?? medicines[0].id, quantity: 1 }])}>
            <Plus size={14} /> Ajouter un article
          </button>
        </div>

        {needsRx && (
          <label>Numéro d'ordonnance (obligatoire pour au moins un article)
            <input value={rx} onChange={e => setRx(e.target.value)} required placeholder="ex. ORD-2026-001" />
          </label>
        )}
        {!needsRx && (
          <label>Numéro d'ordonnance (facultatif)
            <input value={rx} onChange={e => setRx(e.target.value)} />
          </label>
        )}

        <div className="total-box">Total estimé <b>{fmtPrice(total)}</b></div>
        <div className="foot2">
          <button type="button" className="btn ghost" onClick={onClose}>Annuler</button>
          <button className="btn" disabled={busy || !ready}>{busy ? 'Enregistrement…' : 'Valider la vente'}</button>
        </div>
      </form>
    </Modal>
  );
}
