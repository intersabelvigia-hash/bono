
import React from 'react';
import { Voucher } from './types';

export const INITIAL_VOUCHERS: Voucher[] = [
  {
    id: '1',
    code: 'QR-BONO-001',
    initialBalance: 500000,
    currentBalance: 500000,
    customerName: 'Juan Pérez',
    expirationDate: '2025-12-31',
    status: 'active',
  },
  {
    id: '2',
    code: 'QR-BONO-002',
    initialBalance: 250000,
    currentBalance: 120000,
    customerName: 'María García',
    expirationDate: '2025-06-30',
    status: 'active',
  },
  {
    id: '3',
    code: 'QR-BONO-EXPIRED',
    initialBalance: 100000,
    currentBalance: 100000,
    customerName: 'Carlos López',
    expirationDate: '2023-12-31',
    status: 'expired',
  }
];

export const FORMAT_CURRENCY = (value: number) => {
  return new Intl.NumberFormat('es-CO', {
    style: 'currency',
    currency: 'COP',
    minimumFractionDigits: 0,
  }).format(value);
};
