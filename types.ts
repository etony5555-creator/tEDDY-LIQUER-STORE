
export type BranchType = 'retail' | 'bar' | 'storage';

export interface Product {
  id: string;
  name: string;
  price: number;
  cost: number;
  stock: number;
  category: string;
  imageUrl?: string;
}

export type Department = 'Management' | 'Sales' | 'Security' | 'Cleaning' | 'Warehouse';
export type Role = 'owner' | 'manager' | 'cashier';

export interface Staff {
  id: string;
  name: string;
  pin: string;
  role: Role;
  department: Department;
  branchId?: string; 
}

export interface Shift {
  id: string;
  staffId: string;
  staffName: string;
  branchId: string;
  startTime: string;
  endTime?: string;
  cashStart: number;
  cashEnd?: number;
  salesTotal: number;
  cashSales: number;
  mobileSales: number;
  expectedCash: number;
  deficit: number;
  closingNote?: string;
  checklistCompleted: boolean;
  checklistItems?: { productName: string; expected: number; counted: number; status: 'ok' | 'mismatch' }[];
  status: 'active' | 'closed';
  auditTrail?: string[];
}

export interface TicketLine {
    productId: string;
    productName: string;
    qty: number;
    price: number;
    category: string;
    total: number;
}

export interface Transaction {
  id: string;
  branchId: string;
  staffId: string;
  shiftId: string;
  items: TicketLine[];
  totalAmount: number;
  paymentMethod: 'Cash' | 'Mobile Money' | 'Voucher';
  date: string;
  ticketCode?: string;
  status?: 'Paid' | 'Void';
}

export interface CCTVConfig {
  ip: string;
  name: string;
  recording: boolean;
  quality: '720p' | '1080p' | '4K';
}

export interface Branch {
  id: string;
  name: string;
  type: BranchType;
  location: string;
  manager: string;
  revenue: number;
  status: 'open' | 'closed';
  inventory: Product[];
  categories: string[];
  cameraUrl?: string;
  cctvConfig?: CCTVConfig;
  settings?: {
    lowStockThreshold: number;
    managerPin?: string;
    cashierPin?: string;
  };
}

export interface Expense {
  id: string;
  date: string;
  category: 'Rent' | 'Utilities' | 'Stock' | 'Salaries' | 'Misc' | 'Transport';
  amount: number;
  description: string;
  branchId: string;
}

export interface GlobalSettings {
  appName: string;
  appLogoUrl: string;
  defaultCashierPin: string;
  currencySymbol: string;
  lowStockThreshold: number;
}

export type TicketStatus = 'requested' | 'approved' | 'dispatched' | 'received' | 'cancelled';

export interface Ticket {
    id: string;
    code: string; 
    fromBranchId: string;
    toBranchId: string;
    category: 'sales' | 'transfer';
    type: 'order' | 'voucher' | 'transfer';
    status: TicketStatus;
    items?: {product: Product, qty: number}[];
    createdDate: string;
    note?: string;
    approvedBy?: string;
    dispatchedBy?: string;
    receivedBy?: string;
}

export type AppView = 'overview' | 'branch_dashboard' | 'pos' | 'reports' | 'settings' | 'store_manager' | 'staff' | 'cctv';

export interface TransferRecord {
  id: string;
  fromBranchId: string;
  toBranchId: string;
  items: {productId: string, productName: string, qty: number}[];
  date: string;
  status: 'completed';
  authorizedBy: string;
}
