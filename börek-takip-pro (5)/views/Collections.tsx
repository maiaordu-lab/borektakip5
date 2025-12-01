import React, { useState, useMemo } from 'react';
import { useData } from '../context/DataContext';
import { Plus, Wallet, Calendar } from 'lucide-react';
import { Modal } from '../components/Modal';

const Collections: React.FC = () => {
  const { collections, customers, addCollection } = useData();
  const [isModalOpen, setModalOpen] = useState(false);
  const [filterDate, setFilterDate] = useState('');

  const [selectedCustomerId, setSelectedCustomerId] = useState('');
  const [amount, setAmount] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedCustomerId || !amount) return;

    addCollection({
      customerId: selectedCustomerId,
      amount: parseFloat(amount),
      date: new Date().toISOString()
    });
    setModalOpen(false);
    setSelectedCustomerId('');
    setAmount('');
  };

  const filteredCollections = useMemo(() => {
    if (!filterDate) return collections;
    return collections.filter(c => c.date.startsWith(filterDate));
  }, [collections, filterDate]);

  return (
    <div className="pb-20 space-y-4">
      <div className="flex justify-between items-center sticky top-0 bg-gray-50 pt-2 pb-2 z-10">
        <h2 className="text-2xl font-bold text-gray-800">Tahsilatlar</h2>
        <button 
          onClick={() => setModalOpen(true)}
          className="bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium shadow-md transition-all active:scale-95"
        >
          <Plus size={16} /> Yeni Tahsilat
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
        {filteredCollections.length === 0 ? (
             <div className="text-center py-10 text-gray-400">Tahsilat bulunamadı.</div>
        ) : (
            filteredCollections.map((collection) => (
            <div key={collection.id} className="bg-white p-4 rounded-xl shadow-sm border border-gray-100 flex justify-between items-center animate-in slide-in-from-bottom-2 duration-300">
                <div className="flex items-center gap-3">
                  <div className="bg-green-100 p-2 rounded-full text-green-600">
                    <Wallet size={20} />
                  </div>
                  <div>
                    <div className="font-bold text-gray-800">{collection.customerName}</div>
                    <div className="text-xs text-gray-400">
                        {new Date(collection.date).toLocaleString('tr-TR')}
                    </div>
                  </div>
                </div>
                <div className="font-bold text-green-600 text-lg">+₺{collection.amount.toLocaleString()}</div>
            </div>
            ))
        )}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)} title="Yeni Tahsilat Girişi">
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
             <label className="block text-sm font-medium text-gray-700 mb-1">Tahsil Edilen Tutar (₺)</label>
             <input 
               type="number"
               step="0.01"
               required
               className="w-full p-3 bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-brand-500 focus:outline-none text-lg font-bold"
               placeholder="0.00"
               value={amount}
               onChange={(e) => setAmount(e.target.value)}
             />
          </div>
          
          <div className="pt-2">
            <button type="submit" className="w-full bg-brand-600 text-white py-3 rounded-xl font-bold hover:bg-brand-700 transition-colors">
              Tahsilatı Onayla
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Collections;
