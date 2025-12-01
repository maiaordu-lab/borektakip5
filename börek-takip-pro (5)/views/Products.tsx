import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Plus, Tag, Snowflake, Flame } from 'lucide-react';
import { Modal } from '../components/Modal';
import { Unit } from '../types';

const Products: React.FC = () => {
  const { products, addProduct } = useData();
  const [isModalOpen, setModalOpen] = useState(false);

  const [name, setName] = useState('');
  const [unit, setUnit] = useState<Unit>(Unit.TEPSI);
  const [priceHot, setPriceHot] = useState('');
  const [priceFrozen, setPriceFrozen] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addProduct({
      name,
      unit,
      priceHot: parseFloat(priceHot),
      priceFrozen: parseFloat(priceFrozen)
    });
    setModalOpen(false);
    setName('');
    setPriceHot('');
    setPriceFrozen('');
  };

  return (
    <div className="pb-20 space-y-4">
      <div className="flex justify-between items-center sticky top-0 bg-gray-50 pt-2 pb-2 z-10">
        <h2 className="text-2xl font-bold text-gray-800">Ürün Listesi</h2>
        <button 
          onClick={() => setModalOpen(true)}
          className="bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium shadow-md transition-all active:scale-95"
        >
          <Plus size={16} /> Ürün Ekle
        </button>
      </div>

      <div className="grid grid-cols-1 gap-3">
        {products.map((product) => (
          <div key={product.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center">
             <div>
                <div className="font-bold text-gray-800 text-lg flex items-center gap-2">
                  <Tag size={18} className="text-brand-500" />
                  {product.name}
                </div>
                <div className="text-xs text-gray-500 mt-1 uppercase tracking-wide bg-gray-100 inline-block px-2 py-0.5 rounded">
                  Birim: {product.unit}
                </div>
             </div>
             <div className="text-right space-y-1">
                <div className="flex items-center justify-end gap-1 text-red-500 text-sm font-medium">
                  <Flame size={14} /> ₺{product.priceHot}
                </div>
                <div className="flex items-center justify-end gap-1 text-blue-500 text-sm font-medium">
                  <Snowflake size={14} /> ₺{product.priceFrozen}
                </div>
             </div>
          </div>
        ))}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)} title="Yeni Ürün Tanımla">
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Ürün Adı</label>
            <input 
              type="text"
              required
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Birim</label>
            <select 
              className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
              value={unit}
              onChange={(e) => setUnit(e.target.value as Unit)}
            >
              {Object.values(Unit).map(u => <option key={u} value={u}>{u}</option>)}
            </select>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Sıcak Satış (₺)</label>
               <input 
                 type="number"
                 required
                 className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                 value={priceHot}
                 onChange={(e) => setPriceHot(e.target.value)}
               />
            </div>
            <div>
               <label className="block text-sm font-medium text-gray-700 mb-1">Donuk Satış (₺)</label>
               <input 
                 type="number"
                 required
                 className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none"
                 value={priceFrozen}
                 onChange={(e) => setPriceFrozen(e.target.value)}
               />
            </div>
          </div>
          
          <div className="pt-2">
            <button type="submit" className="w-full bg-brand-600 text-white py-3 rounded-xl font-bold hover:bg-brand-700 transition-colors">
              Ürünü Kaydet
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Products;
