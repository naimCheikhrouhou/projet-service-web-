import { AnimatePresence, motion } from 'framer-motion';
import { Banknote, CreditCard, ShieldCheck, Undo2 } from 'lucide-react';
import { fmtPrice } from '../entities';
import type { Customer, Medicine, PaymentMethod, Pharmacy, Sale } from '../types';

export const PAY: Record<PaymentMethod, string> = { cash: 'Espèces', card: 'Carte bancaire', insurance: 'Assurance (CNAM)' };
const payIcon = (m: PaymentMethod) => m === 'cash' ? <Banknote size={14} /> : m === 'card' ? <CreditCard size={14} /> : <ShieldCheck size={14} />;

const fmtDate = (d?: string) => {
  if (!d) return '—';
  const x = new Date(d);
  return isNaN(+x) ? d : x.toLocaleString('fr-FR', { dateStyle: 'medium', timeStyle: 'short' });
};

interface Props {
  sales: Sale[]; customers: Customer[]; pharmacies: Pharmacy[]; medicines: Medicine[]; q: string;
  onPay: (id: string, m: PaymentMethod) => void; onCancel: (s: Sale) => void;
}

export default function SalesView({ sales, customers, pharmacies, medicines, q, onPay, onCancel }: Props) {
  const cName = (id: string) => customers.find(c => c.id === id)?.name ?? id;
  const pName = (id: string) => pharmacies.find(p => p.id === id)?.name ?? id;
  const mName = (id: string) => medicines.find(m => m.id === id)?.name ?? id;
  const needle = q.trim().toLowerCase();
  const list = sales.filter(s => !needle || (JSON.stringify(s) + cName(s.customer_id) + pName(s.pharmacy_id)).toLowerCase().includes(needle));
  const revenue = list.reduce((n, s) => n + (s.total || 0), 0);

  return (
    <>
      <div className="title">
        <h2>Historique des ventes</h2>
        <div className="tools"><span className="count">{list.length} vente{list.length > 1 ? 's' : ''} · CA {fmtPrice(revenue)}</span></div>
      </div>
      <motion.section className="grid sales" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.05 } } }}>
        <AnimatePresence mode="popLayout">
          {list.map(s => (
            <motion.article key={s.id} layout className="card"
              variants={{ hidden: { opacity: 0, y: 24 }, show: { opacity: 1, y: 0 } }} exit={{ opacity: 0, scale: 0.9 }} whileHover={{ y: -5 }}>
              <div className="body">
                <div className="sale-head"><span className="brand">Vente {s.id}</span><span className="meta">{fmtDate(s.date)}</span></div>
                <h3>{cName(s.customer_id)}</h3>
                <div className="meta">🏥 {pName(s.pharmacy_id)}</div>
                <ul className="lines">
                  {s.items.map(i => (
                    <li key={i.medicine_id}><span>{mName(i.medicine_id)} × {i.quantity}</span><b>{fmtPrice((i.unit_price ?? 0) * i.quantity)}</b></li>
                  ))}
                </ul>
                {s.prescription_id && <span className="tag">📄 Ordonnance {s.prescription_id}</span>}
                <div className="pay">{payIcon(s.payment_method)}
                  <select value={s.payment_method} onChange={e => onPay(s.id, e.target.value as PaymentMethod)}>
                    {(Object.keys(PAY) as PaymentMethod[]).map(k => <option key={k} value={k}>{PAY[k]}</option>)}
                  </select>
                </div>
                <div className="price">{fmtPrice(s.total)}</div>
              </div>
              <div className="acts">
                <button className="btn sm ghost danger" onClick={() => onCancel(s)}><Undo2 size={14} /> Annuler (restituer le stock)</button>
              </div>
            </motion.article>
          ))}
        </AnimatePresence>
        {!list.length && (
          <motion.div className="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
            <div>🧾</div><p>{q ? `Aucun résultat pour « ${q} ».` : 'Aucune vente pour le moment. Cliquez sur « Nouvelle vente ».'}</p>
          </motion.div>
        )}
      </motion.section>
    </>
  );
}
