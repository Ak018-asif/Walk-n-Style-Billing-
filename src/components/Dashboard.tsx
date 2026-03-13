import React from 'react';
import { motion } from 'motion/react';
import { 
  Wallet, 
  Receipt, 
  TrendingUp, 
  AlertTriangle,
  ArrowUpRight,
  ArrowDownRight,
  MoreVertical,
  ChevronRight
} from 'lucide-react';
import { Card, Badge, Button } from './UI';

export const Dashboard: React.FC = () => {
  return (
    <div className="space-y-8">
      {/* KPI Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <Card className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-primary/10 p-2 rounded-lg text-primary">
              <Wallet size={20} />
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-emerald-600">
              +12.5% <ArrowUpRight size={14} />
            </div>
          </div>
          <p className="text-slate-500 text-sm font-medium uppercase tracking-wider mb-1">Today's Revenue</p>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">₹18,420</h3>
        </Card>

        <Card className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-purple-100 dark:bg-purple-900/30 p-2 rounded-lg text-purple-600">
              <Receipt size={20} />
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-emerald-600">
              +5.2% <ArrowUpRight size={14} />
            </div>
          </div>
          <p className="text-slate-500 text-sm font-medium uppercase tracking-wider mb-1">Bills Generated</p>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">34</h3>
        </Card>

        <Card className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-blue-100 dark:bg-blue-900/30 p-2 rounded-lg text-blue-600">
              <TrendingUp size={20} />
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-emerald-600">
              +2.1% <ArrowUpRight size={14} />
            </div>
          </div>
          <p className="text-slate-500 text-sm font-medium uppercase tracking-wider mb-1">Avg Bill Value</p>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">₹541</h3>
        </Card>

        <Card className="p-6">
          <div className="flex justify-between items-start mb-4">
            <div className="bg-red-100 dark:bg-red-900/30 p-2 rounded-lg text-red-600">
              <AlertTriangle size={20} />
            </div>
            <div className="flex items-center gap-1 text-xs font-bold text-red-600">
              -1.4% <ArrowDownRight size={14} />
            </div>
          </div>
          <p className="text-slate-500 text-sm font-medium uppercase tracking-wider mb-1">Dead Stock</p>
          <h3 className="text-2xl font-bold text-slate-900 dark:text-white">47 SKUs</h3>
        </Card>
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6">
          <div className="flex items-center justify-between mb-8">
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white">7-Day Revenue Trend</h3>
              <p className="text-sm text-slate-500">Total revenue: ₹1,24,500</p>
            </div>
            <div className="flex gap-2">
              <Button size="sm">Sales</Button>
              <Button size="sm" variant="ghost">Profit</Button>
            </div>
          </div>
          <div className="flex items-end justify-between gap-4 h-[200px] mt-4 px-2">
            {[65, 45, 80, 55, 90, 100, 75].map((height, i) => (
              <div key={i} className="flex-1 flex flex-col items-center gap-2 group cursor-pointer">
                <div className="w-full bg-slate-100 dark:bg-slate-800 rounded-t-lg relative flex flex-col justify-end h-full">
                  <motion.div 
                    initial={{ height: 0 }}
                    animate={{ height: `${height}%` }}
                    className={`w-full rounded-t-lg transition-all ${i === 5 ? 'bg-primary' : 'bg-primary/60 group-hover:bg-primary/80'}`}
                  />
                </div>
                <span className={`text-[10px] font-bold ${i === 5 ? 'text-primary' : 'text-slate-400'}`}>
                  {['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'][i]}
                </span>
              </div>
            ))}
          </div>
        </Card>

        <Card className="p-6">
          <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2">Stock Ageing</h3>
          <p className="text-sm text-slate-500 mb-6">Inventory status overview</p>
          <div className="relative flex items-center justify-center py-4">
            <div className="size-36 rounded-full border-[18px] border-slate-100 dark:border-slate-800 flex items-center justify-center relative">
              <svg className="absolute inset-0 size-full -rotate-90">
                <circle cx="72" cy="72" r="63" fill="none" stroke="currentColor" strokeWidth="18" className="text-primary" strokeDasharray="395" strokeDashoffset="150" />
                <circle cx="72" cy="72" r="63" fill="none" stroke="currentColor" strokeWidth="18" className="text-amber-400" strokeDasharray="395" strokeDashoffset="300" />
              </svg>
              <div className="text-center z-10">
                <p className="text-2xl font-bold leading-none">1.2k</p>
                <p className="text-[10px] uppercase font-bold text-slate-500">Pairs</p>
              </div>
            </div>
          </div>
          <div className="mt-8 space-y-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="size-2 rounded-full bg-primary"></div>
                <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Fresh (0-30 days)</span>
              </div>
              <span className="text-xs font-bold">62%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="size-2 rounded-full bg-amber-400"></div>
                <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Moving (31-90 days)</span>
              </div>
              <span className="text-xs font-bold">24%</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <div className="size-2 rounded-full bg-red-500"></div>
                <span className="text-xs font-medium text-slate-600 dark:text-slate-400">Dead (90+ days)</span>
              </div>
              <span className="text-xs font-bold">14%</span>
            </div>
          </div>
        </Card>
      </div>

      {/* Leaderboard and Transactions */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Salesmen Leaderboard</h3>
            <MoreVertical size={20} className="text-slate-400" />
          </div>
          <div className="space-y-4 flex-1">
            {[
              { name: 'Arjun Kumar', sales: 28, amount: '₹8,420', rank: 1, color: 'bg-amber-400' },
              { name: 'Preeti Shah', sales: 22, amount: '₹6,150', rank: 2, color: 'bg-slate-300' },
              { name: 'Manoj Gupta', sales: 18, amount: '₹4,200', rank: 3, color: 'bg-orange-400' },
            ].map((person, i) => (
              <div key={i} className="flex items-center gap-4 p-3 rounded-lg hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors">
                <div className="relative">
                  <div className="size-10 rounded-full bg-slate-200 overflow-hidden">
                    <img src={`https://i.pravatar.cc/150?u=${person.name}`} alt={person.name} />
                  </div>
                  <div className={`absolute -top-1 -right-1 ${person.color} size-4 rounded-full border-2 border-white flex items-center justify-center`}>
                    <span className="text-[8px] font-bold">{person.rank}</span>
                  </div>
                </div>
                <div className="flex-1">
                  <p className="text-sm font-bold">{person.name}</p>
                  <p className="text-xs text-slate-500">{person.sales} sales today</p>
                </div>
                <div className="text-right">
                  <p className="text-sm font-bold text-emerald-600">{person.amount}</p>
                  <div className="w-16 h-1 bg-slate-100 rounded-full mt-1 overflow-hidden">
                    <div className="bg-emerald-500 h-full" style={{ width: `${100 - i * 20}%` }}></div>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <Button variant="outline" size="sm" className="mt-4 w-full">View Detailed Report</Button>
        </Card>

        <Card className="lg:col-span-2 p-6 overflow-hidden">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-bold text-slate-900 dark:text-white">Recent Transactions</h3>
            <Button variant="ghost" size="sm" className="text-primary flex items-center gap-1">
              View All <ChevronRight size={16} />
            </Button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="border-b border-slate-100 dark:border-slate-800 text-[11px] uppercase tracking-widest text-slate-400 font-bold">
                  <th className="pb-3 px-2">Order ID</th>
                  <th className="pb-3 px-2">Customer</th>
                  <th className="pb-3 px-2">Item</th>
                  <th className="pb-3 px-2">Amount</th>
                  <th className="pb-3 px-2">Status</th>
                  <th className="pb-3 px-2">Time</th>
                </tr>
              </thead>
              <tbody className="text-sm">
                {[
                  { id: '#INV-9821', customer: 'Vikas Rathore', item: 'Nike Air Max (UK 9)', amount: '₹12,499', status: 'Paid', time: '14:22' },
                  { id: '#INV-9820', customer: 'Simran Kaur', item: 'Adidas Gazelle', amount: '₹7,999', status: 'Paid', time: '13:58' },
                  { id: '#INV-9819', customer: 'Aditya Rao', item: 'Puma Suede (UK 10)', amount: '₹5,499', status: 'Pending', time: '13:15' },
                  { id: '#INV-9818', customer: 'Rohit K.', item: 'Vans Old Skool', amount: '₹4,200', status: 'Paid', time: '12:45' },
                ].map((tx, i) => (
                  <tr key={i} className="border-b border-slate-50 dark:border-slate-800/50 hover:bg-slate-50/50 dark:hover:bg-slate-800/20 transition-colors">
                    <td className="py-4 px-2 font-semibold">{tx.id}</td>
                    <td className="py-4 px-2">{tx.customer}</td>
                    <td className="py-4 px-2">{tx.item}</td>
                    <td className="py-4 px-2 font-bold">{tx.amount}</td>
                    <td className="py-4 px-2">
                      <Badge variant={tx.status === 'Paid' ? 'success' : 'warning'}>{tx.status}</Badge>
                    </td>
                    <td className="py-4 px-2 text-slate-500">{tx.time}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Card>
      </div>
    </div>
  );
};
