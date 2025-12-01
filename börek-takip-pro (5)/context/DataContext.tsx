
import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { Customer, Product, Sale, Collection, Unit } from '../types';
import { db } from '../firebaseConfig';
import { collection, addDoc, deleteDoc, doc, onSnapshot, query, orderBy, Timestamp } from 'firebase/firestore';

interface DataContextType {
  customers: Customer[];
  products: Product[];
  sales: Sale[];
  collections: Collection[];
  addCustomer: (customer: Omit<Customer, 'id' | 'createdAt'>) => void;
  addProduct: (product: Omit<Product, 'id'>) => void;
  addSale: (sale: Omit<Sale, 'id' | 'customerName' | 'productName' | 'totalAmount'>) => void;
  addCollection: (collection: Omit<Collection, 'id' | 'customerName'>) => void;
  deleteItem: (type: 'sales' | 'collections' | 'products' | 'customers', id: string) => void;
  isLoading: boolean;
  isDemoMode: boolean; // To indicate if we are in offline/fallback mode
  connectionError: string | null; // To show specific setup errors
}

const DataContext = createContext<DataContextType | undefined>(undefined);

// Local Storage Helpers
const getLocal = (key: string) => {
  try {
    const item = localStorage.getItem(key);
    return item ? JSON.parse(item) : [];
  } catch (e) {
    return [];
  }
};

const setLocal = (key: string, data: any) => {
  localStorage.setItem(key, JSON.stringify(data));
};

