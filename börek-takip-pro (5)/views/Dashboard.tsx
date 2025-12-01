
import React, { useMemo } from 'react';
import { useData } from '../context/DataContext';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { TrendingUp, Wallet, CreditCard, Banknote } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { sales, collections } = useData();

  // Helper to filter by date range
  const getStats = (days: number) => {
    const now = new Date();
    const cutoff = new Date(now.setDate(now.getDate() - days));
    
    const filteredSales = sales.filter(s => new Date(s.date) >= cutoff);
    const filteredCollections = collections.filter(c => new Date(c.date) >= cutoff);

    const totalSales = filteredSales.reduce((acc, curr) => acc + curr.totalAmount, 0);
    const totalCollections = filteredCollections.reduce((acc, curr) => acc + curr.amount, 0);
    
    return { totalSales, totalCollections };
  };

  const daily = useMemo(() => getStats(1), [sales, collections]);
  const weekly = useMemo(() => getStats(7), [sales, collections]);
  const monthly = useMemo(() => getStats(30), [sales, collections]);
  const allTimeSales = useMemo(() => sales.reduce((acc, curr) => acc + curr.totalAmount, 0), [sales]);
  const allTimeCollections = useMemo(() => collections.reduce((acc, curr) => acc + curr.amount, 0), [collections]);
  const pendingPayment = allTimeSales - allTimeCollections;

  const chartData = [
    { name: 'Günlük', satis: daily.totalSales, tahsilat: daily.totalCollections },
    { name: 'Haftalık', satis: weekly.totalSales, tahsilat: weekly.totalCollections },
    { name: 'Aylık', satis: monthly.totalSales, tahsilat: monthly.totalCollections },
  ];

  return (
    <div className="space-y-6 pb-20">
      <header className="mb-4">
        <h2 className="text-2xl font-bold text-gray-800">Genel Özet</h2>
        <p className="text-gray-500 text-sm">Finansal durumunuzun anlık özeti</p>
      </header>

      {/* Main Big Cards */}
      <div className="grid grid-cols-2 gap-3">
        {/* Sales Card */}
        <div className="bg-gradient-to-br from-brand-500 to-brand-600 rounded-2xl p-4 text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 opacity-10">
             <TrendingUp size={48} />
          </div>
          <div className="flex items-center gap-2 mb-2 opacity-90 relative z-10">
            <TrendingUp size={18} />
            <span className="text-sm font-medium">Top. Satış</span>
          </div>
          <div className="text-xl font-bold relative z-10">₺{allTimeSales.toLocaleString('tr-TR')}</div>
          <div className="text-[10px] mt-1 opacity-75 relative z-10">Tüm zamanlar</div>
        </div>

        {/* Collections Card (New) */}
        <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-2xl p-4 text-white shadow-lg relative overflow-hidden">
          <div className="absolute top-0 right-0 p-2 opacity-10">
             <Banknote size={48} />
          </div>
          <div className="flex items-center gap-2 mb-2 opacity-90 relative z-10">
            <Banknote size={18} />
            <span className="text-sm font-medium">Top. Tahsilat</span>
          </div>
          <div className="text-xl font-bold relative z-10">₺{allTimeCollections.toLocaleString('tr-TR')}</div>
          <div className="text-[10px] mt-1 opacity-75 relative z-10">Kasa girişi</div>
        </div>
        
        {/* Balance Card (Full Width) */}
        <div className="col-span-2 bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl p-5 text-white shadow-lg flex justify-between items-center relative overflow-hidden">
          <div className="absolute top-0 right-0 p-4 opacity-10">
             <Wallet size={64} />
          </div>
          <div className="relative z-10">
            <div className="flex items-center gap-2 mb-1 opacity-90">
              <Wallet size={20} />
              <span className="text-sm font-medium">Kalan Alacak</span>
            </div>
            <div className="text-xs opacity-75">Tahsil edilmeyi bekleyen</div>
          </div>
          <div className="text-3xl font-bold relative z-10">₺{pendingPayment.toLocaleString('tr-TR')}</div>
        </div>
      </div>

      {/* Detailed Stats Row */}
      <div className="grid grid-cols-3 gap-2">
         <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
            <span className="text-xs text-gray-500 mb-1">Günlük Satış</span>
            <span className="font-bold text-brand-600">₺{daily.totalSales.toLocaleString()}</span>
         </div>
         <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
            <span className="text-xs text-gray-500 mb-1">Haftalık Satış</span>
            <span className="font-bold text-brand-600">₺{weekly.totalSales.toLocaleString()}</span>
         </div>
         <div className="bg-white p-3 rounded-xl shadow-sm border border-gray-100 flex flex-col items-center justify-center text-center">
            <span className="text-xs text-gray-500 mb-1">Aylık Satış</span>
            <span className="font-bold text-brand-600">₺{monthly.totalSales.toLocaleString()}</span>
         </div>
      </div>

      {/* Chart Section */}
      <div className="bg-white p-4 rounded-2xl shadow-sm border border-gray-100">
        <h3 className="font-bold text-gray-800 mb-4 flex items-center gap-2">
           <CreditCard size={18} className="text-brand-500"/>
           Satış vs Tahsilat Analizi
        </h3>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 5, right: 0, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f3f4f6" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#6b7280'}} dy={10} />
              <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#6b7280'}} />
              <Tooltip 
                cursor={{fill: '#f9fafb'}}
                contentStyle={{borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)'}}
              />
              <Bar dataKey="satis" name="Satış" radius={[4, 4, 0, 0]} maxBarSize={40}>
                {chartData.map((entry, index) => (
                  <Cell key={`cell-s-${index}`} fill="#f97316" />
                ))}
              </Bar>
              <Bar dataKey="tahsilat" name="Tahsilat" radius={[4, 4, 0, 0]} maxBarSize={40}>
                 {chartData.map((entry, index) => (
                  <Cell key={`cell-t-${index}`} fill="#22c55e" /> // Green color for collections
                ))}
              </Bar>
            </BarChart>
          </ResponsiveContainer>
        </div>
        <div className="flex justify-center gap-6 mt-4 text-xs font-medium text-gray-500">
           <div className="flex items-center gap-2">
             <div className="w-3 h-3 rounded-full bg-brand-500"></div> Satış
           </div>
           <div className="flex items-center gap-2">
             <div className="w-3 h-3 rounded-full bg-green-500"></div> Tahsilat
           </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
