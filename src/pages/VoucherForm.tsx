import React, { useState, useEffect, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, X, Save, ArrowLeft } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useVouchers } from '../context/VoucherContext';
import { Voucher, VoucherEntry, VoucherType, ACCOUNTS, TDS_TYPES } from '../types';
import { toast } from 'sonner';

interface VoucherFormProps {
  editVoucher?: Voucher;
  onClose: () => void;
}

export default function VoucherForm({ editVoucher, onClose }: VoucherFormProps) {
  const { user } = useAuth();
  const { addVoucher, updateVoucher } = useVouchers();
  
  const [group, setGroup] = useState(editVoucher?.group || 'CASH');
  const [voucherNo, setVoucherNo] = useState(editVoucher?.voucherNo || '1');
  const [date, setDate] = useState(editVoucher?.date || new Date().toISOString().split('T')[0]);
  const [type, setType] = useState<VoucherType>(editVoucher?.type || 'Payment');
  const [remarks, setRemarks] = useState(editVoucher?.remarks || '');
  const [accountHead, setAccountHead] = useState(editVoucher?.accountHead || '');
  const [closingBal, setClosingBal] = useState(editVoucher?.closingBal || 0);

  const [entries, setEntries] = useState<VoucherEntry[]>(
    editVoucher?.entries || [
      { 
        id: crypto.randomUUID(), 
        account: '', 
        narration: 'On Account', 
        billNo: '', 
        amount: 0, 
        mode: 'NA', 
        referenceNo: '', 
        vocType: 'Debit', 
        tdsApplicable: 'No' 
      }
    ]
  );

  const isAdmin = user?.role === 'admin';

  // Calculations
  const totals = useMemo(() => {
    let drTotal = 0;
    let crTotal = 0;
    
    entries.forEach(entry => {
      if (type === 'Payment') {
        drTotal += Number(entry.amount) || 0;
      } else {
        crTotal += Number(entry.amount) || 0;
      }
    });

    return { drTotal, crTotal };
  }, [entries, type]);

  const addRow = () => {
    setEntries([...entries, { 
      id: crypto.randomUUID(), 
      account: '', 
      narration: 'On Account', 
      billNo: '', 
      amount: 0, 
      mode: 'NA', 
      referenceNo: '', 
      vocType: type === 'Payment' ? 'Debit' : 'Credit', 
      tdsApplicable: 'No' 
    }]);
  };

  const removeRow = (id: string) => {
    if (entries.length > 1) {
      setEntries(entries.filter(e => e.id !== id));
    }
  };

  const updateEntry = (id: string, updates: Partial<VoucherEntry>) => {
    setEntries(entries.map(e => e.id === id ? { ...e, ...updates } : e));
  };

  const handleSave = () => {
    if (entries.some(e => !e.account || e.amount <= 0)) {
      toast.error('Please fill all account and amount fields');
      return;
    }

    const voucherData = {
      group,
      voucherNo,
      date,
      type,
      remarks,
      accountHead,
      closingBal,
      narration: entries[0]?.narration || 'On Account',
      entries,
      totalDebit: totals.drTotal,
      totalCredit: totals.crTotal,
    };

    if (editVoucher) {
      if (!isAdmin) {
        toast.error('Only admins can edit vouchers');
        return;
      }
      updateVoucher(editVoucher.id, voucherData);
      toast.success('Voucher updated successfully');
    } else {
      addVoucher(voucherData);
      toast.success('Voucher created successfully');
    }
    onClose();
  };

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      className="fixed inset-0 bg-black/40 backdrop-blur-sm z-50 flex items-center justify-center p-4 overflow-auto"
    >
      <motion.div 
        initial={{ scale: 0.98, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-[#f0f0f0] rounded shadow-2xl w-full max-w-7xl flex flex-col my-8"
      >
        {/* Top Purple Header */}
        <div className="bg-[#9fa8da] px-4 py-2 flex items-center justify-between text-slate-800">
          <div className="flex items-center gap-2">
            <button className="bg-[#f44336] text-white text-[11px] font-medium px-3 py-1.5 rounded-sm hover:brightness-110 shadow-sm">
              Show All
            </button>
            <button className="bg-[#ff9800] text-white text-[11px] font-medium px-3 py-1.5 rounded-sm hover:brightness-110 shadow-sm">
              Add New Voucher
            </button>
            <button className="bg-[#f44336] text-white text-[11px] font-medium px-3 py-1.5 rounded-sm hover:brightness-110 shadow-sm">
              Create Account
            </button>
          </div>
          
          <h2 className="text-lg font-medium text-slate-700 flex-1 text-center">
            Voucher Entry | {editVoucher ? 'Edit' : 'Create'}
          </h2>
          
          <button 
            onClick={handleSave}
            className="flex items-center gap-1.5 bg-[#ff9800] text-white text-[13px] font-semibold px-4 py-1.5 rounded-sm hover:brightness-110 shadow-sm"
          >
            <Save className="w-4 h-4" />
            Save
          </button>
        </div>

        {/* Top Info Bar */}
        <div className="p-4 grid grid-cols-2 md:grid-cols-7 gap-3 items-end bg-white border-b border-slate-200">
          <div className="space-y-1">
            <label className="text-[12px] text-slate-600 block">Group</label>
            <input 
              value={group}
              onChange={(e) => setGroup(e.target.value)}
              className="w-full border border-slate-300 px-2 py-1 text-sm bg-white focus:outline-indigo-500"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[12px] text-slate-600 block">Voucher No</label>
            <input 
              value={voucherNo}
              onChange={(e) => setVoucherNo(e.target.value)}
              className="w-full border border-slate-300 px-2 py-1 text-sm bg-white focus:outline-indigo-500"
            />
          </div>
          <div className="space-y-1 lg:col-span-1">
            <label className="text-[12px] text-slate-600 block">Date</label>
            <input 
              type="date"
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className="w-full border border-slate-300 px-2 py-1 text-sm bg-white focus:outline-indigo-500"
            />
          </div>
          <div className="space-y-1">
            <label className="text-[12px] text-slate-600 block">Voc Type</label>
            <select
              value={type}
              onChange={(e) => setType(e.target.value as VoucherType)}
              className="w-full border border-slate-300 px-2 py-1.5 text-sm bg-white focus:outline-indigo-500 appearance-none"
            >
              <option value="Payment">Payment</option>
              <option value="Received">Received</option>
            </select>
          </div>
          <div className="space-y-1 lg:col-span-1">
            <label className="text-[12px] text-slate-600 block">Remarks</label>
            <input 
              value={remarks}
              onChange={(e) => setRemarks(e.target.value)}
              className="w-full border border-slate-300 px-2 py-1 text-sm bg-white focus:outline-indigo-500"
            />
          </div>
          <div className="space-y-1 lg:col-span-1">
            <label className="text-[12px] text-slate-600 block">Account Head</label>
            <select
              value={accountHead}
              onChange={(e) => setAccountHead(e.target.value)}
              className="w-full border border-slate-300 px-2 py-1.5 text-sm bg-white focus:outline-indigo-500"
            >
              <option value="">Select Account Head</option>
              {ACCOUNTS.map(acc => <option key={acc} value={acc}>{acc}</option>)}
            </select>
          </div>
          <div className="space-y-1">
            <label className="text-[12px] text-slate-600 block">Closing Bal</label>
            <input 
              readOnly
              value={closingBal.toFixed(2)}
              className="w-full border border-slate-300 px-2 py-1 text-sm bg-[#e9ecef]"
            />
          </div>
        </div>

        {/* Table Area */}
        <div className="flex-1 overflow-x-auto min-h-[300px] border-t border-slate-300">
          <table className="w-full border-collapse">
            <thead>
              <tr className="bg-[#9fa8da] text-slate-800">
                <th className="border border-slate-400 px-3 py-2 text-xs font-bold text-center w-[25%] uppercase">Account Head</th>
                <th className="border border-slate-400 px-3 py-2 text-xs font-bold text-center uppercase">Narration</th>
                <th className="border border-slate-400 px-3 py-2 text-xs font-bold text-center uppercase">Bill No</th>
                <th className="border border-slate-400 px-3 py-2 text-xs font-bold text-center uppercase">Amt</th>
                <th className="border border-slate-400 px-3 py-2 text-xs font-bold text-center uppercase">Mode</th>
                <th className="border border-slate-400 px-3 py-2 text-xs font-bold text-center uppercase">Reference No</th>
                <th className="border border-slate-400 px-3 py-2 text-xs font-bold text-center uppercase">Voc Type</th>
                <th className="border border-slate-400 px-3 py-2 text-xs font-bold text-center uppercase">TDS</th>
                <th className="border border-slate-400 px-3 py-2 text-xs font-bold text-center uppercase w-20">Action</th>
              </tr>
            </thead>
            <tbody className="bg-white">
              {entries.map((entry) => (
                <tr key={entry.id}>
                  <td className="border border-slate-300 p-1">
                    <select
                      value={entry.account}
                      onChange={(e) => updateEntry(entry.id, { account: e.target.value })}
                      className="w-full border border-slate-200 p-1 text-xs outline-indigo-500"
                    >
                      <option value="">Select Account Head</option>
                      {ACCOUNTS.map(acc => <option key={acc} value={acc}>{acc}</option>)}
                    </select>
                  </td>
                  <td className="border border-slate-300 p-1">
                    <input
                      type="text"
                      value={entry.narration}
                      onChange={(e) => updateEntry(entry.id, { narration: e.target.value })}
                      onFocus={(e) => {
                        if (e.target.value === 'On Account') {
                          updateEntry(entry.id, { narration: '' });
                        }
                      }}
                      onBlur={(e) => {
                        if (e.target.value === '') {
                          updateEntry(entry.id, { narration: 'On Account' });
                        }
                      }}
                      className="w-full border border-slate-200 p-1 text-xs outline-indigo-500"
                    />
                  </td>
                  <td className="border border-slate-300 p-1 text-center">
                    <button className="bg-[#f44336] text-white text-[10px] px-2 py-1 rounded-sm shadow-sm">
                      Select
                    </button>
                  </td>
                  <td className="border border-slate-300 p-1">
                    <input
                      type="number"
                      value={entry.amount || ''}
                      onChange={(e) => updateEntry(entry.id, { amount: Number(e.target.value) })}
                      className="w-full border border-slate-200 p-1 text-xs text-right outline-indigo-500"
                    />
                  </td>
                  <td className="border border-slate-300 p-1">
                    <input
                      readOnly
                      value={entry.mode}
                      className="w-full border border-slate-200 p-1 text-xs text-center bg-[#f8f9fa]"
                    />
                  </td>
                  <td className="border border-slate-300 p-1">
                    <input
                      type="text"
                      value={entry.referenceNo}
                      onChange={(e) => updateEntry(entry.id, { referenceNo: e.target.value })}
                      className="w-full border border-slate-200 p-1 text-xs outline-indigo-500"
                    />
                  </td>
                  <td className="border border-slate-300 p-1">
                    <input
                      readOnly
                      value={type === 'Payment' ? 'Debit' : 'Credit'}
                      className="w-full border border-slate-200 p-1 text-xs text-center bg-[#f8f9fa]"
                    />
                  </td>
                  <td className="border border-slate-300 p-1">
                    <select
                      value={entry.tdsApplicable}
                      onChange={(e) => updateEntry(entry.id, { tdsApplicable: e.target.value as 'Yes' | 'No' })}
                      className="w-full border border-slate-200 p-1 text-xs outline-indigo-500"
                    >
                      <option value="No">No</option>
                      <option value="Yes">Yes</option>
                    </select>
                  </td>
                  <td className="border border-slate-300 p-1">
                    <div className="flex items-center justify-center gap-1">
                      <button 
                        onClick={addRow}
                        className="text-blue-500 hover:text-blue-700"
                      >
                        <Plus className="w-5 h-5 stroke-[3px]" />
                      </button>
                      <button 
                        onClick={() => removeRow(entry.id)}
                        disabled={entries.length === 1}
                        className="text-red-500 hover:text-red-700 disabled:opacity-30"
                      >
                        <X className="w-5 h-5 stroke-[3px]" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {/* Footer Area */}
        <div className="p-4 bg-[#f0f0f0] border-t border-slate-300 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <div className="flex items-center gap-2">
              <label className="text-[12px] font-medium text-slate-700 whitespace-nowrap">Total DR Amt</label>
              <input 
                readOnly
                value={totals.drTotal.toFixed(2)}
                className="border border-slate-300 bg-white px-2 py-1 text-sm font-bold text-slate-800 w-32"
              />
            </div>
            <div className="flex items-center gap-2">
              <label className="text-[12px] font-medium text-slate-700 whitespace-nowrap">Total CR Amt</label>
              <input 
                readOnly
                value={totals.crTotal.toFixed(2)}
                className="border border-slate-300 bg-white px-2 py-1 text-sm font-bold text-slate-800 w-32"
              />
            </div>
          </div>
          
          <div className="text-[12px] font-medium text-slate-600 italic">
            Bill Ref Module Totals
          </div>
          
          <button 
            onClick={onClose}
            className="text-slate-500 hover:text-slate-800 text-[12px] font-bold uppercase tracking-widest px-4 border border-slate-300 py-1"
          >
            Cancel / Close
          </button>
        </div>
      </motion.div>
    </motion.div>
  );
}
