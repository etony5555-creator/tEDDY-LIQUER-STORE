
import { Branch, Product, Staff, Expense } from './types';

export const INITIAL_PRODUCTS: Product[] = [
  { id: 'p1', name: 'Nile Special', price: 4000, cost: 3000, stock: 200, category: 'Beer' },
  { id: 'p2', name: 'Club Pilsener', price: 4000, cost: 3000, stock: 180, category: 'Beer' },
  { id: 'p3', name: 'Bell Lager', price: 3500, cost: 2800, stock: 150, category: 'Beer' },
  { id: 'p4', name: 'Uganda Waragi (Sachet)', price: 1000, cost: 700, stock: 500, category: 'Spirits' },
  { id: 'p5', name: 'Uganda Waragi (Small)', price: 5000, cost: 3500, stock: 50, category: 'Spirits' },
  { id: 'p6', name: 'Bond 7', price: 25000, cost: 18000, stock: 20, category: 'Spirits' },
  { id: 'p7', name: 'Jameson', price: 110000, cost: 90000, stock: 10, category: 'Whiskey' },
  { id: 'p8', name: 'Soda (Coke/Fanta)', price: 1500, cost: 1000, stock: 100, category: 'Soft Drinks' },
  { id: 'p9', name: 'Water (Rwenzori)', price: 1000, cost: 600, stock: 100, category: 'Soft Drinks' },
];

export const INITIAL_STAFF: Staff[] = [
  { id: 'u1', name: 'Boss (Owner)', pin: '1111', role: 'owner', department: 'Management' },
  { id: 'u2', name: 'Sarah (Store Manager)', pin: '3333', role: 'manager', branchId: 'b1', department: 'Management' },
  { id: 'u3', name: 'John (Kabalagala)', pin: '2222', role: 'cashier', branchId: 'b2', department: 'Sales' },
  { id: 'u4', name: 'Mary (Kansanga)', pin: '2222', role: 'cashier', branchId: 'b3', department: 'Sales' },
  { id: 'u5', name: 'Alex (Bar)', pin: '2222', role: 'cashier', branchId: 'b4', department: 'Sales' },
];

export const INITIAL_BRANCHES: Branch[] = [
  {
    id: 'b1',
    name: 'MAIN HUB (Dispatch)',
    type: 'storage',
    location: 'Warehouse / Center',
    manager: 'Sarah',
    revenue: 0,
    status: 'open',
    inventory: INITIAL_PRODUCTS.map(p => ({...p, stock: 500})),
    categories: ['Beer', 'Spirits', 'Whiskey', 'Soft Drinks'],
    settings: { lowStockThreshold: 50 }
  },
  {
    id: 'b2',
    name: 'Small Shop 1 (Kabalagala)',
    type: 'retail',
    location: 'Kabalagala Road',
    manager: 'John',
    revenue: 0,
    status: 'open',
    inventory: INITIAL_PRODUCTS.map(p => ({...p, stock: 50})),
    categories: ['Beer', 'Spirits', 'Whiskey', 'Soft Drinks'],
    settings: { lowStockThreshold: 10 }
  },
  {
    id: 'b3',
    name: 'Small Shop 2 (Kansanga)',
    type: 'retail',
    location: 'Kansanga',
    manager: 'Mary',
    revenue: 0,
    status: 'open',
    inventory: INITIAL_PRODUCTS.map(p => ({...p, stock: 50})),
    categories: ['Beer', 'Spirits', 'Whiskey', 'Soft Drinks'],
    settings: { lowStockThreshold: 10 }
  },
  {
    id: 'b4',
    name: 'TEDDY BAR & LOUNGE',
    type: 'bar',
    location: 'Muyenga',
    manager: 'Alex',
    revenue: 0,
    status: 'open',
    inventory: INITIAL_PRODUCTS.map(p => ({...p, stock: 100})),
    categories: ['Beer', 'Spirits', 'Whiskey', 'Soft Drinks'],
    settings: { lowStockThreshold: 20 }
  }
];

export const INITIAL_EXPENSES: Expense[] = [
  { id: 'e1', date: '2024-10-25', category: 'Stock', amount: 2000000, description: 'Beer Truck Delivery', branchId: 'b1' },
];

export const CATEGORY_COLORS: Record<string, string> = {
  'Beer': 'bg-amber-600/20 text-amber-500 border-amber-500/30',
  'Spirits': 'bg-purple-600/20 text-purple-400 border-purple-500/30',
  'Soft Drinks': 'bg-blue-600/20 text-blue-400 border-blue-500/30',
  'Whiskey': 'bg-orange-800/20 text-orange-400 border-orange-500/30',
  'Default': 'bg-gray-600/20 text-gray-400 border-gray-500/30'
};

export const formatCurrency = (amount: number) => {
  return new Intl.NumberFormat('en-UG', { style: 'currency', currency: 'UGX', maximumFractionDigits: 0 }).format(amount);
};
