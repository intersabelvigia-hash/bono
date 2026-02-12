export interface Voucher {
  id: string;
  code: string; // QR Code content
  initialBalance: number;
  currentBalance: number;
  customerName: string;
  expirationDate: string;
  status: 'active' | 'used' | 'expired';
}

export interface Redemption {
  id: string;
  voucherId: string;
  voucherCode: string;
  amount: number;
  invoiceNumber: string;
  notes: string;
  date: string;
}

export type ViewMode = 'scan' | 'history' | 'admin' | 'details' | 'reports';
