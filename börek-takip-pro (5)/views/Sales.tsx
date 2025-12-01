import React, { useState, useMemo } from 'react';
import { useData } from '../context/DataContext';
import { Plus, Search, Calendar, Package } from 'lucide-react';
import { Modal } from '../components/Modal';

const Sales: React.FC = () => {
  const { sales, customers, products, addSale } = useData();
  const [isModalOpen, setModalOpen] = useState(false);
  const [filterDate, setFilterDate] = useState('');
  
  // Form State
  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  const [selectedProductId, setSelectedProductId] = useState('');
  const [quantity, setQuantity] = useState('');
  const [price, setPrice] = useState('');

  // When product changes, update default price
  const handleProductChange = (prodId: string) => {
    setSelectedProductId(prodId);
    const prod = products.find(p => p.id === prodId);
    if (prod) {
      setPrice(prod.priceHot.toString());
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomerId || !selectedProductId || !quantity || !price) return;

    const prod = products.find(p => p.id === selectedProductId);

    addSale({
      customerId: selectedCustomerId,
      productId: selectedProductId,
      quantity: parseFloat(quantity),
      price: parseFloat(price),
      unit: prod ? prod.unit : ('' as any),
      date: new Date().toISOString() // Using current time for instant update
    });
    setModalOpen(false);
    // Reset
    setSelectedCustomerId('');
    setSelectedProductId('');
    setQuantity('');
    setPrice('');
  };

  const filteredSales = useMemo(() => {
    if (!filterDate) return sales;
    return sales.filter(s => s.date.startsWith(filterDate));
  }, [sales, filterDate]);

  return (
    <div className="pb-20 space-y-4">
      <div className="flex justify-between items-center sticky top-0 bg-gray-50 pt-2 pb-2 z-10">
        <h2 className="text-2xl font-bold text-gray-800">Satışlar</h2>
        <button 
          onClick={() => setModalOpen(true)}
          className="bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium shadow-md transition-all active:scale-95"
        >
          <Plus size={16} /> Yeni Satış
        </button>
      </div>

      <div className="relative">
        <div className="absolute inset-y-0 left-3 flex items-center pointer-events-none text-gray-400">
           <Calendar size={18} />
        </div>
        <input 
          type="date"
          className="w-full pl-10 pr-4 py-3 bg-white border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-500 text-gray-700"
          value={filterDate}
          onChange={(e) => setFilterDate(e.target.value)}
        />
      </div>

      <div className="space-y-3">
        {filteredSales.length === 0 ? (
            <div className="text-center py-10 text-gray-400">Kayıt bulunamadı.</div>
        ) : (
            filteredSales.map((sale) => (
            <div key={sale.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center animate-in slide-in-from-bottom-2 duration-300">
                <div>
                <div className="font-bold text-gray-800">{sale.customerName}</div>
                <div className="text-sm text-gray-500 flex items-center gap-1">
                    <Package size={12} />
                    {sale.productName} • {sale.quantity} {sale.unit}
                </div>
                <div className="text-xs text-gray-400 mt-1">
                    {new Date(sale.date).toLocaleString('tr-TR')}
                </div>
                </div>
                <div className="text-right">
                <div className="font-bold text-brand-600 text-lg">₺{sale.totalAmount.toLocaleString()}</div>
                <div className="text-xs text-gray-400">Birim: ₺{sale.price}</div>
                </div>
            </div>
            ))
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)} title="Yeni Satış Ekle">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Müşteri</label>
            <select 
              required
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
              value={selectedCustomerId}
              onChange={(e) => setSelectedCustomerId(e.target.value)}
            >
              <option value="">Seçiniz...</option>
              {customers.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ürün</label>
            <select 
              required
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
              value={selectedProductId}
              onChange={(e) => handleProductChange(e.target.value)}
            >
              <option value="">Seçiniz...</option>
              {products.map(p => <option key={p.id} value={p.id}>{p.name}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Miktar</label>
               <input 
                 type="number"
                 step="0.01"
                 required
                 className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                 placeholder="0.00"
                 value={quantity}
                 onChange={(e) => setQuantity(e.target.value)}
               />
            </div>
            <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Fiyat (Birim)</label>
               <input 
                 type="number"
                 step="0.01"
                 required
                 className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                 value={price}
                 onChange={(e) => setPrice(e.target.value)}
               />
            </div>
          </div>
          
          <div className="pt-2">
            <button type="submit" className="w-full bg-brand-600 text-white py-3 rounded-xl font-bold hover:bg-brand-700 transition-colors">
              Satışı Kaydet
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Sales;
