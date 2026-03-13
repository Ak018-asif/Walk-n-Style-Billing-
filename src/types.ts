import { LucideIcon } from 'lucide-react';

export type View = 
  | 'dashboard' 
  | 'inventory' 
  | 'pos' 
  | 'suppliers' 
  | 'purchase-orders' 
  | 'customers' 
  | 'reports' 
  | 'accounts' 
  | 'stocks'
  | 'customer-profile'
  | 'stock-ageing'
  | 'stock-log'
  | 'physical-stock'
  | 'salesman-performance'
  | 'profit-loss'
  | 'product-entry'
  | 'gst-invoice';

export interface NavItem {
  id: View;
  label: string;
  icon: LucideIcon;
}

export interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  stock: number;
  size: string;
  color: string;
  category: string;
  brand: string;
  barcode: string;
  productCode: string;
}

export interface Transaction {
  id: string;
  customer: string;
  item: string;
  amount: number;
  status: 'Paid' | 'Pending' | 'Cancelled';
  time: string;
}

export interface Salesman {
  rank: number;
  name: string;
  sales: number;
  returns: number;
  commission: number;
  invoices: number;
  status: 'On Track' | 'Average' | 'Below Average';
}
