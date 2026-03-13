import React, { useState } from 'react';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { POS } from './components/POS';
import { StockAgeing } from './components/StockAgeing';
import { PhysicalStockEntry } from './components/PhysicalStockEntry';
import { StockLog } from './components/StockLog';
import { Customers } from './components/Customers';
import { ProfitLoss } from './components/ProfitLoss';
import { SalesmanPerformance } from './components/SalesmanPerformance';
import { Suppliers } from './components/Suppliers';
import { PurchaseOrders } from './components/PurchaseOrders';
import { ProductEntry } from './components/ProductEntry';
import { GSTInvoice } from './components/GSTInvoice';
import { View } from './types';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');

  const renderView = () => {
    switch (currentView) {
      case 'dashboard':
        return <Dashboard />;
      case 'pos':
        return <POS />;
      case 'stock-ageing':
        return <StockAgeing />;
      case 'physical-stock':
        return <PhysicalStockEntry />;
      case 'stock-log':
        return <StockLog />;
      case 'customers':
        return <Customers />;
      case 'profit-loss':
        return <ProfitLoss />;
      case 'salesman-performance':
        return <SalesmanPerformance />;
      case 'suppliers':
        return <Suppliers />;
      case 'purchase-orders':
        return <PurchaseOrders />;
      case 'product-entry':
        return <ProductEntry />;
      case 'gst-invoice':
        return <GSTInvoice />;
      default:
        return (
          <div className="flex flex-col items-center justify-center h-[60vh] text-slate-400">
            <p className="text-xl font-bold">Module Under Construction</p>
            <p className="text-sm">The {currentView} module is coming soon.</p>
          </div>
        );
    }
  };

  const getTitle = () => {
    switch (currentView) {
      case 'dashboard': return 'Dashboard Overview';
      case 'pos': return 'POS Terminal';
      case 'stock-ageing': return 'Stock Ageing Report';
      case 'product-entry': return 'New Product Entry';
      case 'gst-invoice': return 'GST Tax Invoice';
      case 'inventory': return 'Inventory Management';
      case 'customers': return 'Customer Database';
      case 'reports': return 'Analytics & Reports';
      case 'accounts': return 'Financial Accounts';
      case 'stocks': return 'Stock Management';
      default: return 'Walk N Style ERP';
    }
  };

  return (
    <Layout 
      currentView={currentView} 
      onViewChange={setCurrentView}
      title={getTitle()}
    >
      {renderView()}
    </Layout>
  );
}
