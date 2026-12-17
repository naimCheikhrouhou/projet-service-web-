import type { Data, Draft, EntityKey, PaymentMethod, Sale } from './types';

const API = '/api';

async function call<T>(method: string, path: string, body?: unknown): Promise<T> {
  const r = await fetch(API + path, {
    method,
    headers: body ? { 'Content-Type': 'application/json' } : undefined,
    body: body ? JSON.stringify(body) : undefined,
  });
  if (r.status === 204) return null as T;
  let j: any = null;
  try { j = await r.json(); } catch { /* corps vide */ }
  if (!r.ok) throw new Error(j?.message || j?.error || `Erreur HTTP ${r.status}`);
  return j as T;
}

export const loadAll = async (): Promise<Data> => {
  const [customers, medicines, pharmacies] = await Promise.all([
    call<Data['customers']>('GET', '/customers'),
    call<Data['medicines']>('GET', '/medicines'),
    call<Data['pharmacies']>('GET', '/pharmacies'),
  ]);
  // les ventes ne doivent pas empêcher l'affichage du reste si leur chargement échoue
  const sales = await call<Sale[]>('GET', '/sales').catch(() => [] as Sale[]);
  return { customers, medicines, pharmacies, sales };
};
export const create = (k: EntityKey, body: Draft) => call('POST', `/${k}`, body);
export const update = (k: EntityKey, id: string, body: Draft) => call('PUT', `/${k}/${encodeURIComponent(id)}`, body);
export const remove = (k: EntityKey, id: string) => call('DELETE', `/${k}/${encodeURIComponent(id)}`);

export const createSale = (body: Draft) => call<Sale>('POST', '/sales', body);
export const updatePayment = (id: string, payment_method: PaymentMethod) =>
  call<Sale>('PUT', `/sales/${encodeURIComponent(id)}/payment-method`, { payment_method });
export const cancelSale = (id: string) => call('DELETE', `/sales/${encodeURIComponent(id)}`);
