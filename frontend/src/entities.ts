import type { EntityKey } from './types';

export type FieldType = 'text' | 'number' | 'bool' | 'list' | 'stock';
export interface Field { k: string; l: string; t?: FieldType; req?: boolean }
export interface EntityDef {
  label: string; single: string; icon: string; sub: string; fields: Field[];
}

export const ENTITIES: Record<EntityKey, EntityDef> = {
  medicines: {
    label: 'Médicaments', single: 'médicament', icon: '💊',
    sub: 'Catalogue des médicaments avec prix et ordonnance',
    fields: [
      { k: 'name', l: 'Nom', req: true }, { k: 'category', l: 'Catégorie', req: true },
      { k: 'price', l: 'Prix (TND)', t: 'number', req: true },
      { k: 'form', l: 'Forme (tablet, syrup, inhaler…)' },
      { k: 'requires_prescription', l: 'Nécessite une ordonnance', t: 'bool' },
      { k: 'barcode', l: 'Code-barres' }, { k: 'lab_id', l: 'Laboratoire (ex. L001)' },
    ],
  },
  customers: {
    label: 'Clients', single: 'client', icon: '👥',
    sub: 'Fichier clients avec CIN, contact et maladies chroniques',
    fields: [
      { k: 'name', l: 'Nom', req: true }, { k: 'cin', l: 'CIN (8 chiffres)', req: true },
      { k: 'phone', l: 'Téléphone (8 à 15 chiffres)', req: true }, { k: 'address', l: 'Adresse' },
      { k: 'chronic_diseases', l: 'Maladies chroniques (séparées par des virgules)', t: 'list' },
    ],
  },
  pharmacies: {
    label: 'Pharmacies', single: 'pharmacie', icon: '🏥',
    sub: 'Pharmacies partenaires et stock de médicaments',
    fields: [
      { k: 'name', l: 'Nom', req: true }, { k: 'address', l: 'Adresse', req: true },
      { k: 'city', l: 'Ville', req: true }, { k: 'phone', l: 'Téléphone (8 à 15 chiffres)', req: true },
      { k: 'medicines_stock', l: 'Stock de médicaments', t: 'stock' },
    ],
  },
};

export const fmtPrice = (v?: number) => Number(v || 0).toFixed(3).replace('.', ',') + ' TND';
export const initials = (n: string) => n.split(/\s+/).slice(0, 2).map(w => w[0]).join('').toUpperCase() || '?';
export const formIcon = (f?: string) =>
  ({ tablet: '💊', syrup: '🧴', inhaler: '🫁', injection: '💉', cream: '🧴', drops: '💧' } as Record<string, string>)[
    String(f ?? '').toLowerCase()] || '💊';
