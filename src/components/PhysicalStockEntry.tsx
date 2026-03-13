import React from 'react';
import { 
  Plus, 
  Trash2, 
  Save, 
  RefreshCw, 
  Search, 
  Barcode,
  CheckCircle2
} from 'lucide-react';
import { Card, Button, Badge } from './UI';

export const PhysicalStockEntry: React.FC = () => {
  const [entries, setEntries] = React.useState([
    { id: 1, sku: 'WS-NK-2023-011', name: 'Nike Air Max Legacy', size: '9', color: 'Black', systemQty: 12, physicalQty: 12, diff: 0 },
    { id: 2, sku: 'WS-AD-2024-089', name: 'Adidas Ultraboost 22', size: '8', color: 'White', systemQty: 45, physicalQty: 43, diff: -2 },
  ]);

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Physical Stock Entry</h1>
          <p className="text-slate-500 dark:text-slate-400">Verify and reconcile physical inventory with system records.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" icon={RefreshCw}>Reset Form</Button>
          <Button icon={Save}>Finalize Audit</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Entry Form */}
        <Card className="lg:col-span-1 p-6 h-fit sticky top-24">
          <h3 className="text-sm font-bold uppercase tracking-widest text-slate-400 mb-6">Quick Scan</h3>
          <div className="space-y-4">
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase">Scan Barcode / SKU</label>
              <div className="relative">
                <Barcode className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                <input 
                  className="w-full h-10 pl-10 pr-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-primary" 
                  placeholder="Scan item..." 
                  autoFocus
                />
              </div>
            </div>
            <div className="flex flex-col gap-1.5">
              <label className="text-xs font-bold text-slate-600 uppercase">Physical Quantity</label>
              <input 
                className="w-full h-10 px-3 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm focus:ring-primary" 
                type="number" 
                defaultValue={1}
              />
            </div>
            <Button fullWidth icon={Plus}>Add to List</Button>
          </div>

          <div className="mt-8 pt-8 border-t border-slate-100 dark:border-slate-800">
            <h4 className="text-xs font-bold text-slate-500 uppercase mb-4">Audit Summary</h4>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Items Audited</span>
                <span className="font-bold">124</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Discrepancies</span>
                <span className="font-bold text-rose-500">-3 Pairs</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-500">Value Diff</span>
                <span className="font-bold text-rose-500">-₹4,200</span>
              </div>
            </div>
          </div>
        </Card>

        {/* Entries Table */}
        <Card className="lg:col-span-3 overflow-hidden">
          <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
            <div className="relative w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
              <input 
                className="w-full h-9 pl-9 pr-4 bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-xs" 
                placeholder="Filter entries..."
              />
            </div>
            <Badge variant="info">Audit Session #882</Badge>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Product Info</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">System Qty</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Physical Qty</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Difference</th>
                  <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                {entries.map((entry) => (
                  <tr key={entry.id} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                    <td className="px-6 py-4">
                      <p className="font-bold text-sm">{entry.name}</p>
                      <div className="flex gap-2 mt-1">
                        <code className="text-[10px] text-slate-400">{entry.sku}</code>
                        <span className="text-[10px] font-bold text-primary uppercase">Size {entry.size}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-center font-medium text-slate-500">{entry.systemQty}</td>
                    <td className="px-6 py-4 text-center">
                      <input 
                        type="number" 
                        className="w-16 h-8 text-center bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-700 rounded font-bold text-sm"
                        defaultValue={entry.physicalQty}
                      />
                    </td>
                    <td className="px-6 py-4 text-center">
                      <span className={`font-bold text-sm ${entry.diff < 0 ? 'text-rose-500' : entry.diff > 0 ? 'text-emerald-500' : 'text-slate-400'}`}>
                        {entry.diff > 0 ? `+${entry.diff}` : entry.diff}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <button className="p-2 text-slate-300 hover:text-rose-500 transition-colors">
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {entries.length === 0 && (
            <div className="p-12 text-center">
              <div className="size-16 bg-slate-50 dark:bg-slate-800 rounded-full flex items-center justify-center mx-auto mb-4">
                <Barcode className="text-slate-300" size={32} />
              </div>
              <p className="text-slate-400 font-medium">No items scanned yet.</p>
            </div>
          )}
        </Card>
      </div>
    </div>
  );
};
