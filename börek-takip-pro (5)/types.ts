export enum Unit {
  TEPSI = 'Tepsi',
  KG = 'Kg',
  ADET = 'Adet'
}

export interface Product {
  id: string;
  name: string;
  unit: Unit;
  priceHot: number;
  priceFrozen: number;
}

export interface Customer {
  id: string;
  name: string;
  address: string;
  contact: string;
  paymentTerm: string; // Vade süreci
  responsiblePerson: string;
  createdAt: string;
}

export interface Sale {
  id: string;
  customerId: string;
  customerName: string;
  productId: string;
  productName: string;
  quantity: number;
  unit: Unit;
  price: number;
  totalAmount: number;
  date: string; // ISO String
}

export interface Collection {
  id: string;
  customerId: string;
  customerName: string;
  amount: number;
  date: string; // ISO String
}

export type ViewState = 'dashboard' | 'sales' | 'collections' | 'products' | 'customers';
