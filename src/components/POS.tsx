import React from 'react';
import { 
  Scan, 
  Search, 
  PlusCircle, 
  Trash2, 
  Minus, 
  Plus, 
  CreditCard, 
  Banknote, 
  CheckCircle,
  Image as ImageIcon
} from 'lucide-react';
import { Card, Button, Badge } from './UI';

export const POS: React.FC = () => {
  const [cart, setCart] = React.useState([
    { id: 1, name: 'Cloud Run V2 White', size: '11', sku: 'RUN-WHT-003', price: 120.00, qty: 1, img: 'https://picsum.photos/seed/running/100/100' },
    { id: 2, name: 'Classic Midnight Sneakers', size: '10', sku: 'FTW-BLK-102', price: 89.99, qty: 2, img: 'https://picsum.photos/seed/sneakers/100/100' },
  ]);

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.qty, 0);
  const tax = subtotal * 0.12;
  const total = subtotal + tax;

  return (
    <div className="flex h-[calc(100vh-8rem)] -m-8 overflow-hidden">
      {/* Left Panel: Product Catalog */}
      <div className="w-3/5 flex flex-col border-r border-slate-200 dark:border-slate-800 bg-background-light dark:bg-background-dark">
        <div className="p-6 bg-white dark:bg-slate-900 border-b border-slate-200 dark:border-slate-800">
          <div className="relative group">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Scan className="text-slate-400 group-focus-within:text-primary transition-colors" size={20} />
            </div>
            <input 
              className="block w-full h-[48px] pl-12 pr-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all placeholder:text-slate-400 text-sm" 
              placeholder="Scan barcode or search SKU..." 
              type="text"
            />
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 no-scrollbar">
          <div className="grid grid-cols-2 xl:grid-cols-3 gap-4">
            {[
              { name: 'Classic Midnight Sneakers', sku: 'FTW-BLK-102', price: 89.99, size: '10', img: 'https://picsum.photos/seed/sneakers/400/400', stock: 12 },
              { name: 'Heritage Leather Boots', sku: 'LTR-BRN-882', price: 145.00, size: '9', img: 'https://picsum.photos/seed/boots/400/400', stock: 4 },
              { name: 'Cloud Run V2 White', sku: 'RUN-WHT-003', price: 120.00, size: '11', img: 'https://picsum.photos/seed/running/400/400', stock: 28 },
              { name: 'Urban Trek Loafers', sku: 'LFR-GRY-441', price: 65.00, size: '8.5', img: 'https://picsum.photos/seed/loafers/400/400', stock: 15 },
              { name: 'Hydro Sport Sandal', sku: 'SND-BLU-909', price: 45.00, size: '10', img: 'https://picsum.photos/seed/sandals/400/400', stock: 32 },
            ].map((product, i) => (
              <Card key={i} className="p-0 hover:border-primary transition-all cursor-pointer group overflow-hidden">
                <div className="h-32 bg-slate-100 dark:bg-slate-800 relative">
                  <img 
                    src={product.img} 
                    alt={product.name} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute top-2 right-2">
                    <Badge>{`Size ${product.size}`}</Badge>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-semibold text-sm mb-1 truncate">{product.name}</h3>
                  <code className="text-[11px] font-mono text-slate-400 block mb-3">SKU: {product.sku}</code>
                  <div className="flex justify-between items-end">
                    <span className="text-primary font-bold text-lg">${product.price}</span>
                    <span className="text-[11px] text-slate-400">{product.stock} in stock</span>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </div>

      {/* Right Panel: Cart */}
      <div className="w-2/5 flex flex-col bg-white dark:bg-slate-900 shadow-xl z-10 relative">
        <div className="p-6 border-b border-slate-100 dark:border-slate-800">
          <div className="flex items-center gap-2 mb-4">
            <Search className="text-slate-400" size={18} />
            <h2 className="text-sm font-semibold uppercase tracking-wider text-slate-500">Customer</h2>
          </div>
          <div className="relative">
            <input 
              className="w-full h-10 pl-3 pr-10 bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-sm focus:ring-1 focus:ring-primary" 
              placeholder="Search customer or mobile..." 
              type="text"
            />
            <button className="absolute right-2 top-2 text-primary hover:bg-primary/10 rounded">
              <PlusCircle size={20} />
            </button>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto p-6 no-scrollbar">
          <div className="flex justify-between items-center mb-6">
            <h2 className="text-lg font-bold">Shopping Cart</h2>
            <Badge variant="info">{cart.length} Items</Badge>
          </div>
          <div className="space-y-6">
            {cart.map((item) => (
              <div key={item.id} className="flex gap-4">
                <div className="size-16 rounded-lg bg-slate-100 dark:bg-slate-800 overflow-hidden shrink-0">
                  <img 
                    src={item.img} 
                    alt={item.name} 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex justify-between mb-1">
                    <p className="text-sm font-semibold truncate pr-2">{item.name}</p>
                    <span className="text-sm font-bold">${(item.price * item.qty).toFixed(2)}</span>
                  </div>
                  <p className="text-[11px] text-slate-400 mb-2">Size: {item.size} | SKU: {item.sku}</p>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-1">
                      <button className="size-7 flex items-center justify-center rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors">
                        <Minus size={14} />
                      </button>
                      <span className="w-8 text-center text-sm font-medium">{item.qty}</span>
                      <button className="size-7 flex items-center justify-center rounded border border-slate-200 dark:border-slate-700 hover:bg-slate-50 dark:hover:bg-slate-800 text-slate-600 dark:text-slate-400 transition-colors">
                        <Plus size={14} />
                      </button>
                    </div>
                    <button className="text-slate-300 hover:text-rose-500 transition-colors">
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="p-6 bg-slate-50 dark:bg-slate-900/50 border-t border-slate-200 dark:border-slate-800">
          <div className="space-y-3 mb-6">
            <div className="flex items-center gap-3">
              <span className="text-sm text-slate-500 min-w-[80px]">Discount</span>
              <div className="flex-1 relative">
                <input 
                  className="w-full h-9 pl-3 pr-8 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded text-sm focus:ring-primary" 
                  placeholder="Enter code or %" 
                  type="text"
                />
                <span className="absolute right-2 top-2 text-slate-400 text-xs font-bold">%</span>
              </div>
            </div>
            <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
              <span>Subtotal</span>
              <span>${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-sm text-slate-600 dark:text-slate-400">
              <span>Tax (GST 12%)</span>
              <span>${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-xl font-bold border-t border-slate-200 dark:border-slate-700 pt-3 mt-3">
              <span>Total</span>
              <span className="text-primary">${total.toFixed(2)}</span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 mb-3">
            <Button variant="outline" className="h-12" icon={Banknote}>Cash</Button>
            <Button variant="outline" className="h-12" icon={CreditCard}>Card/UPI</Button>
          </div>
          <Button fullWidth className="h-14 text-lg" icon={CheckCircle}>Complete Sale</Button>
        </div>
      </div>
    </div>
  );
};
