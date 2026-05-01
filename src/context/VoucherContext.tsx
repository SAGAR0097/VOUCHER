import React, { createContext, useContext, useState, useEffect } from 'react';
import { Voucher } from '../types';

interface VoucherContextType {
  vouchers: Voucher[];
  addVoucher: (voucher: Omit<Voucher, 'id' | 'createdAt'>) => void;
  updateVoucher: (id: string, voucher: Partial<Voucher>) => void;
  deleteVoucher: (id: string) => void;
}

const VoucherContext = createContext<VoucherContextType | null>(null);

export function VoucherProvider({ children }: { children: React.ReactNode }) {
  const [vouchers, setVouchers] = useState<Voucher[]>(() => {
    const saved = localStorage.getItem('vouchers');
    return saved ? JSON.parse(saved) : [];
  });

  useEffect(() => {
    localStorage.setItem('vouchers', JSON.stringify(vouchers));
  }, [vouchers]);

  const addVoucher = (voucher: Omit<Voucher, 'id' | 'createdAt'>) => {
    const newVoucher: Voucher = {
      ...voucher,
      id: crypto.randomUUID(),
      createdAt: new Date().toISOString(),
    };
    setVouchers((prev) => [newVoucher, ...prev]);
  };

  const updateVoucher = (id: string, updatedVoucher: Partial<Voucher>) => {
    setVouchers((prev) =>
      prev.map((v) => (v.id === id ? { ...v, ...updatedVoucher } : v))
    );
  };

  const deleteVoucher = (id: string) => {
    setVouchers((prev) => prev.filter((v) => v.id !== id));
  };

  return (
    <VoucherContext.Provider value={{ vouchers, addVoucher, updateVoucher, deleteVoucher }}>
      {children}
    </VoucherContext.Provider>
  );
}

export function useVouchers() {
  const context = useContext(VoucherContext);
  if (!context) throw new Error('useVouchers must be used within VoucherProvider');
  return context;
}