export const DataProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  // Initialize with local data first to prevent empty screens if offline
  const [customers, setCustomers] = useState<Customer[]>(() => getLocal('customers'));
  const [products, setProducts] = useState<Product[]>(() => getLocal('products'));
  const [sales, setSales] = useState<Sale[]>(() => getLocal('sales'));
  const [collections, setCollections] = useState<Collection[]>(() => getLocal('collections'));
  
  const [isLoading, setIsLoading] = useState(true);
  const [isDemoMode, setIsDemoMode] = useState(false);
  const [connectionError, setConnectionError] = useState<string | null>(null);

  // REAL-TIME LISTENERS
  useEffect(() => {
    let unsubCustomers: () => void;
    let unsubProducts: () => void;
    let unsubSales: () => void;
    let unsubCollections: () => void;
    let timeoutId: any;

    const handleError = (error: any) => {
      console.warn("Firebase connection failed, switching to Demo Mode.", error);
      setIsDemoMode(true);
      setIsLoading(false);
      
      // Capture specific error messages to help user
      if (error?.message?.includes('Cloud Firestore API')) {
        setConnectionError('Firestore API aktif değil. Lütfen Firebase Konsolundan veritabanı oluşturun.');
      } else if (error?.code === 'permission-denied') {
        setConnectionError('Erişim reddedildi. Veritabanı kuralları veya API ayarları hatalı.');
      } else {
        setConnectionError('Bağlantı hatası. Demo moduna geçildi.');
      }
    };

    // Safety Timeout: If Firebase hangs or doesn't respond in 3 seconds, force Demo Mode
    timeoutId = setTimeout(() => {
      if (isLoading) {
         console.warn("Firebase connection timed out (3s), forcing Demo Mode.");
         setIsDemoMode(true);
         setIsLoading(false);
         setConnectionError('Bağlantı zaman aşımı. İnternet yavaş veya ayarlar eksik.');
      }
    }, 3000);

    try {
      // 1. Listen to Customers
      unsubCustomers = onSnapshot(collection(db, 'customers'), (snapshot) => {
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Customer));
        setCustomers(data);
        // If we got data, we are connected!
        setIsDemoMode(false);
        setConnectionError(null);
        clearTimeout(timeoutId); 
      }, handleError);

      // 2. Listen to Products
      unsubProducts = onSnapshot(collection(db, 'products'), (snapshot) => {
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Product));
        setProducts(data);
      }, handleError);

      // 3. Listen to Sales
      const qSales = query(collection(db, 'sales'), orderBy('date', 'desc'));
      unsubSales = onSnapshot(qSales, (snapshot) => {
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Sale));
        setSales(data);
      }, handleError);

      // 4. Listen to Collections
      const qCollections = query(collection(db, 'collections'), orderBy('date', 'desc'));
      unsubCollections = onSnapshot(qCollections, (snapshot) => {
        const data = snapshot.docs.map(doc => ({ id: doc.id, ...doc.data() } as Collection));
        setCollections(data);
        setIsLoading(false); // Initial load done
        clearTimeout(timeoutId);
      }, handleError);

    } catch (err) {
      handleError(err);
    }

    return () => {
      if (unsubCustomers) unsubCustomers();
      if (unsubProducts) unsubProducts();
      if (unsubSales) unsubSales();
      if (unsubCollections) unsubCollections();
      if (timeoutId) clearTimeout(timeoutId);
    };
  }, []);

  // -- CRUD OPERATIONS (Hybrid: Firebase or Local) --

  const addCustomer = async (data: Omit<Customer, 'id' | 'createdAt'>) => {
    const newCustomer = { ...data, createdAt: new Date().toISOString() };
    
    if (isDemoMode) {
      const itemWithId = { ...newCustomer, id: Math.random().toString(36).substr(2, 9) };
      const updated = [...customers, itemWithId];
      setCustomers(updated);
      setLocal('customers', updated);
    } else {
      try {
        await addDoc(collection(db, 'customers'), newCustomer);
      } catch (e) { console.error(e); alert("Kayıt hatası: İnternet bağlantınızı kontrol edin."); }
    }
  };

  const addProduct = async (data: Omit<Product, 'id'>) => {
    if (isDemoMode) {
      const itemWithId = { ...data, id: Math.random().toString(36).substr(2, 9) };
      const updated = [...products, itemWithId];
      setProducts(updated);
      setLocal('products', updated);
    } else {
      try {
        await addDoc(collection(db, 'products'), data);
      } catch (e) { console.error(e); alert("Kayıt hatası."); }
    }
  };

  const addSale = async (data: Omit<Sale, 'id' | 'customerName' | 'productName' | 'totalAmount'>) => {
    const customer = customers.find(c => c.id === data.customerId);
    const product = products.find(p => p.id === data.productId);
    
    if (!customer || !product) return;

    const saleData = {
      ...data,
      customerName: customer.name,
      productName: product.name,
      totalAmount: data.quantity * data.price,
      date: data.date || new Date().toISOString()
    };

    if (isDemoMode) {
      const itemWithId = { ...saleData, id: Math.random().toString(36).substr(2, 9) };
      // Sort desc date
      const updated = [itemWithId, ...sales].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setSales(updated);
      setLocal('sales', updated);
    } else {
      try {
        await addDoc(collection(db, 'sales'), saleData);
      } catch (e) { console.error(e); alert("Kayıt hatası."); }
    }
  };

  const addCollection = async (data: Omit<Collection, 'id' | 'customerName'>) => {
    const customer = customers.find(c => c.id === data.customerId);
    if (!customer) return;

    const colData = {
      ...data,
      customerName: customer.name,
      date: data.date || new Date().toISOString()
    };

    if (isDemoMode) {
      const itemWithId = { ...colData, id: Math.random().toString(36).substr(2, 9) };
      const updated = [itemWithId, ...collections].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
      setCollections(updated);
      setLocal('collections', updated);
    } else {
      try {
        await addDoc(collection(db, 'collections'), colData);
      } catch (e) { console.error(e); alert("Kayıt hatası."); }
    }
  };

  const deleteItem = async (type: 'sales' | 'collections' | 'products' | 'customers', id: string) => {
    if (isDemoMode) {
      if (type === 'sales') {
         const u = sales.filter(i => i.id !== id); setSales(u); setLocal('sales', u);
      } else if (type === 'collections') {
         const u = collections.filter(i => i.id !== id); setCollections(u); setLocal('collections', u);
      } else if (type === 'products') {
         const u = products.filter(i => i.id !== id); setProducts(u); setLocal('products', u);
      } else if (type === 'customers') {
         const u = customers.filter(i => i.id !== id); setCustomers(u); setLocal('customers', u);
      }
    } else {
      try {
        await deleteDoc(doc(db, type, id));
      } catch (e) { console.error(e); alert("Silme başarısız."); }
    }
  };

  return (
    <DataContext.Provider value={{ customers, products, sales, collections, addCustomer, addProduct, addSale, addCollection, deleteItem, isLoading, isDemoMode, connectionError }}>
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => {
  const context = useContext(DataContext);
  if (!context) {
    throw new Error('useData must be used within a DataProvider');
  }
  return context;
};
