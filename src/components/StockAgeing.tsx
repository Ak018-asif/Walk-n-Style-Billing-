import React from 'react';
import { 
  Search, 
  Filter, 
  Download, 
  ChevronLeft, 
  ChevronRight,
  History,
  MoreVertical
} from 'lucide-react';
import { Card, Button, Badge } from './UI';

export const StockAgeing: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex flex-col gap-1">
        <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Stock Ageing Report</h1>
        <p className="text-slate-500 dark:text-slate-400">Inventory health analysis and dead stock tracking.</p>
      </div>

      {/* Summary Cards */}
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
        {[
          { label: '0-30 Days', skus: '142', value: '₹4.2L', color: 'bg-emerald-50 text-emerald-700 border-emerald-100' },
          { label: '31-60 Days', skus: '85', value: '₹2.1L', color: 'bg-green-50 text-green-700 border-green-100' },
          { label: '61-90 Days', skus: '64', value: '₹1.8L', color: 'bg-amber-50 text-amber-700 border-amber-100' },
          { label: '91-180 Days', skus: '42', value: '₹1.2L', color: 'bg-orange-50 text-orange-700 border-orange-100' },
          { label: '181-365 Days', skus: '28', value: '₹0.9L', color: 'bg-rose-50 text-rose-700 border-rose-100' },
          { label: 'Dead (>365)', skus: '15', value: '₹0.4L', color: 'bg-rose-900 text-white border-rose-950' },
        ].map((bucket, i) => (
          <div key={i} className={`${bucket.color} rounded-xl p-4 shadow-sm border`}>
            <p className="text-[10px] font-bold uppercase tracking-wider opacity-70">{bucket.label}</p>
            <p className="text-xl font-black mt-1">{bucket.skus} SKUs</p>
            <p className="text-sm font-medium">{bucket.value} Value</p>
          </div>
        ))}
      </div>

      {/* Filters */}
      <Card className="p-4 flex flex-wrap items-end justify-between gap-4">
        <div className="flex flex-wrap gap-4 items-end">
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-bold text-slate-500 uppercase px-1">Brand</span>
            <select className="rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:ring-primary min-w-[140px] h-10 px-3">
              <option>All Brands</option>
              <option>Nike</option>
              <option>Adidas</option>
            </select>
          </div>
          <div className="flex flex-col gap-1.5">
            <span className="text-xs font-bold text-slate-500 uppercase px-1">Category</span>
            <select className="rounded-lg border-slate-200 dark:border-slate-700 bg-slate-50 dark:bg-slate-800 text-sm focus:ring-primary min-w-[140px] h-10 px-3">
              <option>All Categories</option>
              <option>Sports</option>
              <option>Formal</option>
            </select>
          </div>
          <Button variant="outline" icon={Filter}>More Filters</Button>
        </div>
        <Button icon={Download}>Export CSV</Button>
      </Card>

      {/* Table */}
      <Card className="overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                <th className="px-4 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">SKU Code</th>
                <th className="px-4 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Product Name</th>
                <th className="px-4 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Brand</th>
                <th className="px-4 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Color/Size</th>
                <th className="px-4 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Qty</th>
                <th className="px-4 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Days</th>
                <th className="px-4 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Bucket</th>
                <th className="px-4 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Value</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {[
                { sku: 'WS-NK-2023-011', name: 'Nike Air Max Legacy', brand: 'Nike', spec: 'Black / 9', qty: 12, days: 382, bucket: 'Dead Stock', value: '₹50,400', dead: true },
                { sku: 'WS-AD-2024-089', name: 'Adidas Ultraboost 22', brand: 'Adidas', spec: 'White / 8', qty: 45, days: 12, bucket: '0-30 Days', value: '₹3,82,500', dead: false },
                { sku: 'WS-PM-2024-045', name: 'Puma RS-X Reinvent', brand: 'Puma', spec: 'Pastel / 7', qty: 18, days: 78, bucket: '61-90 Days', value: '₹57,600', dead: false },
              ].map((row, i) => (
                <tr key={i} className={`${row.dead ? 'bg-rose-50/50 dark:bg-rose-900/10' : ''} hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors`}>
                  <td className="px-4 py-4 font-mono text-xs text-slate-600 dark:text-slate-400">{row.sku}</td>
                  <td className="px-4 py-4 font-semibold text-sm">{row.name}</td>
                  <td className="px-4 py-4 text-sm">{row.brand}</td>
                  <td className="px-4 py-4 text-sm text-slate-500">{row.spec}</td>
                  <td className="px-4 py-4 text-sm text-right font-medium">{row.qty}</td>
                  <td className={`px-4 py-4 text-sm text-center font-bold ${row.dead ? 'text-rose-600' : ''}`}>{row.days}</td>
                  <td className="px-4 py-4">
                    <Badge variant={row.dead ? 'danger' : 'success'}>{row.bucket}</Badge>
                  </td>
                  <td className="px-4 py-4 text-sm text-right font-bold">{row.value}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-4 py-4 bg-slate-50 dark:bg-slate-800/50 border-t border-slate-200 dark:border-slate-800 flex items-center justify-between">
          <p className="text-xs text-slate-500 font-medium">Showing 1 to 5 of 326 entries</p>
          <div className="flex gap-1">
            <Button size="sm" variant="outline" icon={ChevronLeft} />
            <Button size="sm">1</Button>
            <Button size="sm" variant="outline">2</Button>
            <Button size="sm" variant="outline">3</Button>
            <Button size="sm" variant="outline" icon={ChevronRight} />
          </div>
        </div>
      </Card>
    </div>
  );
};
