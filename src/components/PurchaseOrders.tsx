import React from 'react';
import { 
  ShoppingCart, 
  Plus, 
  Search, 
  Filter, 
  Calendar,
  FileText,
  Download,
  ChevronRight,
  Clock
} from 'lucide-react';
import { Card, Button, Badge } from './UI';

export const PurchaseOrders: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Purchase Orders</h1>
          <p className="text-slate-500 dark:text-slate-400">Track procurement lifecycle from draft to delivery.</p>
        </div>
        <Button icon={Plus}>Create Purchase Order</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card className="p-6 border-l-4 border-l-blue-500">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Drafts</p>
          <h3 className="text-2xl font-black">12</h3>
        </Card>
        <Card className="p-6 border-l-4 border-l-amber-500">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Sent to Vendor</p>
          <h3 className="text-2xl font-black">8</h3>
        </Card>
        <Card className="p-6 border-l-4 border-l-emerald-500">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Received</p>
          <h3 className="text-2xl font-black">45</h3>
        </Card>
        <Card className="p-6 border-l-4 border-l-rose-500">
          <p className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">Overdue</p>
          <h3 className="text-2xl font-black">3</h3>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex flex-wrap gap-4 items-center justify-between">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              className="w-full h-10 pl-10 pr-4 bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-sm" 
              placeholder="Search PO#, Supplier, or Item..." 
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm" icon={Filter}>Filter</Button>
            <Button variant="outline" size="sm" icon={Download}>Export</Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">PO Number</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Supplier</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Order Date</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Expected</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Amount</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {[
                { id: '#PO-2026-0442', supplier: 'Global Footwear Ltd', date: '12 Mar 2026', expected: '18 Mar 2026', amount: '₹1,24,500', status: 'Sent', variant: 'warning' },
                { id: '#PO-2026-0441', supplier: 'Leather World Co.', date: '10 Mar 2026', expected: '15 Mar 2026', amount: '₹85,000', status: 'Partial', variant: 'info' },
                { id: '#PO-2026-0440', supplier: 'Comfort Sole Pvt Ltd', date: '08 Mar 2026', expected: '12 Mar 2026', amount: '₹42,000', status: 'Received', variant: 'success' },
                { id: '#PO-2026-0439', supplier: 'Elite Imports', date: '01 Mar 2026', expected: '05 Mar 2026', amount: '₹2,10,000', status: 'Overdue', variant: 'danger' },
              ].map((po, i) => (
                <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group cursor-pointer">
                  <td className="px-6 py-4 font-bold text-sm text-primary">{po.id}</td>
                  <td className="px-6 py-4 font-semibold text-sm">{po.supplier}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">{po.date}</td>
                  <td className="px-6 py-4 text-sm text-slate-500">
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} className={po.variant === 'danger' ? 'text-rose-500' : 'text-slate-400'} />
                      {po.expected}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right font-black text-slate-900 dark:text-white">{po.amount}</td>
                  <td className="px-6 py-4 text-center">
                    <Badge variant={po.variant as any}>{po.status}</Badge>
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
