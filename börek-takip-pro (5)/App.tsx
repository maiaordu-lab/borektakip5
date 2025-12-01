
import React, { useState } from 'react';
import { DataProvider, useData } from './context/DataContext';
import { Navbar } from './components/Navbar';
import Dashboard from './views/Dashboard';
import Sales from './views/Sales';
import Collections from './views/Collections';
import Products from './views/Products';
import Customers from './views/Customers';
import { ViewState } from './types';
import { ChefHat, WifiOff, AlertTriangle } from 'lucide-react';

const AppContent: React.FC = () => {
  const [currentView, setCurrentView] = useState<ViewState>('dashboard');
  const { isDemoMode, connectionError } = useData();

  const renderView = () => {
    switch (currentView) {
      case 'dashboard': return <Dashboard />;
      case 'sales': return <Sales />;
      case 'collections': return <Collections />;
      case 'products': return <Products />;
      case 'customers': return <Customers />;
      default: return <Dashboard />;
    }
  };

  return (
    <div className="flex flex-col h-full bg-gray-50">
      {/* Demo Mode / Error Banner */}
      {isDemoMode && (
        <div className="bg-orange-100 text-orange-900 text-xs py-2 px-4 text-center font-medium flex flex-col items-center justify-center gap-1 border-b border-orange-200">
          <div className="flex items-center gap-2">
             <WifiOff size={14} />
             <span>Demo Modu Aktif (Çevrimdışı Veri)</span>
          </div>
          {connectionError && (
             <div className="text-orange-700 text-[10px] mt-1 flex items-center gap-1">
               <AlertTriangle size={10} />
               {connectionError}
             </div>
          )}
        </div>
      )}

      {/* Top Header */}
      <header className="bg-white shadow-sm px-4 py-3 z-20 flex items-center justify-center gap-2 border-b border-gray-100">
        <div className="bg-brand-100 p-2 rounded-lg text-brand-600">
            <ChefHat size={24} />
        </div>
        <h1 className="text-xl font-black text-gray-800 tracking-tight">BÖREK<span className="text-brand-600">TAKİP</span></h1>
      </header>

      {/* Main Content Area */}
      <main className="flex-1 overflow-y-auto p-4 w-full max-w-lg mx-auto no-scrollbar">
        {renderView()}
      </main>

      {/* Bottom Navigation */}
      <Navbar currentView={currentView} setView={setCurrentView} />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <DataProvider>
      <AppContent />
    </DataProvider>
  );
};

export default App;
