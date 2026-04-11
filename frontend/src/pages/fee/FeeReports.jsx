import React, { useState, useMemo } from 'react';
import { useFeeStore } from '../../store/useFeeStore';

export default function FeeReports() {
   const { totalFees, pendingPayments, payments } = useFeeStore();
   const [filter, setFilter] = useState('All');

   const failedCount = useMemo(() => payments.filter(p => p.status === 'Failed').length, [payments]);

   const filteredPayments = useMemo(() => {
      return payments.filter(p => filter === 'All' || p.status === filter);
   }, [payments, filter]);

   return (
      <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
         <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
               <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-white">Fee Audit Reports</h1>
               <p className="text-neutral-500 dark:text-neutral-400">Comprehensive overview and status-based filtering of institutional cash flow.</p>
            </div>
         </div>

         {/* Summary Bento Grid */}
         <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 rounded-3xl shadow-sm flex flex-col justify-between h-44 group hover:border-indigo-200 transition-all">
               <div className="flex justify-between items-start">
                  <div className="p-3 bg-indigo-50 dark:bg-indigo-950/30 rounded-2xl">
                     <span className="material-symbols-outlined text-indigo-600" data-icon="account_balance_wallet">account_balance_wallet</span>
                  </div>
                  <span className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Total Collection</span>
               </div>
               <div>
                  <div className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white">${totalFees.toLocaleString()}</div>
                  <p className="text-[10px] text-slate-400 font-bold mt-2 uppercase tracking-widest">Aggregate Verified Funds</p>
               </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 rounded-3xl shadow-sm flex flex-col justify-between h-44 group hover:border-amber-200 transition-all">
               <div className="flex justify-between items-start">
                  <div className="p-3 bg-amber-50 dark:bg-amber-950/30 rounded-2xl">
                     <span className="material-symbols-outlined text-amber-600" data-icon="pending">pending</span>
                  </div>
                  <span className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">Awaiting Clearing</span>
               </div>
               <div>
                  <div className="text-4xl font-black tracking-tighter text-slate-900 dark:text-white">{pendingPayments}</div>
                  <p className="text-[10px] text-slate-400 font-bold mt-2 uppercase tracking-widest">Active Processing Transactions</p>
               </div>
            </div>

            <div className="bg-white dark:bg-slate-900 border border-slate-100 dark:border-slate-800 p-8 rounded-3xl shadow-sm flex flex-col justify-between h-44 group hover:border-rose-200 transition-all">
               <div className="flex justify-between items-start">
                  <div className="p-3 bg-rose-50 dark:bg-rose-950/30 rounded-2xl">
                     <span className="material-symbols-outlined text-rose-600" data-icon="error">error</span>
                  </div>
                  <span className="text-[10px] font-black uppercase text-slate-400 tracking-[0.2em]">System Failures</span>
               </div>
               <div>
                  <div className="text-4xl font-black tracking-tighter text-rose-600">{failedCount}</div>
                  <p className="text-[10px] text-slate-400 font-bold mt-2 uppercase tracking-widest">Bounced or Rejected Logs</p>
               </div>
            </div>
         </div>

         <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
            <div className="px-8 py-6 border-b border-slate-100 dark:border-slate-800 flex flex-col sm:flex-row justify-between items-start sm:items-center bg-slate-50/30 dark:bg-slate-800/20 gap-4">
               <div className="flex items-center space-x-3">
                  <span className="material-symbols-outlined text-indigo-600" data-icon="monitoring">monitoring</span>
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Transaction Audit Trail</h3>
               </div>
               <div className="flex items-center gap-4 w-full sm:w-auto">
                  <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest whitespace-nowrap">Filter Status</span>
                  <select
                     value={filter}
                     onChange={(e) => setFilter(e.target.value)}
                     className="w-full sm:w-auto text-[10px] font-black bg-white dark:bg-slate-800 border border-slate-100 dark:border-slate-700 px-4 py-2 rounded-xl focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-400 uppercase tracking-widest outline-none transition-all"
                  >
                     <option value="All">All Statuses</option>
                     <option value="Paid">Paid</option>
                     <option value="Pending">Pending</option>
                     <option value="Failed">Failed</option>
                  </select>
               </div>
            </div>

            <div className="overflow-x-auto">
               <table className="w-full text-left border-collapse">
                  <thead>
                     <tr className="bg-slate-50/50 dark:bg-slate-800/50">
                        <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800">Reference ID</th>
                        <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800">Method Type</th>
                        <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800 text-center">Value (USD)</th>
                        <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800">Date Logged</th>
                        <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800 text-center">Status Badge</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                     {filteredPayments.map((pay) => (
                        <tr key={pay.id} className="hover:bg-indigo-50/30 dark:hover:bg-indigo-950/10 transition-colors group">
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
                        </tr>
                     ))}
                     {filteredPayments.length === 0 && (
                        <tr>
                           <td colSpan="5" className="px-8 py-12 text-center text-slate-400 text-xs font-bold uppercase tracking-widest">
                              No matching audit records found.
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
