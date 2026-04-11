import React, { useState } from 'react';
import { useFeeStore } from '../../store/useFeeStore';

export default function Payments() {
  const { payments, addPayment, updatePayment } = useFeeStore();
  const [showAddForm, setShowAddForm] = useState(false);
  const [newPayment, setNewPayment] = useState({ amount: '', method: 'Bank Transfer' });

  const handleAddPayment = (e) => {
    e.preventDefault();
    if (!newPayment.amount) return;

    const newId = `#PAY-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;
    addPayment({
      id: newId,
      amount: Number(newPayment.amount),
      method: newPayment.method,
      status: 'Pending',
      date: new Date().toISOString().split('T')[0]
    });
    setNewPayment({ amount: '', method: 'Bank Transfer' });
    setShowAddForm(false);
  };

  const toggleStatus = (id, currentStatus) => {
    const statuses = ['Pending', 'Paid', 'Failed'];
    const nextStatus = statuses[(statuses.indexOf(currentStatus) + 1) % statuses.length];
    updatePayment(id, { status: nextStatus });
  };

  return (
    <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-white">Payments Overview</h1>
          <p className="text-neutral-500 dark:text-neutral-400">Track and manage all incoming financial transactions through the payment ledger.</p>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-indigo-600 text-white px-6 py-3 rounded-2xl flex items-center space-x-2 font-bold uppercase text-[10px] tracking-widest hover:bg-indigo-700 active:scale-95 transition-all shadow-lg shadow-indigo-500/20"
        >
          <span className="material-symbols-outlined text-sm" data-icon="add">add</span>
          <span>{showAddForm ? 'Cancel Transaction' : 'Record New Payment'}</span>
        </button>
      </div>

      {showAddForm && (
        <div className="bg-white dark:bg-slate-900 rounded-3xl p-8 shadow-sm border border-slate-100 dark:border-slate-800 animate-in slide-in-from-top-4 duration-300">
          <h3 className="text-[10px] font-black uppercase tracking-[0.2em] mb-6 text-indigo-600">Manual Transaction Entry</h3>
          <form onSubmit={handleAddPayment} className="flex flex-col md:flex-row gap-6 items-end">
            <div className="space-y-2 flex-1 w-full">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-1">Amount (USD)</label>
              <input
                type="number"
                required
                value={newPayment.amount}
                onChange={(e) => setNewPayment({ ...newPayment, amount: e.target.value })}
                className="w-full bg-slate-50 dark:bg-slate-800 border-transparent rounded-2xl text-slate-900 dark:text-white py-3 px-5 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all outline-none"
                placeholder="Ex. 1500"
              />
            </div>
            <div className="space-y-2 flex-1 w-full relative">
              <label className="text-[10px] font-black uppercase tracking-widest text-slate-400 px-1">Payment Method</label>
              <select
                value={newPayment.method}
                onChange={(e) => setNewPayment({ ...newPayment, method: e.target.value })}
                className="w-full bg-slate-50 dark:bg-slate-800 border-transparent rounded-2xl text-slate-900 dark:text-white py-3 px-5 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:bg-white transition-all outline-none appearance-none"
              >
                <option value="Bank Transfer">Bank Transfer</option>
                <option value="Credit Card">Credit Card</option>
                <option value="Cash">Cash</option>
              </select>
            </div>
            <button type="submit" className="bg-slate-900 dark:bg-indigo-600 text-white px-8 py-3.5 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:opacity-90 active:scale-95 transition-all w-full md:w-auto">
              Post Transaction
            </button>
          </form>
        </div>
      )}

      <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
        <div className="px-8 py-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/30 dark:bg-slate-800/20">
          <div className="flex items-center space-x-2">
            <span className="material-symbols-outlined text-indigo-600" data-icon="receipt_long">receipt_long</span>
            <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Global Payment Ledger</h3>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-50/50 dark:bg-slate-800/50">
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800">Payment ID</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800">Method</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800 text-center">Amount</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800">Reporting Date</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800 text-center">Status</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800 text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
              {payments.map((pay) => (
                <tr key={pay.id} className="hover:bg-indigo-50/30 dark:hover:bg-indigo-900/10 transition-colors group">
                  <td className="px-8 py-5 text-xs font-mono font-bold tracking-tight text-indigo-600 dark:text-indigo-400">{pay.id}</td>
                  <td className="px-8 py-5 text-xs font-bold text-slate-900 dark:text-white uppercase tracking-tighter">{pay.method}</td>
                  <td className="px-8 py-5 text-sm font-black text-center text-slate-900 dark:text-white">${Number(pay.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                  <td className="px-8 py-5 text-xs text-slate-400 font-bold">{pay.date}</td>
                  <td className="px-8 py-5 text-center">
                    <span
                      className={`inline-block px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border ${pay.status === 'Paid' ? 'bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900/50' :
                          pay.status === 'Pending' ? 'bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-950/20 dark:border-amber-900/50' :
                            'bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-950/20 dark:border-rose-900/50'
                        }`}
                    >
                      {pay.status}
                    </span>
                  </td>
                  <td className="px-8 py-5 text-right">
                    <button
                      onClick={() => toggleStatus(pay.id, pay.status)}
                      className="text-[10px] font-black uppercase tracking-widest px-4 py-2 border border-slate-200 dark:border-slate-700 rounded-xl hover:bg-slate-900 hover:text-white dark:hover:bg-white dark:hover:text-slate-900 transition-all"
                    >
                      Cycle Status
                    </button>
                  </td>
                </tr>
              ))}
              {payments.length === 0 && (
                <tr>
                  <td colSpan="6" className="px-8 py-12 text-center text-slate-400 text-xs font-bold uppercase tracking-widest">
                    No payment activities detected in ledger.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
