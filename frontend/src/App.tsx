import { useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, LayoutGroup, motion } from 'framer-motion';
import { Moon, Plus, Search, Sun } from 'lucide-react';
import * as api from './api';
import { ENTITIES } from './entities';
import type { Data, Draft, Entity, EntityKey, PaymentMethod, Sale, Tab } from './types';
import EntityCard from './components/Cards';
import FormModal from './components/FormModal';
import ConfirmModal from './components/ConfirmModal';
import Toasts, { type ToastMsg } from './components/Toasts';
import CountUp from './components/CountUp';
import StockChart from './components/StockChart';
import SalesView from './components/SalesView';
import SaleModal from './components/SaleModal';

const EMPTY: Data = { customers: [], medicines: [], pharmacies: [], sales: [] };
const KEYS = Object.keys(ENTITIES) as EntityKey[];
type Status = 'loading' | 'up' | 'down';
let toastId = 0;

export default function App() {
  const [data, setData] = useState<Data>(EMPTY);
  const [tab, setTab] = useState<Tab>('medicines');
  const cur: EntityKey = tab === 'sales' ? 'medicines' : tab; // onglet « liste » courant (typé)
  const [saleForm, setSaleForm] = useState(false);
  const [cancelSale, setCancelSale] = useState<Sale | null>(null);
  const [q, setQ] = useState('');
  const [sort, setSort] = useState<'name' | 'id'>('name');
  const [onlyRx, setOnlyRx] = useState(false);
  const [status, setStatus] = useState<Status>('loading');
  const [toasts, setToasts] = useState<ToastMsg[]>([]);
  const [form, setForm] = useState<{ item: Entity | null } | null>(null);
  const [del, setDel] = useState<Entity | null>(null);
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem('theme') === 'dark'; } catch { return false; }
  });

  useEffect(() => {
    document.documentElement.dataset.theme = dark ? 'dark' : 'light';
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch { /* ignoré */ }
  }, [dark]);

  const toast = useCallback((text: string, ok: boolean) => {
    const id = ++toastId;
    setToasts(t => [...t, { id, text, ok }]);
    setTimeout(() => setToasts(t => t.filter(x => x.id !== id)), ok ? 2500 : 6000);
  }, []);

  const reload = useCallback(async () => {
    try { setData(await api.loadAll()); setStatus('up'); }
    catch (e) { setStatus('down'); toast((e as Error).message, false); }
  }, [toast]);
  useEffect(() => { reload(); }, [reload]);

  const medName = (id: string) => data.medicines.find(m => m.id === id)?.name ?? id;
  const def = ENTITIES[cur];
  const hero = tab === 'sales' ? { icon: '🧾', label: 'Ventes', single: 'vente', sub: 'Ventes avec décrément automatique du stock (transaction MongoDB)' } : def;
  const stockTotal = data.pharmacies.reduce((n, p) => n + (p.medicines_stock ?? []).reduce((a, s) => a + s.quantity, 0), 0);
  const lowStock = data.pharmacies.reduce((n, p) => n + (p.medicines_stock ?? []).filter(s => s.quantity < 10).length, 0);

  const list = useMemo(() => {
    const needle = q.trim().toLowerCase();
    let l: Entity[] = data[cur].filter(x => !needle || JSON.stringify(x).toLowerCase().includes(needle));
    if (cur === 'medicines' && onlyRx) l = l.filter(x => (x as { requires_prescription?: boolean }).requires_prescription);
    return [...l].sort((a, b) => sort === 'id' ? a.id.localeCompare(b.id) : a.name.localeCompare(b.name));
  }, [data, cur, q, sort, onlyRx]);

  const save = async (body: Draft, id?: string) => {
    try {
      if (id) await api.update(cur, id, body); else await api.create(cur, body);
      setForm(null); toast('Enregistré.', true); reload();
    } catch (e) { toast((e as Error).message, false); }
  };
  const confirmDelete = async () => {
    if (!del) return;
    try { await api.remove(cur, del.id); toast('Supprimé.', true); reload(); }
    catch (e) { toast((e as Error).message, false); }
    setDel(null);
  };

  const saveSale = async (body: Draft) => {
    try { await api.createSale(body); setSaleForm(false); toast('Vente enregistrée, stock mis à jour.', true); reload(); }
    catch (e) { toast((e as Error).message, false); }
  };
  const changePay = async (id: string, m: PaymentMethod) => {
    try { await api.updatePayment(id, m); toast('Mode de paiement modifié.', true); reload(); }
    catch (e) { toast((e as Error).message, false); }
  };
  const doCancel = async () => {
    if (!cancelSale) return;
    try { await api.cancelSale(cancelSale.id); toast('Vente annulée, stock restitué.', true); reload(); }
    catch (e) { toast((e as Error).message, false); }
    setCancelSale(null);
  };

  const stats: { go: Tab; icon: string; value: number; label: string }[] = [
    { go: 'sales', icon: '🧾', value: data.sales.length, label: 'Ventes' },
    { go: 'customers', icon: '👥', value: data.customers.length, label: 'Clients' },
    { go: 'medicines', icon: '💊', value: data.medicines.length, label: 'Médicaments' },
    { go: 'pharmacies', icon: '🏥', value: data.pharmacies.length, label: 'Pharmacies' },
    { go: 'pharmacies', icon: '📦', value: stockTotal, label: 'Unités en stock' },
  ];

  return (
    <>
      <div className="top">🚚 Bienvenue sur <b>PharmaSim</b> — gérez vos clients, médicaments et pharmacies en un seul endroit</div>

      <header>
        <div className="head">
          <a className="logo" href="/"><motion.span className="ic" whileHover={{ rotate: 360 }} transition={{ duration: 0.6 }}>💊</motion.span>PharmaSim</a>
          <div className="search">
            <Search size={17} />
            <input type="search" placeholder="Rechercher un client, un médicament, une pharmacie…" value={q} onChange={e => setQ(e.target.value)} />
          </div>
          <div className="pill"><span className={'dot ' + (status === 'loading' ? '' : status)} />
            {status === 'loading' ? 'Connexion…' : status === 'up' ? 'MongoDB connectée' : 'Serveur / MongoDB injoignable'}</div>
          <button className="icon-btn theme" onClick={() => setDark(d => !d)} aria-label="Changer de thème">
            <AnimatePresence mode="wait" initial={false}>
              <motion.span key={String(dark)} initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }} transition={{ duration: 0.2 }}>
                {dark ? <Sun size={18} /> : <Moon size={18} />}
              </motion.span>
            </AnimatePresence>
          </button>
        </div>
      </header>

      <nav>
        <LayoutGroup>
          <div className="menu">
            {KEYS.map(k => (
              <button key={k} className={tab === k ? 'on' : ''} onClick={() => { setTab(k); setQ(''); setOnlyRx(false); }}>
                {ENTITIES[k].icon} {ENTITIES[k].label}
                {tab === k && <motion.span layoutId="underline" className="underline" />}
              </button>
            ))}
            <button className={tab === 'sales' ? 'on' : ''} onClick={() => { setTab('sales'); setQ(''); }}>
              🧾 Ventes
              {tab === 'sales' && <motion.span layoutId="underline" className="underline" />}
            </button>
          </div>
        </LayoutGroup>
      </nav>

      <main>
        <AnimatePresence mode="wait">
          <motion.section key={tab} className="hero" initial={{ opacity: 0, y: -16 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 16 }} transition={{ duration: 0.25 }}>
            <div><h1>{hero.icon} {hero.label}</h1><p>{hero.sub}</p></div>
            <motion.button className="btn white" whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.95 }} onClick={() => (tab === 'sales' ? setSaleForm(true) : setForm({ item: null }))}>
              <Plus size={16} /> {tab === 'sales' ? 'Nouvelle vente' : `Nouveau ${def.single}`}
            </motion.button>
          </motion.section>
        </AnimatePresence>

        <div className="stats">
          {stats.map((s, i) => (
            <motion.div key={i} className="stat" onClick={() => setTab(s.go)}
              initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: i * 0.07 }} whileHover={{ y: -4 }}>
              <div className="i">{s.icon}</div>
              <div><b><CountUp value={s.value} /></b><small>{s.label}</small></div>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {lowStock > 0 && (
            <motion.div className="alert" initial={{ opacity: 0, height: 0 }} animate={{ opacity: 1, height: 'auto' }} exit={{ opacity: 0, height: 0 }}>
              ⚠️ {lowStock} ligne{lowStock > 1 ? 's' : ''} de stock faible (&lt; 10 unités) dans vos pharmacies.
            </motion.div>
          )}
        </AnimatePresence>

        {tab === 'pharmacies' && <StockChart pharmacies={data.pharmacies} />}

        {tab === 'sales' ? (
          <SalesView sales={data.sales} customers={data.customers} pharmacies={data.pharmacies} medicines={data.medicines} q={q} onPay={changePay} onCancel={setCancelSale} />
        ) : (
          <>
        <div className="title">
          <h2>Liste des {def.label.toLowerCase()}</h2>
          <div className="tools">
            {cur === 'medicines' && (
              <label className="chip"><input type="checkbox" checked={onlyRx} onChange={e => setOnlyRx(e.target.checked)} /> Ordonnance seulement</label>
            )}
            <select value={sort} onChange={e => setSort(e.target.value as 'name' | 'id')}>
              <option value="name">Tri : nom</option><option value="id">Tri : référence</option>
            </select>
            <span className="count">{list.length} résultat{list.length > 1 ? 's' : ''}</span>
          </div>
        </div>

        {status === 'loading' ? (
          <div className="grid">{Array.from({ length: 6 }, (_, i) => <div key={i} className="card skeleton" />)}</div>
        ) : (
          <motion.section key={cur} className="grid" initial="hidden" animate="show" variants={{ show: { transition: { staggerChildren: 0.05 } } }}>
            <AnimatePresence mode="popLayout">
              {list.map(x => (
                <EntityCard key={x.id} kind={cur} data={x} medName={medName} onEdit={() => setForm({ item: x })} onDelete={() => setDel(x)} />
              ))}
            </AnimatePresence>
            {!list.length && (
              <motion.div className="empty" initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
                <div>{def.icon}</div><p>{q ? `Aucun résultat pour « ${q} ».` : `Aucun ${def.single} pour le moment.`}</p>
              </motion.div>
            )}
          </motion.section>
        )}
          </>
        )}
      </main>

      <div className="perks"><div className="in">
        {[['🗄️', 'Données MongoDB', 'Base PharmaSim, accès direct'], ['🔗', 'API REST', 'Service web JAX-RS / Jersey'],
          ['📦', 'Suivi des stocks', 'Quantités par pharmacie'], ['✅', 'Validation', 'CIN, téléphone, références']].map(([i, t, s]) => (
          <div className="perk" key={t}><span className="i">{i}</span><div><b>{t}</b><span>{s}</span></div></div>
        ))}
      </div></div>

      <footer>
        <div className="foot">
          <div><h4>💊 PharmaSim</h4><p>Application de gestion de parapharmacie : clients, médicaments, pharmacies et stocks.</p></div>
          <div><h4>Gestion</h4><ul><li>Clients</li><li>Médicaments</li><li>Pharmacies</li><li>Ventes</li></ul></div>
          <div><h4>Technique</h4><ul><li>Java · Jersey · Grizzly</li><li>React · TypeScript</li><li>API : <a href="/api/health">/api/health</a></li></ul></div>
          <div><h4>Projet</h4><ul><li>Service Web</li><li>Tunisie 🇹🇳</li></ul></div>
        </div>
        <div className="copy">© 2026 PharmaSim — Projet Service Web</div>
      </footer>

      <AnimatePresence>
        {form && <FormModal key="f" kind={cur} item={form.item} medicines={data.medicines} onClose={() => setForm(null)} onSave={save} />}
        {saleForm && <SaleModal key="s" customers={data.customers} pharmacies={data.pharmacies} medicines={data.medicines} onClose={() => setSaleForm(false)} onSave={saveSale} />}
        {cancelSale && <ConfirmModal key="c" yesLabel="Annuler la vente" text={`Annuler la vente « ${cancelSale.id} » ? Le stock de la pharmacie sera restitué.`} onYes={doCancel} onClose={() => setCancelSale(null)} />}
        {del && <ConfirmModal key="d" text={`Supprimer ${def.single} « ${del.id} » ? Cette action est définitive.`} onYes={confirmDelete} onClose={() => setDel(null)} />}
      </AnimatePresence>
      <Toasts items={toasts} />
    </>
  );
}
