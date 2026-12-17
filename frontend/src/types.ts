export interface Medicine {
  id: string; name: string; category: string; price: number; form?: string;
  requires_prescription?: boolean; barcode?: string; lab_id?: string;
}
export interface Customer {
  id: string; name: string; cin: string; phone: string; address?: string; chronic_diseases?: string[];
}
export interface StockLine { medicine_id: string; quantity: number }
export interface Pharmacy {
  id: string; name: string; address: string; city: string; phone: string; medicines_stock?: StockLine[];
}
export type EntityKey = 'medicines' | 'customers' | 'pharmacies';
export type Entity = Medicine | Customer | Pharmacy;
export interface Data { medicines: Medicine[]; customers: Customer[]; pharmacies: Pharmacy[]; sales: Sale[] }
export type Draft = Record<string, unknown>;

export interface SaleItem { medicine_id: string; quantity: number; unit_price?: number }
export interface Sale {
  id: string; customer_id: string; pharmacy_id: string; date?: string; items: SaleItem[];
  total: number; payment_method: PaymentMethod; prescription_id?: string;
}
export type PaymentMethod = 'cash' | 'card' | 'insurance';
export type Tab = EntityKey | 'sales';
