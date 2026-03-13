import React from 'react';
import { 
  Truck, 
  Plus, 
  Search, 
  Phone, 
  Mail, 
  MapPin, 
  ChevronRight,
  PackageCheck
} from 'lucide-react';
import { Card, Button, Badge } from './UI';

export const Suppliers: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Supplier Management</h1>
          <p className="text-slate-500 dark:text-slate-400">Manage vendors, procurement history, and outstanding balances.</p>
        </div>
        <Button icon={Plus}>Add New Supplier</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 flex items-center gap-4">
          <div className="size-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <Truck size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Active Suppliers</p>
            <h3 className="text-2xl font-black">42</h3>
          </div>
        </Card>
        <Card className="p-6 flex items-center gap-4">
          <div className="size-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
            <PackageCheck size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Pending Deliveries</p>
            <h3 className="text-2xl font-black">8</h3>
          </div>
        </Card>
        <Card className="p-6 flex items-center gap-4">
          <div className="size-12 rounded-xl bg-rose-100 text-rose-600 flex items-center justify-center">
            <Truck size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Total Payables</p>
            <h3 className="text-2xl font-black">₹8.4L</h3>
          </div>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              className="w-full h-9 pl-9 pr-4 bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-xs" 
              placeholder="Search suppliers..."
            />
          </div>
          <Button variant="outline" size="sm">Filter by Category</Button>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Supplier</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Contact Details</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Category</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Balance</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {[
                { name: 'Global Footwear Ltd', contact: 'Rajesh Khanna', email: 'sales@globalfootwear.com', phone: '+91 98222 11100', category: 'Premium Sports', balance: '₹1,42,000', status: 'Active', variant: 'success' },
                { name: 'Leather World Co.', contact: 'Amit Shah', email: 'amit@leatherworld.in', phone: '+91 99000 88776', category: 'Formal Leather', balance: '₹85,500', status: 'Active', variant: 'success' },
                { name: 'Comfort Sole Pvt Ltd', contact: 'Sanjay Dutt', email: 'sanjay@comfortsole.com', phone: '+91 91111 22233', category: 'Casual/Sandals', balance: '₹0', status: 'On Hold', variant: 'warning' },
                { name: 'Elite Imports', contact: 'Manoj Bajpayee', email: 'manoj@eliteimports.com', phone: '+91 95555 66677', category: 'Imported Brands', balance: '₹4,20,000', status: 'Active', variant: 'success' },
              ].map((supplier, i) => (
                <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group cursor-pointer">
                  <td className="px-6 py-4">
                    <p className="font-bold text-sm">{supplier.name}</p>
                    <p className="text-[10px] text-slate-400 uppercase font-bold">Contact: {supplier.contact}</p>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Mail size={12} /> {supplier.email}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Phone size={12} /> {supplier.phone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <Badge variant="info">{supplier.category}</Badge>
                  </td>
                  <td className="px-6 py-4 text-right font-black text-slate-900 dark:text-white">{supplier.balance}</td>
                  <td className="px-6 py-4 text-center">
                    <Badge variant={supplier.variant as any}>{supplier.status}</Badge>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <Button variant="ghost" size="sm" icon={ChevronRight} />
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
