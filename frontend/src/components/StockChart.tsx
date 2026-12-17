import { motion } from 'framer-motion';
import type { Pharmacy } from '../types';

/** Histogramme animé : unités en stock par pharmacie. */
export default function StockChart({ pharmacies }: { pharmacies: Pharmacy[] }) {
  const rows = pharmacies.map(p => ({ name: p.name, total: (p.medicines_stock ?? []).reduce((a, s) => a + s.quantity, 0) }))
    .sort((a, b) => b.total - a.total).slice(0, 6);
  const max = Math.max(1, ...rows.map(r => r.total));
  if (!rows.length) return null;
  return (
    <section className="chart panel">
      <h4>📊 Stock par pharmacie</h4>
      {rows.map((r, i) => (
        <div className="bar-row" key={r.name}>
          <span className="bar-name">{r.name}</span>
          <div className="bar-track">
            <motion.div className="bar-fill" initial={{ width: 0 }} animate={{ width: `${(r.total / max) * 100}%` }}
              transition={{ duration: 0.8, delay: i * 0.08, ease: 'easeOut' }} />
          </div>
          <b>{r.total}</b>
        </div>
      ))}
    </section>
  );
}
