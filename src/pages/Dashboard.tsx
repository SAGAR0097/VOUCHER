import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  Plus, 
  Search, 
  Filter, 
  Edit2, 
  Trash2, 
  LogOut, 
  ArrowRight,
  TrendingDown,
  TrendingUp,
  FileText
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useVouchers } from '../context/VoucherContext';
import { Voucher, VoucherType } from '../types';
import { formatCurrency } from '../lib/utils';
import { toast } from 'sonner';
import VoucherForm from './VoucherForm';

export default function Dashboard() {
  const { user, logout } = useAuth();
  const { vouchers, deleteVoucher } = useVouchers();
  
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [editingVoucher, setEditingVoucher] = useState<Voucher | undefined>();
  
  // Filters
  const [searchQuery, setSearchQuery] = useState('');
  const [typeFilter, setTypeFilter] = useState<VoucherType | 'All'>('All');
  const [dateFrom, setDateFrom] = useState('');
  const [dateTo, setDateTo] = useState('');

  const isAdmin = user?.role === 'admin';

  const filteredVouchers = useMemo(() => {
    return vouchers.filter(v => {
      const matchesSearch = v.narration.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesType = typeFilter === 'All' || v.type === typeFilter;
      const matchesDateFrom = !dateFrom || v.date >= dateFrom;
      const matchesDateTo = !dateTo || v.date <= dateTo;
      return matchesSearch && matchesType && matchesDateFrom && matchesDateTo;
    });
  }, [vouchers, searchQuery, typeFilter, dateFrom, dateTo]);

  const handleDelete = (id: string) => {
    if (!isAdmin) {
      toast.error('Only admins can delete vouchers');
      return;
    }
    
    if (confirm('Are you sure you want to delete this voucher?')) {
      deleteVoucher(id);
      toast.success('Voucher deleted successfully');
    }
  };

  const handleEdit = (voucher: Voucher) => {
    if (!isAdmin) {
      toast.error('Only admins can edit vouchers');
      return;
    }
    setEditingVoucher(voucher);
    setIsFormOpen(true);
  };

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col">
      {/* Navbar */}
      <nav className="bg-white border-b border-slate-100 px-8 py-4 flex items-center justify-between sticky top-0 z-40">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 p-2 rounded-lg shadow-lg shadow-indigo-100">
            <FileText className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-lg font-bold text-slate-900 leading-tight">Voucher Pro</h1>
            <p className="text-[10px] text-slate-400 font-semibold uppercase tracking-widest leading-none">Management</p>
          </div>
        </div>

        <div className="flex items-center gap-6">
          <div className="hidden sm:flex items-center gap-3 bg-slate-50 px-3 py-1.5 rounded-full border border-slate-100">
            <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
            <span className="text-xs font-bold text-slate-600 uppercase tracking-tight">
              {user?.username} ({user?.role})
            </span>
          </div>
          <button 
            onClick={logout}
            className="flex items-center gap-2 text-slate-400 hover:text-red-600 transition-colors font-medium text-sm"
          >
            <LogOut className="w-4 h-4" />
            Logout
          </button>
        </div>
      </nav>

      {/* Main Content */}
      <main className="flex-1 p-8 max-w-[1600px] mx-auto w-full space-y-8">
        
        {/* Stats Summary */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Total Vouchers</p>
              <h3 className="text-3xl font-bold text-slate-900">{filteredVouchers.length}</h3>
            </div>
            <div className="bg-blue-50 p-3 rounded-xl text-blue-600">
              <FileText className="w-8 h-8" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Total Debit Flow</p>
              <h3 className="text-3xl font-bold text-green-600">{formatCurrency(filteredVouchers.reduce((acc, v) => acc + v.totalDebit, 0))}</h3>
            </div>
            <div className="bg-green-50 p-3 rounded-xl text-green-600">
              <TrendingUp className="w-8 h-8" />
            </div>
          </div>
          <div className="bg-white p-6 rounded-2xl shadow-sm border border-slate-100 flex items-center justify-between">
            <div>
              <p className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-1">Total Credit Flow</p>
              <h3 className="text-3xl font-bold text-indigo-600">{formatCurrency(filteredVouchers.reduce((acc, v) => acc + v.totalCredit, 0))}</h3>
            </div>
            <div className="bg-indigo-50 p-3 rounded-xl text-indigo-600">
              <TrendingDown className="w-8 h-8" />
            </div>
          </div>
        </div>

        {/* Dashboard Header & Actions */}
        <div className="flex flex-col lg:flex-row gap-6 items-start lg:items-center justify-between">
          <div className="flex flex-wrap gap-4 items-center bg-white p-2 rounded-2xl shadow-sm border border-slate-100 w-full lg:w-auto">
            <div className="relative group flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <input 
                type="text"
                placeholder="Search narration..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full bg-slate-50 border-none rounded-xl pl-10 pr-4 py-2.5 text-sm focus:ring-2 focus:ring-indigo-500/20 transition-all"
              />
            </div>
            <div className="flex items-center gap-2 bg-slate-50 rounded-xl px-2">
              <Filter className="w-4 h-4 text-slate-400 ml-2" />
              <select 
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value as any)}
                className="bg-transparent border-none py-2 text-sm focus:ring-0 cursor-pointer min-w-[120px]"
              >
                <option value="All">All Types</option>
                <option value="Payment">Payments</option>
                <option value="Received">Received</option>
              </select>
            </div>
            <div className="flex items-center gap-2 flex-wrap sm:flex-nowrap">
              <input 
                type="date"
                value={dateFrom}
                onChange={(e) => setDateFrom(e.target.value)}
                className="bg-slate-50 border-none rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-indigo-500/20"
              />
              <span className="text-slate-300"><ArrowRight className="w-3 h-3" /></span>
              <input 
                type="date"
                value={dateTo}
                onChange={(e) => setDateTo(e.target.value)}
                className="bg-slate-50 border-none rounded-xl px-3 py-2 text-xs focus:ring-2 focus:ring-indigo-500/20"
              />
            </div>
          </div>

          <button 
            onClick={() => {
              setEditingVoucher(undefined);
              setIsFormOpen(true);
            }}
            className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white px-6 py-3 rounded-2xl shadow-lg shadow-indigo-100 font-bold transition-all active:scale-[0.98] whitespace-nowrap"
          >
            <Plus className="w-5 h-5" />
            Add New Voucher
          </button>
        </div>

        {/* Tables */}
        <div className="bg-white rounded-3xl shadow-sm border border-slate-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left">
              <thead>
                <tr className="bg-slate-50/50 border-b border-slate-100">
                  <th className="px-8 py-5 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Date</th>
                  <th className="px-8 py-5 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Type</th>
                  <th className="px-8 py-5 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Narration</th>
                  <th className="px-8 py-5 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Total Debit</th>
                  <th className="px-8 py-5 text-[11px] font-bold text-slate-400 uppercase tracking-widest">Total Credit</th>
                  <th className="px-8 py-5 text-[11px] font-bold text-slate-400 uppercase tracking-widest text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-50">
                {filteredVouchers.length > 0 ? (
                  filteredVouchers.map((voucher) => (
                    <tr key={voucher.id} className="group hover:bg-slate-50/50 transition-colors">
                      <td className="px-8 py-5 text-sm font-semibold text-slate-900">{voucher.date}</td>
                      <td className="px-8 py-5">
                        <span className={`inline-flex items-center px-2.5 py-1 rounded-lg text-[11px] font-bold uppercase tracking-tight ${
                          voucher.type === 'Payment' 
                            ? 'bg-rose-50 text-rose-600' 
                            : 'bg-emerald-50 text-emerald-600'
                        }`}>
                          {voucher.type}
                        </span>
                      </td>
                      <td className="px-8 py-5">
                        <p className="text-sm font-medium text-slate-600 max-w-[300px] truncate">{voucher.narration}</p>
                      </td>
                      <td className="px-8 py-5 text-sm font-mono font-bold text-slate-700">
                        {voucher.totalDebit > 0 ? formatCurrency(voucher.totalDebit) : '-'}
                      </td>
                      <td className="px-8 py-5 text-sm font-mono font-bold text-slate-700">
                        {voucher.totalCredit > 0 ? formatCurrency(voucher.totalCredit) : '-'}
                      </td>
                      <td className="px-8 py-5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button 
                            onClick={() => handleEdit(voucher)}
                            disabled={!isAdmin}
                            className={`p-2 rounded-xl border border-slate-100 shadow-sm transition-all ${
                              isAdmin 
                                ? 'bg-white hover:bg-indigo-50 hover:border-indigo-100 text-indigo-600' 
                                : 'bg-slate-50 text-slate-300 cursor-not-allowed border-transparent'
                            }`}
                            title={!isAdmin ? "Admin Only" : "Edit"}
                          >
                            <Edit2 className="w-4 h-4" />
                          </button>
                          <button 
                            onClick={() => handleDelete(voucher.id)}
                            disabled={!isAdmin}
                            className={`p-2 rounded-xl border border-slate-100 shadow-sm transition-all ${
                              isAdmin 
                                ? 'bg-white hover:bg-red-50 hover:border-red-100 text-red-600' 
                                : 'bg-slate-50 text-slate-300 cursor-not-allowed border-transparent'
                            }`}
                            title={!isAdmin ? "Admin Only" : "Delete"}
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan={6} className="px-8 py-20 text-center">
                      <div className="flex flex-col items-center gap-3">
                        <div className="bg-slate-50 p-4 rounded-full">
                          <Filter className="w-8 h-8 text-slate-300" />
                        </div>
                        <p className="text-slate-400 font-medium">No vouchers found matching your filters</p>
                      </div>
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      </main>

      {/* Modals */}
      <AnimatePresence>
        {isFormOpen && (
          <VoucherForm 
            editVoucher={editingVoucher}
            onClose={() => {
              setIsFormOpen(false);
              setEditingVoucher(undefined);
            }}
          />
        )}
      </AnimatePresence>
    </div>
  );
}
