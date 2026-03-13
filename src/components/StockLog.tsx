import React from 'react';
import { 
  ArrowUpRight, 
  ArrowDownRight, 
  Search, 
  Filter, 
  Calendar,
  FileText,
  Download
} from 'lucide-react';
import { Card, Button, Badge } from './UI';

export const StockLog: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Goods Movement Log</h1>
          <p className="text-slate-500 dark:text-slate-400">Detailed history of all stock additions, sales, and transfers.</p>
        </div>
        <Button icon={Download}>Export Log</Button>
      </div>

      <Card className="p-4 flex flex-wrap gap-4 items-end">
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-bold text-slate-500 uppercase px-1">Date Range</span>
          <div className="relative">
            <Calendar className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              className="h-10 pl-10 pr-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-primary" 
              type="text" 
              defaultValue="Mar 01 - Mar 13, 2026"
            />
          </div>
        </div>
        <div className="flex flex-col gap-1.5">
          <span className="text-xs font-bold text-slate-500 uppercase px-1">Type</span>
          <select className="h-10 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-primary min-w-[140px]">
            <option>All Movements</option>
            <option>Purchase (In)</option>
            <option>Sales (Out)</option>
            <option>Returns</option>
            <option>Adjustments</option>
          </select>
        </div>
        <div className="flex-1">
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-bold text-slate-500 uppercase px-1">Search</span>
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                className="w-full h-10 pl-10 pr-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-primary" 
                placeholder="Search SKU, Invoice, or Batch..." 
              />
            </div>
          </div>
        </div>
        <Button variant="outline" icon={Filter}>Filters</Button>
      </Card>

      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Date & Time</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Reference</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Product</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Type</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Qty</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Balance</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {[
                { date: '13 Mar, 14:22', ref: '#INV-9821', product: 'Nike Air Max Legacy', sku: 'WS-NK-011', type: 'Sale', qty: -1, balance: 11, color: 'text-rose-500', icon: ArrowDownRight },
                { date: '13 Mar, 11:05', ref: '#PO-4421', product: 'Adidas Ultraboost 22', sku: 'WS-AD-089', type: 'Purchase', qty: 20, balance: 45, color: 'text-emerald-500', icon: ArrowUpRight },
                { date: '12 Mar, 16:45', ref: '#ADJ-102', product: 'Puma RS-X', sku: 'WS-PM-045', type: 'Adjustment', qty: -2, balance: 18, color: 'text-amber-500', icon: FileText },
                { date: '12 Mar, 10:30', ref: '#INV-9815', product: 'Vans Old Skool', sku: 'WS-VN-221', type: 'Sale', qty: -1, balance: 8, color: 'text-rose-500', icon: ArrowDownRight },
              ].map((log, i) => (
                <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4 text-sm text-slate-500">{log.date}</td>
                  <td className="px-6 py-4 font-bold text-sm text-primary">{log.ref}</td>
                  <td className="px-6 py-4">
                    <p className="font-semibold text-sm">{log.product}</p>
                    <code className="text-[10px] text-slate-400">{log.sku}</code>
                  </td>
                  <td className="px-6 py-4 text-center">
                    <div className="flex items-center justify-center gap-1.5">
                      <log.icon size={14} className={log.color} />
                      <span className="text-xs font-bold uppercase tracking-wider">{log.type}</span>
                    </div>
                  </td>
                  <td className={`px-6 py-4 text-right font-black ${log.color}`}>
                    {log.qty > 0 ? `+${log.qty}` : log.qty}
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-slate-900 dark:text-white">{log.balance}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </div>
  );
};
