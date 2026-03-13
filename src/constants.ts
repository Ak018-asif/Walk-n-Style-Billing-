import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  BarChart3, 
  Wallet, 
  Boxes, 
  Truck,
  History,
  ClipboardCheck,
  TrendingUp,
  FileText,
  Monitor
} from 'lucide-react';
import { NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { id: 'dashboard', label: 'Main', icon: LayoutDashboard },
  { id: 'inventory', label: 'Inventory', icon: Package },
  { id: 'purchase-orders', label: 'Purchase', icon: ShoppingCart },
  { id: 'suppliers', label: 'Suppliers', icon: Truck },
  { id: 'pos', label: 'Sales', icon: Monitor },
  { id: 'customers', label: 'CRM', icon: Users },
  { id: 'reports', label: 'Reports', icon: BarChart3 },
  { id: 'accounts', label: 'Accounts', icon: Wallet },
  { id: 'stocks', label: 'Stocks', icon: Boxes },
];

export const SUB_NAV_ITEMS: Record<string, NavItem[]> = {
  inventory: [
    { id: 'inventory', label: 'Inventory Overview', icon: Package },
    { id: 'product-entry', label: 'New Product Entry', icon: ClipboardCheck },
    { id: 'physical-stock', label: 'Physical Stock Entry', icon: ClipboardCheck },
    { id: 'stock-ageing', label: 'Stock Ageing', icon: History },
    { id: 'stock-log', label: 'Goods Log', icon: Boxes },
  ],
  pos: [
    { id: 'pos', label: 'POS Terminal', icon: Monitor },
    { id: 'gst-invoice', label: 'GST Invoice', icon: FileText },
  ],
  reports: [
    { id: 'salesman-performance', label: 'Salesman Performance', icon: TrendingUp },
    { id: 'profit-loss', label: 'Profit & Loss', icon: FileText },
  ]
};
