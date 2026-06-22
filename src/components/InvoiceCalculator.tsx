'use client';

import React, { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Plus, X, Download, Receipt } from 'lucide-react';
import { Button } from '@/components/ui/button';

type LineItem = {
  id: string;
  name: string;
  price: number;
  quantity: number;
};

export default function InvoiceCalculator() {
  const [items, setItems] = useState<LineItem[]>([
    { id: '1', name: 'Web Development Services', price: 1000, quantity: 1 }
  ]);
  const [gstPercentage, setGstPercentage] = useState<number>(18);
  const [clientName, setClientName] = useState('');
  const [invoiceDate, setInvoiceDate] = useState(() => new Date().toISOString().split('T')[0]);

  const addItem = () => {
    setItems([...items, { id: Date.now().toString(), name: '', price: 0, quantity: 1 }]);
  };

  const removeItem = (id: string) => {
    if (items.length === 1) return;
    setItems(items.filter(item => item.id !== id));
  };

  const updateItem = (id: string, field: keyof LineItem, value: string | number) => {
    setItems(items.map(item =>
      item.id === id ? { ...item, [field]: value } : item
    ));
  };

  const { subtotal, gstAmount, total } = useMemo(() => {
    const sub = items.reduce((acc, item) => acc + ((item.price || 0) * (item.quantity || 0)), 0);
    const gst = sub * (gstPercentage / 100);
    return { subtotal: sub, gstAmount: gst, total: sub + gst };
  }, [items, gstPercentage]);

  const fmt = (n: number) =>
    new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 2 }).format(n);

  const inputClass = "w-full px-4 py-3 rounded-xl border border-black/10 dark:border-neutral-800 bg-white/60 dark:bg-[#1A1A1A] text-foreground dark:text-white placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-black/20 dark:focus:ring-white/20 transition-all duration-200 text-sm font-medium";

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, delay: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="w-full max-w-3xl mx-auto"
    >
      {/* Main Card */}
      <div className="invoice-glass rounded-3xl shadow-2xl overflow-hidden">

        {/* Header */}
        <div className="px-8 pt-8 pb-6 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-neutral-900 to-neutral-700 dark:from-white dark:to-neutral-300 flex items-center justify-center">
              <Receipt className="w-5 h-5 text-white dark:text-black" />
            </div>
            <div>
              <h2 className="text-xl font-bold tracking-tight">Invoice</h2>
              <p className="text-xs text-muted-foreground">QuickGST Calculator</p>
            </div>
          </div>
          <Button
            variant="outline"
            size="sm"
            className="gap-2 rounded-xl no-print"
            onClick={() => window.print()}
          >
            <Download className="w-4 h-4" />
            Export
          </Button>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-black/10 dark:via-white/10 to-transparent" />

        {/* Meta Fields */}
        <div className="px-8 py-6 grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Billed To</label>
            <input
              type="text"
              placeholder="Client name"
              value={clientName}
              onChange={(e) => setClientName(e.target.value)}
              className={inputClass}
            />
          </div>
          <div>
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Date</label>
            <input
              type="date"
              value={invoiceDate}
              onChange={(e) => setInvoiceDate(e.target.value)}
              className={inputClass}
            />
          </div>
          <div className="no-print">
            <label className="block text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-2">Tax Rate</label>
            <div className="relative">
              <input
                type="number"
                value={gstPercentage}
                onChange={(e) => setGstPercentage(Number(e.target.value) || 0)}
                min="0"
                className={inputClass + " pr-10"}
              />
              <span className="absolute right-4 top-1/2 -translate-y-1/2 text-muted-foreground font-semibold text-sm pointer-events-none">%</span>
            </div>
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-black/10 dark:via-white/10 to-transparent" />

        {/* Line Items */}
        <div className="px-8 py-6">
          {/* Desktop Header */}
          <div className="hidden md:grid print:grid grid-cols-[3fr_1.2fr_0.8fr_1.2fr_44px] print:grid-cols-[3fr_1.2fr_0.8fr_1.2fr_44px] gap-3 px-1 pb-3 text-xs font-semibold text-muted-foreground uppercase tracking-wider">
            <div>Description</div>
            <div>Price</div>
            <div>Qty</div>
            <div className="text-right">Total</div>
            <div className="no-print" />
          </div>

          <div className="flex flex-col gap-3">
            {items.map((item, index) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: index * 0.05 }}
                className="invoice-item-row grid grid-cols-1 md:grid-cols-[3fr_1.2fr_0.8fr_1.2fr_44px] print:grid-cols-[3fr_1.2fr_0.8fr_1.2fr_44px] gap-3 items-center p-4 rounded-2xl bg-black/[0.02] dark:bg-white/[0.03] border border-black/5 dark:border-white/5"
              >
                <div>
                  <span className="block md:hidden text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1 no-print">Description</span>
                  <input type="text" placeholder="Service description" value={item.name} onChange={(e) => updateItem(item.id, 'name', e.target.value)} className={inputClass} />
                </div>
                <div>
                  <span className="block md:hidden text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1 no-print">Price</span>
                  <div className="relative">
                    <span className="absolute left-3 top-1/2 -translate-y-1/2 text-muted-foreground text-sm font-medium pointer-events-none">$</span>
                    <input type="number" placeholder="0" value={item.price || ''} onChange={(e) => updateItem(item.id, 'price', Number(e.target.value))} min="0" className={inputClass + " pl-7"} />
                  </div>
                </div>
                <div>
                  <span className="block md:hidden text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1 no-print">Qty</span>
                  <input type="number" placeholder="1" value={item.quantity || ''} onChange={(e) => updateItem(item.id, 'quantity', Number(e.target.value))} min="1" className={inputClass} />
                </div>
                <div className="text-right font-bold text-sm md:text-base">
                  <span className="block md:hidden text-xs font-semibold text-muted-foreground uppercase tracking-wider mb-1 text-left no-print">Total</span>
                  {fmt((item.price || 0) * (item.quantity || 0))}
                </div>
                <div className="no-print flex justify-end md:justify-center">
                  <button
                    onClick={() => removeItem(item.id)}
                    disabled={items.length === 1}
                    className="w-9 h-9 rounded-xl flex items-center justify-center text-muted-foreground hover:text-red-500 hover:bg-red-500/10 transition-all disabled:opacity-20 disabled:cursor-not-allowed"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          <div className="mt-4 no-print">
            <Button
              variant="outline"
              size="sm"
              className="gap-2 rounded-xl border-dashed"
              onClick={addItem}
            >
              <Plus className="w-4 h-4" />
              Add Item
            </Button>
          </div>
        </div>

        <div className="h-px bg-gradient-to-r from-transparent via-black/10 dark:via-white/10 to-transparent" />

        {/* Totals */}
        <div className="px-8 py-6 flex justify-end">
          <div className="w-full max-w-xs space-y-2">
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">Subtotal</span>
              <span className="font-medium">{fmt(subtotal)}</span>
            </div>
            <div className="flex justify-between text-sm">
              <span className="text-muted-foreground">GST ({gstPercentage}%)</span>
              <span className="font-medium">{fmt(gstAmount)}</span>
            </div>
            <div className="h-px bg-black/10 dark:bg-white/10 my-2" />
            <div className="flex justify-between items-end">
              <span className="text-sm font-semibold text-muted-foreground uppercase tracking-wider">Total</span>
              <motion.span
                layout
                className="text-3xl font-black tracking-tight"
              >
                {fmt(total)}
              </motion.span>
            </div>
          </div>
        </div>

      </div>
    </motion.div>
  );
}
