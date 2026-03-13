import React from 'react';
import { 
  TrendingUp, 
  TrendingDown, 
  Calendar, 
  Download, 
  ChevronRight,
  ArrowUpRight,
  ArrowDownRight
} from 'lucide-react';
import { Card, Button, Badge } from './UI';

export const ProfitLoss: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Profit & Loss Statement</h1>
          <p className="text-slate-500 dark:text-slate-400">Financial performance summary for the current period.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" icon={Calendar}>Mar 2026</Button>
          <Button icon={Download}>Export PDF</Button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Main Summary */}
        <Card className="lg:col-span-2 p-8 bg-primary text-white overflow-hidden relative">
          <div className="relative z-10">
            <p className="text-primary-foreground/70 text-sm font-bold uppercase tracking-widest mb-2">Net Profit</p>
            <h2 className="text-5xl font-black mb-8">₹1,42,850</h2>
            
            <div className="grid grid-cols-2 gap-8">
              <div>
                <p className="text-primary-foreground/60 text-xs font-bold uppercase tracking-widest mb-1">Total Revenue</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">₹8,42,000</span>
                  <Badge variant="success" className="bg-white/20 text-white border-none">+12%</Badge>
                </div>
              </div>
              <div>
                <p className="text-primary-foreground/60 text-xs font-bold uppercase tracking-widest mb-1">Total Expenses</p>
                <div className="flex items-center gap-2">
                  <span className="text-2xl font-bold">₹6,99,150</span>
                  <Badge variant="danger" className="bg-white/20 text-white border-none">+4%</Badge>
                </div>
              </div>
            </div>
          </div>
          {/* Abstract background shapes */}
          <div className="absolute -right-20 -bottom-20 size-80 bg-white/10 rounded-full blur-3xl"></div>
          <div className="absolute right-10 top-10 size-40 bg-white/5 rounded-full blur-2xl"></div>
        </Card>

        {/* Breakdown */}
        <Card className="p-6">
          <h3 className="text-lg font-bold mb-6">Expense Breakdown</h3>
          <div className="space-y-6">
            {[
              { label: 'Cost of Goods (COGS)', amount: '₹5,20,000', percent: 74, color: 'bg-primary' },
              { label: 'Salaries & Comm.', amount: '₹85,000', percent: 12, color: 'bg-emerald-500' },
              { label: 'Rent & Utilities', amount: '₹65,000', percent: 9, color: 'bg-amber-500' },
              { label: 'Marketing', amount: '₹29,150', percent: 5, color: 'bg-rose-500' },
            ].map((item, i) => (
              <div key={i}>
                <div className="flex justify-between text-sm mb-2">
                  <span className="font-medium text-slate-600 dark:text-slate-400">{item.label}</span>
                  <span className="font-bold">{item.amount}</span>
                </div>
                <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
                  <div className={`h-full ${item.color}`} style={{ width: `${item.percent}%` }}></div>
                </div>
              </div>
            ))}
          </div>
        </Card>
      </div>

      {/* Detailed Table */}
      <Card className="p-8">
        <h3 className="text-xl font-bold mb-8">Detailed Statement</h3>
        <div className="space-y-8">
          {/* Revenue Section */}
          <section>
            <div className="flex justify-between items-center border-b-2 border-slate-900 dark:border-white pb-2 mb-4">
              <h4 className="text-sm font-black uppercase tracking-widest">Revenue</h4>
              <span className="font-black">Amount (₹)</span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span>Direct Sales (POS)</span>
                <span className="font-medium">7,85,000</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Online Orders</span>
                <span className="font-medium">42,000</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Bulk/Wholesale</span>
                <span className="font-medium">15,000</span>
              </div>
              <div className="flex justify-between text-base font-bold pt-2 border-t border-slate-100 dark:border-slate-800">
                <span>Total Revenue</span>
                <span>8,42,000</span>
              </div>
            </div>
          </section>

          {/* COGS Section */}
          <section>
            <div className="flex justify-between items-center border-b-2 border-slate-900 dark:border-white pb-2 mb-4">
              <h4 className="text-sm font-black uppercase tracking-widest">Cost of Goods Sold</h4>
              <span className="font-black"></span>
            </div>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span>Opening Stock</span>
                <span className="font-medium">12,40,000</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Purchases during period</span>
                <span className="font-medium">4,80,000</span>
              </div>
              <div className="flex justify-between text-sm">
                <span>Closing Stock</span>
                <span className="font-medium">(12,00,000)</span>
              </div>
              <div className="flex justify-between text-base font-bold pt-2 border-t border-slate-100 dark:border-slate-800">
                <span>Total COGS</span>
                <span>5,20,000</span>
              </div>
            </div>
          </section>

          {/* Gross Profit */}
          <div className="bg-slate-50 dark:bg-slate-800/50 p-4 rounded-xl flex justify-between items-center">
            <h4 className="text-lg font-black uppercase tracking-widest">Gross Profit</h4>
            <span className="text-2xl font-black text-primary">3,22,000</span>
          </div>
        </div>
      </Card>
    </div>
  );
};
