import React from 'react';
import { 
  LayoutDashboard, 
  Package, 
  ShoppingCart, 
  Users, 
  BarChart3, 
  Wallet, 
  Boxes, 
  Search, 
  Bell, 
  Settings,
  LogOut,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { NAV_ITEMS, SUB_NAV_ITEMS } from '../constants';
import { View } from '../types';
import { motion, AnimatePresence } from 'motion/react';

interface LayoutProps {
  children: React.ReactNode;
  currentView: View;
  onViewChange: (view: View) => void;
  title: string;
}

export const Layout: React.FC<LayoutProps> = ({ children, currentView, onViewChange, title }) => {
  const [isSidebarOpen, setIsSidebarOpen] = React.useState(true);
  const [activeParent, setActiveParent] = React.useState<string | null>(null);

  const handleNavClick = (id: View) => {
    onViewChange(id);
    // If it's a parent item with sub-items, toggle it
    if (SUB_NAV_ITEMS[id]) {
      setActiveParent(activeParent === id ? null : id);
    } else {
      // Check if it's a sub-item, if so keep parent open
      const parent = Object.keys(SUB_NAV_ITEMS).find(key => 
        SUB_NAV_ITEMS[key].some(item => item.id === id)
      );
      if (!parent) setActiveParent(null);
    }
  };

  return (
    <div className="flex h-screen bg-background-light dark:bg-background-dark overflow-hidden">
      {/* Sidebar */}
      <aside 
        className={`${isSidebarOpen ? 'w-64' : 'w-20'} bg-white dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 flex flex-col transition-all duration-300 z-50`}
      >
        <div className="p-6 flex items-center gap-3">
          <div className="bg-primary size-10 rounded-lg flex items-center justify-center text-white shrink-0">
            <Boxes size={24} />
          </div>
          {isSidebarOpen && (
            <motion.div 
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="overflow-hidden whitespace-nowrap"
            >
              <h1 className="font-bold text-slate-900 dark:text-white leading-tight">Walk N Style</h1>
              <p className="text-slate-500 text-[10px] uppercase tracking-wider font-semibold">ERP Suite</p>
            </motion.div>
          )}
        </div>

        <nav className="flex-1 px-4 py-4 space-y-1 overflow-y-auto no-scrollbar">
          {NAV_ITEMS.map((item) => {
            const hasSubItems = !!SUB_NAV_ITEMS[item.id];
            const isParentActive = activeParent === item.id || (Object.keys(SUB_NAV_ITEMS).includes(item.id) && SUB_NAV_ITEMS[item.id].some(sub => sub.id === currentView));
            
            return (
              <div key={item.id} className="space-y-1">
                <button
                  onClick={() => handleNavClick(item.id)}
                  className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all group ${
                    currentView === item.id || isParentActive
                      ? 'bg-primary/10 text-primary' 
                      : 'text-slate-600 dark:text-slate-400 hover:bg-slate-50 dark:hover:bg-slate-800'
                  }`}
                >
                  <item.icon size={20} className={currentView === item.id || isParentActive ? 'fill-primary/20' : ''} />
                  {isSidebarOpen && (
                    <div className="flex-1 flex items-center justify-between">
                      <span className="text-sm font-semibold">{item.label}</span>
                      {hasSubItems && (
                        <ChevronRight 
                          size={14} 
                          className={`transition-transform duration-200 ${isParentActive ? 'rotate-90' : ''}`} 
                        />
                      )}
                    </div>
                  )}
                </button>

                {/* Sub-items */}
                {isSidebarOpen && hasSubItems && isParentActive && (
                  <motion.div 
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    className="pl-9 space-y-1"
                  >
                    {SUB_NAV_ITEMS[item.id].map((subItem) => (
                      <button
                        key={subItem.id}
                        onClick={() => onViewChange(subItem.id)}
                        className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs font-medium transition-all ${
                          currentView === subItem.id 
                            ? 'text-primary bg-primary/5' 
                            : 'text-slate-500 hover:text-slate-900 dark:hover:text-white'
                        }`}
                      >
                        <span>{subItem.label}</span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </div>
            );
          })}
        </nav>

        <div className="p-4 border-t border-slate-200 dark:border-slate-800">
          <div className={`flex items-center gap-3 p-2 rounded-xl bg-slate-50 dark:bg-slate-800 ${!isSidebarOpen && 'justify-center'}`}>
            <img 
              className="size-8 rounded-full border border-slate-200 dark:border-slate-700" 
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCWbu6OlRkmvn_oVwae2sD08v3rW7LFpvqWH0tR7GNk4YqO6AtBq3bmlMq1HRzNU8QXtT9HOk4iluI0PggerwzbyIMqsAyTwbeOlAoU6AsfIrIynUA_LTUfFAhoY8twiVOBtz3W0-dwjXf6LRcajlVvTWYHkhYBhCq6R2YzcieUyDAQjDHUa-N31mGC6bFVg4RsCOA4jFonDBEeOjoWqV2S7JeWWTIdOD2COnhrROd9nXMcu74Ov_4BUwZOvDcHSj2w_BF9e4DHjL0" 
              alt="Manager"
            />
            {isSidebarOpen && (
              <div className="overflow-hidden">
                <p className="text-xs font-bold truncate">Rahul Sharma</p>
                <p className="text-[10px] text-slate-500 uppercase">Manager</p>
              </div>
            )}
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0 overflow-hidden">
        {/* Top Bar */}
        <header className="h-16 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800 flex items-center justify-between px-8 sticky top-0 z-40 shrink-0">
          <div className="flex items-center gap-4">
            <button 
              onClick={() => setIsSidebarOpen(!isSidebarOpen)}
              className="p-2 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg text-slate-500"
            >
              {isSidebarOpen ? <Menu size={20} /> : <ChevronRight size={20} />}
            </button>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">{title}</h2>
          </div>

          <div className="flex-1 max-w-xl mx-8 hidden md:block">
            <div className="relative group">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
              <input 
                className="w-full bg-slate-100 dark:bg-slate-800 border-none rounded-lg pl-10 pr-4 py-2 text-sm focus:ring-2 focus:ring-primary/20 transition-all" 
                placeholder="Search orders, SKU, or customers..." 
                type="text"
              />
            </div>
          </div>

          <div className="flex items-center gap-3">
            <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 relative text-slate-600 dark:text-slate-400">
              <Bell size={20} />
              <span className="absolute top-2 right-2 size-2 bg-red-500 border-2 border-white dark:border-slate-900 rounded-full"></span>
            </button>
            <button className="p-2 rounded-full hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400">
              <Settings size={20} />
            </button>
            <div className="w-px h-6 bg-slate-200 dark:bg-slate-800 mx-2"></div>
            <div className="text-right mr-2 hidden sm:block">
              <p className="text-xs font-semibold text-slate-400">Main Branch</p>
              <p className="text-[10px] text-green-600 font-bold uppercase tracking-tighter">Live Sync</p>
            </div>
          </div>
        </header>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-8 no-scrollbar">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentView}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {children}
            </motion.div>
          </AnimatePresence>
        </div>
      </main>
    </div>
  );
};
