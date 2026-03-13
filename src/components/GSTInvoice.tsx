import React, { useState, useEffect } from 'react';
import { 
  FileText, 
  User, 
  Phone, 
  Plus, 
  Trash2, 
  Save, 
  Printer,
  Search,
  CheckCircle2,
  AlertCircle
} from 'lucide-react';
import { Card, Button, Badge } from './UI';
import { db } from '../firebase';
import { collection, addDoc, getDocs, query, orderBy, serverTimestamp } from 'firebase/firestore';
import { motion, AnimatePresence } from 'motion/react';

interface InvoiceItem {
  id: string;
  name: string;
  qty: number;
  price: number;
  gstRate: number;
}

export const GSTInvoice: React.FC = () => {
  const [customerName, setCustomerName] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [items, setItems] = useState<InvoiceItem[]>([]);
  const [availableProducts, setAvailableProducts] = useState<any[]>([]);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const q = query(collection(db, 'products'), orderBy('name'));
        const querySnapshot = await getDocs(q);
        const products = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setAvailableProducts(products);
      } catch (err) {
        console.error('Error fetching products:', err);
      }
    };
    fetchProducts();
  }, []);

  const addItem = () => {
    setItems([...items, { id: Math.random().toString(), name: '', qty: 1, price: 0, gstRate: 18 }]);
  };

  const removeItem = (id: string) => {
    setItems(items.filter(item => item.id !== id));
  };

  const updateItem = (id: string, field: keyof InvoiceItem, value: any) => {
    setItems(items.map(item => {
      if (item.id === id) {
        if (field === 'name') {
          const product = availableProducts.find(p => p.name === value);
          if (product) {
            return { ...item, name: value, price: product.retailPrice, gstRate: product.gstRate || 18 };
          }
        }
        return { ...item, [field]: value };
      }
      return item;
    }));
  };

  const calculateTotals = () => {
    let subtotal = 0;
    let gstTotal = 0;

    items.forEach(item => {
      const lineTotal = item.qty * item.price;
      const gstAmount = (lineTotal * item.gstRate) / 100;
      subtotal += lineTotal;
      gstTotal += gstAmount;
    });

    return {
      subtotal,
      gstTotal,
      grandTotal: subtotal + gstTotal
    };
  };

  const { subtotal, gstTotal, grandTotal } = calculateTotals();

  const handleSaveInvoice = async () => {
    if (!customerName || items.length === 0) {
      setError('Please enter customer name and add at least one item.');
      return;
    }

    setIsSaving(true);
    setError(null);

    try {
      const invoiceNumber = `INV-${Date.now().toString().slice(-6)}`;
      await addDoc(collection(db, 'invoices'), {
        invoiceNumber,
        customerName,
        customerPhone,
        items: items.map(item => ({
          ...item,
          gstAmount: (item.qty * item.price * item.gstRate) / 100,
          total: (item.qty * item.price) * (1 + item.gstRate / 100)
        })),
        subtotal,
        gstTotal,
        grandTotal,
        createdAt: serverTimestamp(),
      });

      setIsSaving(false);
      setShowSuccess(true);
      
      // Reset
      setCustomerName('');
      setCustomerPhone('');
      setItems([]);
      
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (err: any) {
      console.error('Error saving invoice:', err);
      setError('Failed to save invoice. Check permissions.');
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">GST Tax Invoice</h1>
          <p className="text-slate-500 dark:text-slate-400">Generate professional GST-compliant invoices for your customers.</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" icon={Printer}>Print Last</Button>
          <Button icon={Save} loading={isSaving} onClick={handleSaveInvoice}>Save Invoice</Button>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl flex items-center gap-2">
          <AlertCircle size={18} />
          <span className="text-sm font-medium">{error}</span>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <Card className="lg:col-span-2 p-6 space-y-6">
          <div className="flex items-center justify-between border-b border-slate-100 dark:border-slate-800 pb-4">
            <h3 className="font-bold text-lg flex items-center gap-2">
              <FileText className="text-primary" size={20} /> Invoice Items
            </h3>
            <Button variant="ghost" size="sm" icon={Plus} onClick={addItem}>Add Item</Button>
          </div>

          <div className="space-y-4">
            {items.length === 0 ? (
              <div className="py-12 text-center text-slate-400 border-2 border-dashed border-slate-100 dark:border-slate-800 rounded-2xl">
                <p>No items added to this invoice yet.</p>
                <Button variant="link" onClick={addItem}>Click here to add your first item</Button>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead>
                    <tr className="text-xs font-bold uppercase tracking-wider text-slate-400 border-b border-slate-100 dark:border-slate-800">
                      <th className="pb-3 pl-2">Product</th>
                      <th className="pb-3 px-2 w-20">Qty</th>
                      <th className="pb-3 px-2 w-32">Rate (₹)</th>
                      <th className="pb-3 px-2 w-20">GST %</th>
                      <th className="pb-3 px-2 text-right">Total</th>
                      <th className="pb-3 pl-2 w-10"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                    {items.map((item) => (
                      <tr key={item.id} className="group">
                        <td className="py-3 pl-2">
                          <select 
                            value={item.name}
                            onChange={(e) => updateItem(item.id, 'name', e.target.value)}
                            className="w-full bg-transparent border-none focus:ring-0 font-medium"
                          >
                            <option value="">Select Product</option>
                            {availableProducts.map(p => (
                              <option key={p.id} value={p.name}>{p.name} ({p.brand})</option>
                            ))}
                          </select>
                        </td>
                        <td className="py-3 px-2">
                          <input 
                            type="number"
                            value={item.qty}
                            onChange={(e) => updateItem(item.id, 'qty', Number(e.target.value))}
                            className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-center"
                          />
                        </td>
                        <td className="py-3 px-2">
                          <input 
                            type="number"
                            value={item.price}
                            onChange={(e) => updateItem(item.id, 'price', Number(e.target.value))}
                            className="w-full bg-slate-50 dark:bg-slate-800 border-none rounded-lg text-right font-mono"
                          />
                        </td>
                        <td className="py-3 px-2">
                          <select 
                            value={item.gstRate}
                            onChange={(e) => updateItem(item.id, 'gstRate', Number(e.target.value))}
                            className="w-full bg-transparent border-none focus:ring-0 text-center"
                          >
                            <option value="0">0%</option>
                            <option value="5">5%</option>
                            <option value="12">12%</option>
                            <option value="18">18%</option>
                            <option value="28">28%</option>
                          </select>
                        </td>
                        <td className="py-3 px-2 text-right font-bold font-mono">
                          ₹{(item.qty * item.price * (1 + item.gstRate / 100)).toFixed(2)}
                        </td>
                        <td className="py-3 pl-2">
                          <button 
                            onClick={() => removeItem(item.id)}
                            className="p-1.5 text-slate-300 hover:text-red-500 transition-colors"
                          >
                            <Trash2 size={16} />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </Card>

        <div className="space-y-6">
          <Card className="p-6 space-y-4">
            <h3 className="font-bold text-sm uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-2">Customer Details</h3>
            <div className="space-y-4">
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 flex items-center gap-2">
                  <User size={14} /> Customer Name
                </label>
                <input 
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  className="w-full h-11 px-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                  placeholder="Enter name"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-slate-500 flex items-center gap-2">
                  <Phone size={14} /> Phone Number
                </label>
                <input 
                  value={customerPhone}
                  onChange={(e) => setCustomerPhone(e.target.value)}
                  className="w-full h-11 px-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                  placeholder="Enter mobile"
                />
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-slate-900 text-white space-y-4">
            <h3 className="font-bold text-sm uppercase tracking-widest text-slate-500 border-b border-white/10 pb-2">Summary</h3>
            <div className="space-y-3">
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">Taxable Value</span>
                <span className="font-mono font-bold">₹{subtotal.toFixed(2)}</span>
              </div>
              <div className="flex justify-between text-sm">
                <span className="text-slate-400">GST (CGST + SGST)</span>
                <span className="font-mono font-bold text-primary">₹{gstTotal.toFixed(2)}</span>
              </div>
              <div className="pt-3 border-t border-white/10 flex justify-between items-end">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">Grand Total</span>
                <span className="text-3xl font-black font-mono">₹{grandTotal.toFixed(2)}</span>
              </div>
            </div>
            <div className="pt-4">
              <Badge variant="info" className="w-full justify-center py-2 bg-white/10 border-none text-white">
                GST Registered Business
              </Badge>
            </div>
          </Card>
        </div>
      </div>

      <AnimatePresence>
        {showSuccess && (
          <motion.div 
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-8 right-8 bg-emerald-600 text-white px-6 py-4 rounded-2xl shadow-2xl flex items-center gap-3 z-50"
          >
            <CheckCircle2 size={24} />
            <div>
              <p className="font-bold">Invoice Saved!</p>
              <p className="text-xs opacity-80">GST invoice has been recorded in the database.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
