import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import { Plus, User, Phone, MapPin, CreditCard, UserCheck } from 'lucide-react';
import { Modal } from '../components/Modal';

const Customers: React.FC = () => {
  const { customers, sales, collections, addCustomer } = useData();
  const [isModalOpen, setModalOpen] = useState(false);

  // Form State
  const [name, setName] = useState('');
  const [address, setAddress] = useState('');
  const [contact, setContact] = useState('');
  const [paymentTerm, setPaymentTerm] = useState('');
  const [responsiblePerson, setResponsiblePerson] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    addCustomer({
      name, address, contact, paymentTerm, responsiblePerson
    });
    setModalOpen(false);
    setName(''); setAddress(''); setContact(''); setPaymentTerm(''); setResponsiblePerson('');
  };

  // Calculate balance per customer
  const getBalance = (customerId: string) => {
    const totalSales = sales
      .filter(s => s.customerId === customerId)
      .reduce((acc, s) => acc + s.totalAmount, 0);
    const totalCollections = collections
      .filter(c => c.customerId === customerId)
      .reduce((acc, c) => acc + c.amount, 0);
    return totalSales - totalCollections;
  };

  return (
    <div className="pb-20 space-y-4">
      <div className="flex justify-between items-center sticky top-0 bg-gray-50 pt-2 pb-2 z-10">
        <h2 className="text-2xl font-bold text-gray-800">Müşteriler</h2>
        <button 
          onClick={() => setModalOpen(true)}
          className="bg-brand-500 hover:bg-brand-600 text-white px-4 py-2 rounded-full flex items-center gap-2 text-sm font-medium shadow-md transition-all active:scale-95"
        >
          <Plus size={16} /> Yeni Müşteri
        </button>
      </div>

      <div className="space-y-4">
        {customers.map((customer) => {
          const balance = getBalance(customer.id);
          return (
            <div key={customer.id} className="bg-white p-5 rounded-2xl shadow-sm border border-gray-100 relative overflow-hidden">
               {/* Balance Stripe */}
               <div className={`absolute left-0 top-0 bottom-0 w-1.5 ${balance > 0 ? 'bg-red-500' : 'bg-green-500'}`}></div>
               
               <div className="flex justify-between items-start mb-3 pl-2">
                 <div>
                   <h3 className="font-bold text-lg text-gray-800">{customer.name}</h3>
                   <div className="flex items-center gap-1 text-sm text-gray-500 mt-1">
                     <UserCheck size={14} /> {customer.responsiblePerson}
                   </div>
                 </div>
                 <div className="text-right">
                    <div className="text-xs text-gray-400 mb-1">Güncel Bakiye</div>
                    <div className={`text-xl font-bold ${balance > 0 ? 'text-red-500' : 'text-green-600'}`}>
                      {balance > 0 ? '-' : ''}₺{Math.abs(balance).toLocaleString()}
                    </div>
                 </div>
               </div>

               <div className="border-t border-gray-100 pt-3 flex flex-col gap-2 pl-2">
                 <div className="flex items-center gap-2 text-sm text-gray-600">
                    <Phone size={14} className="text-brand-400" /> {customer.contact}
                 </div>
                 <div className="flex items-center gap-2 text-sm text-gray-600">
                    <MapPin size={14} className="text-brand-400" /> <span className="truncate">{customer.address}</span>
                 </div>
                 <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                    <CreditCard size={12} /> Vade: {customer.paymentTerm}
                 </div>
               </div>
            </div>
          );
        })}
      </div>

      <Modal isOpen={isModalOpen} onClose={() => setModalOpen(false)} title="Yeni Müşteri Ekle">
        <form onSubmit={handleSubmit} className="space-y-3">
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase">Firma Adı</label>
            <input type="text" required className="w-full p-2 border-b-2 border-gray-200 focus:border-brand-500 outline-none bg-transparent" value={name} onChange={e => setName(e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase">Yetkili Kişi</label>
            <input type="text" required className="w-full p-2 border-b-2 border-gray-200 focus:border-brand-500 outline-none bg-transparent" value={responsiblePerson} onChange={e => setResponsiblePerson(e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase">İletişim (Tel)</label>
            <input type="tel" required className="w-full p-2 border-b-2 border-gray-200 focus:border-brand-500 outline-none bg-transparent" value={contact} onChange={e => setContact(e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase">Adres</label>
            <textarea required rows={2} className="w-full p-2 border-b-2 border-gray-200 focus:border-brand-500 outline-none bg-transparent resize-none" value={address} onChange={e => setAddress(e.target.value)} />
          </div>
          <div>
            <label className="text-xs font-bold text-gray-500 uppercase">Vade Süreci</label>
            <input type="text" placeholder="Örn: Haftalık, Peşin" required className="w-full p-2 border-b-2 border-gray-200 focus:border-brand-500 outline-none bg-transparent" value={paymentTerm} onChange={e => setPaymentTerm(e.target.value)} />
          </div>
          
          <div className="pt-4">
            <button type="submit" className="w-full bg-brand-600 text-white py-3 rounded-xl font-bold hover:bg-brand-700 transition-colors">
              Müşteriyi Kaydet
            </button>
          </div>
        </form>
      </Modal>
    </div>
  );
};

export default Customers;
