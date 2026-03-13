import React, { useState } from 'react';
import { 
  Barcode, 
  Tag, 
  Hash, 
  Layers, 
  Ruler, 
  Palette, 
  Save, 
  Plus, 
  Trash2,
  CheckCircle2,
  Info,
  IndianRupee
} from 'lucide-react';
import { Card, Button, Badge } from './UI';
import { motion, AnimatePresence } from 'motion/react';
import { db } from '../firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export const ProductEntry: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    barcode: '',
    productCode: '',
    brand: '',
    category: 'Footwear',
    mrp: '',
    retailPrice: '',
    gstRate: '18',
    baseStock: '',
    description: '',
  });

  const [sizes, setSizes] = useState<string[]>(['7', '8', '9', '10']);
  const [colors, setColors] = useState<string[]>(['Black', 'White']);
  const [isSaving, setIsSaving] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const addSize = () => {
    const size = prompt('Enter size:');
    if (size && !sizes.includes(size)) {
      setSizes([...sizes, size]);
    }
  };

  const removeSize = (size: string) => {
    setSizes(sizes.filter(s => s !== size));
  };

  const addColor = () => {
    const color = prompt('Enter color:');
    if (color && !colors.includes(color)) {
      setColors([...colors, color]);
    }
  };

  const removeColor = (color: string) => {
    setColors(colors.filter(c => c !== color));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSaving(true);
    setError(null);
    
    try {
      await addDoc(collection(db, 'products'), {
        ...formData,
        mrp: Number(formData.mrp),
        retailPrice: Number(formData.retailPrice),
        gstRate: Number(formData.gstRate),
        baseStock: Number(formData.baseStock),
        sizes,
        colors,
        createdAt: serverTimestamp(),
      });

      setIsSaving(false);
      setShowSuccess(true);
      
      // Reset form
      setFormData({
        name: '',
        barcode: '',
        productCode: '',
        brand: '',
        category: 'Footwear',
        mrp: '',
        retailPrice: '',
        gstRate: '18',
        baseStock: '',
        description: '',
      });
      
      setTimeout(() => setShowSuccess(false), 3000);
    } catch (err: any) {
      console.error('Error saving product:', err);
      setError(err.message || 'Failed to save product. Check permissions.');
      setIsSaving(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div className="flex justify-between items-end">
        <div className="flex flex-col gap-1">
          <h1 className="text-3xl font-black text-slate-900 dark:text-white tracking-tight">New Product Entry</h1>
          <p className="text-slate-500 dark:text-slate-400">Add new footwear items to your master inventory catalog.</p>
        </div>
      </div>

      {error && (
        <div className="p-4 bg-red-50 border border-red-200 text-red-600 rounded-xl text-sm font-medium">
          {error}
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Main Info */}
          <Card className="md:col-span-2 p-6 space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Tag size={14} /> Product Name
                </label>
                <input 
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleInputChange}
                  className="w-full h-11 px-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  placeholder="e.g. Air Max 270"
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Layers size={14} /> Brand
                </label>
                <input 
                  required
                  name="brand"
                  value={formData.brand}
                  onChange={handleInputChange}
                  className="w-full h-11 px-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  placeholder="e.g. Nike"
                />
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Barcode size={14} /> Barcode / EAN
                </label>
                <div className="relative">
                  <input 
                    required
                    name="barcode"
                    value={formData.barcode}
                    onChange={handleInputChange}
                    className="w-full h-11 pl-10 pr-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                    placeholder="Scan or type barcode"
                  />
                  <Barcode className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" size={18} />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold uppercase tracking-wider text-slate-500 flex items-center gap-2">
                  <Hash size={14} /> Product Code / SKU
                </label>
                <input 
                  required
                  name="productCode"
                  value={formData.productCode}
                  onChange={handleInputChange}
                  className="w-full h-11 px-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all"
                  placeholder="e.g. NK-AM270-WHT"
                />
              </div>
            </div>

            <div className="space-y-2">
              <label className="text-xs font-bold uppercase tracking-wider text-slate-500">Description & Features</label>
              <textarea 
                name="description"
                value={formData.description}
                onChange={handleInputChange}
                rows={4}
                className="w-full p-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl focus:ring-2 focus:ring-primary/20 focus:border-primary transition-all resize-none"
                placeholder="Enter product details, material, extra features..."
              />
            </div>
          </Card>

          {/* Pricing & Stock */}
          <div className="space-y-6">
            <Card className="p-6 space-y-4">
              <h3 className="font-bold text-sm uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800 pb-2">Pricing & Initial Stock</h3>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 flex items-center gap-1">
                    <IndianRupee size={12} /> MRP
                  </label>
                  <input 
                    required
                    type="number"
                    name="mrp"
                    value={formData.mrp}
                    onChange={handleInputChange}
                    className="w-full h-11 px-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold"
                    placeholder="0.00"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500 flex items-center gap-1">
                    <IndianRupee size={12} /> Retail
                  </label>
                  <input 
                    required
                    type="number"
                    name="retailPrice"
                    value={formData.retailPrice}
                    onChange={handleInputChange}
                    className="w-full h-11 px-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl font-bold text-primary"
                    placeholder="0.00"
                  />
                </div>
              </div>
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500">GST %</label>
                  <select 
                    name="gstRate"
                    value={formData.gstRate}
                    onChange={handleInputChange}
                    className="w-full h-11 px-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                  >
                    <option value="0">0%</option>
                    <option value="5">5%</option>
                    <option value="12">12%</option>
                    <option value="18">18%</option>
                    <option value="28">28%</option>
                  </select>
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-slate-500">Opening Stock</label>
                  <input 
                    required
                    type="number"
                    name="baseStock"
                    value={formData.baseStock}
                    onChange={handleInputChange}
                    className="w-full h-11 px-4 bg-slate-50 dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-xl"
                    placeholder="0"
                  />
                </div>
              </div>
            </Card>

            <Card className="p-6 bg-primary/5 border-primary/20">
              <div className="flex items-start gap-3 text-primary">
                <Info size={18} className="shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <p className="text-xs font-bold uppercase tracking-wider">Cloud Storage Active</p>
                  <p className="text-[11px] leading-relaxed opacity-80">
                    Firebase is configured. All products will be securely stored in your cloud database.
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Variants */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-sm uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <Ruler size={16} /> Available Sizes
              </h3>
              <button 
                type="button"
                onClick={addSize}
                className="p-1.5 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors"
              >
                <Plus size={16} />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {sizes.map(size => (
                <div key={size} className="group relative">
                  <Badge variant="info" className="pr-8 py-1.5 px-3 text-sm">
                    {size}
                  </Badge>
                  <button 
                    type="button"
                    onClick={() => removeSize(size)}
                    className="absolute right-1 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="font-bold text-sm uppercase tracking-widest text-slate-400 flex items-center gap-2">
                <Palette size={16} /> Available Colors
              </h3>
              <button 
                type="button"
                onClick={addColor}
                className="p-1.5 bg-primary/10 text-primary rounded-lg hover:bg-primary/20 transition-colors"
              >
                <Plus size={16} />
              </button>
            </div>
            <div className="flex flex-wrap gap-2">
              {colors.map(color => (
                <div key={color} className="group relative">
                  <Badge variant="outline" className="pr-8 py-1.5 px-3 text-sm border-slate-200">
                    {color}
                  </Badge>
                  <button 
                    type="button"
                    onClick={() => removeColor(color)}
                    className="absolute right-1 top-1/2 -translate-y-1/2 p-1 text-slate-400 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-all"
                  >
                    <Trash2 size={12} />
                  </button>
                </div>
              ))}
            </div>
          </Card>
        </div>

        <div className="flex justify-end gap-4">
          <Button variant="ghost" type="button">Cancel</Button>
          <Button 
            type="submit" 
            className="px-12 h-14 text-lg" 
            icon={Save}
            loading={isSaving}
          >
            {isSaving ? 'Saving...' : 'Save Product'}
          </Button>
        </div>
      </form>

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
              <p className="font-bold">Product Added Successfully!</p>
              <p className="text-xs opacity-80">Item has been added to the master inventory.</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};
