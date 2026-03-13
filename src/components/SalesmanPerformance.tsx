import React from 'react';
import { motion } from 'motion/react';
import { 
  TrendingUp, 
  Award, 
  Target, 
  Zap, 
  ChevronRight,
  Search,
  Download
} from 'lucide-react';
import { Card, Button, Badge } from './UI';

export const SalesmanPerformance: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Salesman Performance</h1>
          <p className="text-slate-500 dark:text-slate-400">Track individual sales targets, commissions, and conversion rates.</p>
        </div>
        <Button icon={Download}>Export Report</Button>
      </div>

      {/* Top Performers */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        {[
          { name: 'Arjun Kumar', sales: '₹2.4L', target: 85, rank: 1, img: 'https://i.pravatar.cc/150?u=Arjun' },
          { name: 'Preeti Shah', sales: '₹1.9L', target: 72, rank: 2, img: 'https://i.pravatar.cc/150?u=Preeti' },
          { name: 'Manoj Gupta', sales: '₹1.4L', target: 64, rank: 3, img: 'https://i.pravatar.cc/150?u=Manoj' },
        ].map((performer, i) => (
          <Card key={i} className="p-6 relative overflow-hidden group">
            <div className="flex items-center gap-4 relative z-10">
              <div className="relative">
                <img src={performer.img} alt={performer.name} className="size-16 rounded-2xl object-cover border-2 border-white dark:border-slate-800 shadow-lg" />
                <div className={`absolute -top-2 -right-2 size-6 rounded-full flex items-center justify-center font-bold text-xs ${i === 0 ? 'bg-amber-400' : i === 1 ? 'bg-slate-300' : 'bg-orange-400'}`}>
                  {performer.rank}
                </div>
              </div>
              <div>
                <h3 className="font-bold text-lg">{performer.name}</h3>
                <p className="text-primary font-black text-xl">{performer.sales}</p>
              </div>
            </div>
            <div className="mt-6 space-y-2 relative z-10">
              <div className="flex justify-between text-xs font-bold uppercase tracking-widest text-slate-500">
                <span>Target Progress</span>
                <span>{performer.target}%</span>
              </div>
              <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                <motion.div 
                  initial={{ width: 0 }}
                  animate={{ width: `${performer.target}%` }}
                  className="h-full bg-primary"
                />
              </div>
            </div>
            <Award className="absolute -right-4 -bottom-4 size-24 text-slate-50 dark:text-slate-800/50 -rotate-12" />
          </Card>
        ))}
      </div>

      {/* Detailed Table */}
      <Card className="overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <div className="relative w-64">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={16} />
            <input 
              className="w-full h-9 pl-9 pr-4 bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-xs" 
              placeholder="Search salesman..."
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">This Month</Button>
            <Button variant="outline" size="sm">Last Month</Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Salesman</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Invoices</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Total Sales</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Returns</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Commission</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {[
                { name: 'Arjun Kumar', invoices: 142, sales: '₹2,42,500', returns: '₹4,200', commission: '₹12,125', status: 'On Track', variant: 'success' },
                { name: 'Preeti Shah', invoices: 118, sales: '₹1,92,800', returns: '₹2,100', commission: '₹9,640', status: 'On Track', variant: 'success' },
                { name: 'Manoj Gupta', invoices: 85, sales: '₹1,42,000', returns: '₹8,400', commission: '₹7,100', status: 'Average', variant: 'warning' },
                { name: 'Suresh Raina', invoices: 42, sales: '₹68,500', returns: '₹12,000', commission: '₹3,425', status: 'Below Avg', variant: 'danger' },
              ].map((row, i) => (
                <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="size-8 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-400 text-xs">
                        {row.name.charAt(0)}
                      </div>
                      <span className="font-bold text-sm">{row.name}</span>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right text-sm font-medium">{row.invoices}</td>
                  <td className="px-6 py-4 text-right text-sm font-black text-slate-900 dark:text-white">{row.sales}</td>
                  <td className="px-6 py-4 text-right text-sm text-rose-500 font-bold">{row.returns}</td>
                  <td className="px-6 py-4 text-right text-sm font-bold text-emerald-600">{row.commission}</td>
                  <td className="px-6 py-4 text-center">
                    <Badge variant={row.variant as any}>{row.status}</Badge>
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
