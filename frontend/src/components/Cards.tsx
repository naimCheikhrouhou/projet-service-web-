import { motion, type Variants } from 'framer-motion';
import { Pencil, Trash2, Phone, MapPin, IdCard } from 'lucide-react';
import { fmtPrice, formIcon, initials } from '../entities';
import type { Customer, Entity, EntityKey, Medicine, Pharmacy } from '../types';

const item: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.96 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: 'spring', stiffness: 260, damping: 24 } },
  exit: { opacity: 0, scale: 0.9, transition: { duration: 0.15 } },
};

interface Props {
  kind: EntityKey; data: Entity; medName: (id: string) => string;
  onEdit: () => void; onDelete: () => void;
}

function Actions({ onEdit, onDelete }: Pick<Props, 'onEdit' | 'onDelete'>) {
  return (
    <div className="acts">
      <button className="btn sm ghost" onClick={onEdit}><Pencil size={14} /> Modifier</button>
      <button className="btn sm ghost danger" onClick={onDelete}><Trash2 size={14} /> Supprimer</button>
    </div>
  );
}

export default function EntityCard({ kind, data, medName, onEdit, onDelete }: Props) {
  let content;
  if (kind === 'medicines') {
    const m = data as Medicine;
    content = (
      <>
        <div className="thumb"><motion.span whileHover={{ rotate: [0, -12, 12, 0], scale: 1.15 }}>{formIcon(m.form)}</motion.span>
          <span className={'badge ' + (m.requires_prescription ? '' : 'ok')}>{m.requires_prescription ? 'ORDONNANCE' : 'LIBRE'}</span></div>
        <div className="body"><span className="brand">{m.category}</span><h3>{m.name}</h3>
          <div className="meta">{m.form || '—'} · Réf. {m.id}</div>
          <div className="meta">Labo {m.lab_id || '—'} · {m.barcode || ''}</div>
          <div className="price">{fmtPrice(m.price)} <small>TTC</small></div></div>
      </>
    );
  } else if (kind === 'customers') {
    const c = data as Customer;
    content = (
      <>
        <motion.div className="avatar" whileHover={{ scale: 1.12, rotate: 6 }}>{initials(c.name)}</motion.div>
        <div className="body"><span className="brand">Client {c.id}</span><h3>{c.name}</h3>
          <div className="meta"><IdCard size={13} /> CIN {c.cin}</div>
          <div className="meta"><Phone size={13} /> {c.phone}</div>
          <div className="meta"><MapPin size={13} /> {c.address || '—'}</div>
          <div className="stock">{c.chronic_diseases?.length
            ? c.chronic_diseases.map(d => <span key={d} className="tag">{d}</span>)
            : <span className="tag none">Aucune maladie chronique</span>}</div></div>
      </>
    );
  } else {
    const p = data as Pharmacy;
    content = (
      <>
        <div className="thumb"><motion.span whileHover={{ scale: 1.15 }}>🏥</motion.span><span className="badge ok">{p.city}</span></div>
        <div className="body"><span className="brand">Pharmacie {p.id}</span><h3>{p.name}</h3>
          <div className="meta"><MapPin size={13} /> {p.address}</div>
          <div className="meta"><Phone size={13} /> {p.phone}</div>
          <div className="stock">{p.medicines_stock?.length
            ? p.medicines_stock.map(s => <span key={s.medicine_id} className={'tag ' + (s.quantity < 10 ? 'low' : '')}>{medName(s.medicine_id)} × {s.quantity}</span>)
            : <span className="tag none">Stock vide</span>}</div></div>
      </>
    );
  }
  return (
    <motion.article layout variants={item} exit="exit" className="card" whileHover={{ y: -5 }}>
      {content}
      <Actions onEdit={onEdit} onDelete={onDelete} />
    </motion.article>
  );
}
