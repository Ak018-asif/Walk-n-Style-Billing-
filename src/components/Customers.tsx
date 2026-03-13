import React from 'react';
import { 
  Users, 
  UserPlus, 
  Search, 
  Mail, 
  Phone, 
  MapPin, 
  ChevronRight,
  Star,
  ShoppingBag
} from 'lucide-react';
import { Card, Button, Badge } from './UI';

export const Customers: React.FC = () => {
  return (
    <div className="space-y-6">
      <div className="flex justify-between items-end">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">Customer Intelligence</h1>
          <p className="text-slate-500 dark:text-slate-400">Manage relationships and track customer lifetime value.</p>
        </div>
        <Button icon={UserPlus}>Add New Customer</Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="p-6 flex items-center gap-4">
          <div className="size-12 rounded-xl bg-primary/10 text-primary flex items-center justify-center">
            <Users size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Total Customers</p>
            <h3 className="text-2xl font-black">1,482</h3>
          </div>
        </Card>
        <Card className="p-6 flex items-center gap-4">
          <div className="size-12 rounded-xl bg-emerald-100 text-emerald-600 flex items-center justify-center">
            <Star size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Loyal Members</p>
            <h3 className="text-2xl font-black">326</h3>
          </div>
        </Card>
        <Card className="p-6 flex items-center gap-4">
          <div className="size-12 rounded-xl bg-amber-100 text-amber-600 flex items-center justify-center">
            <ShoppingBag size={24} />
          </div>
          <div>
            <p className="text-xs font-bold text-slate-500 uppercase tracking-widest">Avg. Visits/Year</p>
            <h3 className="text-2xl font-black">4.2</h3>
          </div>
        </Card>
      </div>

      <Card className="overflow-hidden">
        <div className="p-4 border-b border-slate-100 dark:border-slate-800 flex flex-wrap gap-4 items-center justify-between">
          <div className="relative w-full max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
            <input 
              className="w-full h-10 pl-10 pr-4 bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-sm" 
              placeholder="Search by name, phone, or email..." 
            />
          </div>
          <div className="flex gap-2">
            <Button variant="outline" size="sm">Active</Button>
            <Button variant="outline" size="sm">Inactive</Button>
            <Button variant="outline" size="sm">VIP</Button>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50 dark:bg-slate-800/50 border-b border-slate-200 dark:border-slate-800">
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Customer</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Contact</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider">Last Purchase</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Total Spent</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-center">Status</th>
                <th className="px-6 py-4 text-xs font-bold text-slate-500 uppercase tracking-wider text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
              {[
                { name: 'Vikas Rathore', email: 'vikas.r@gmail.com', phone: '+91 98765 43210', last: '13 Mar 2026', total: '₹42,500', status: 'VIP', color: 'bg-amber-100 text-amber-700' },
                { name: 'Simran Kaur', email: 'simran.k@outlook.com', phone: '+91 99887 76655', last: '13 Mar 2026', total: '₹12,800', status: 'Active', color: 'bg-emerald-100 text-emerald-700' },
                { name: 'Aditya Rao', email: 'aditya.rao@yahoo.com', phone: '+91 91234 56789', last: '12 Mar 2026', total: '₹5,499', status: 'New', color: 'bg-blue-100 text-blue-700' },
                { name: 'Priya Sharma', email: 'priya.s@gmail.com', phone: '+91 95555 44444', last: '28 Feb 2026', total: '₹28,200', status: 'Active', color: 'bg-emerald-100 text-emerald-700' },
              ].map((customer, i) => (
                <tr key={i} className="hover:bg-slate-50 dark:hover:bg-slate-800/50 transition-colors group cursor-pointer">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="size-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center font-bold text-slate-400">
                        {customer.name.charAt(0)}
                      </div>
                      <div>
                        <p className="font-bold text-sm">{customer.name}</p>
                        <p className="text-[10px] text-slate-400 uppercase font-bold">ID: #CUST-882{i}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="space-y-1">
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Mail size={12} /> {customer.email}
                      </div>
                      <div className="flex items-center gap-1.5 text-xs text-slate-500">
                        <Phone size={12} /> {customer.phone}
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600 dark:text-slate-400">{customer.last}</td>
                  <td className="px-6 py-4 text-right font-black text-slate-900 dark:text-white">{customer.total}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider ${customer.color}`}>
                      {customer.status}
                    </span>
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
