import React from 'react';
import { useFeeStore } from '../../store/useFeeStore';

export default function FeeRecords() {
   const { feeRecords, addFeeRecord, updateFeeRecord, deleteFeeRecord } = useFeeStore();

   const handleAdd = () => {
      const newId = `#FEE-${Math.floor(Math.random() * 1000).toString().padStart(3, '0')}`;
      addFeeRecord({
         id: newId,
         studentName: 'New Student ' + newId,
         amount: 1000 + Math.floor(Math.random() * 1000),
         date: new Date().toISOString().split('T')[0],
         status: 'Processing',
         department: 'General Fee'
      });
   };

   const handleEdit = (id) => {
      const newStatus = window.prompt("Enter new status (Verified / Processing / Bounced):", "Verified");
      if (newStatus) {
         updateFeeRecord(id, { status: newStatus });
      }
   };

   const handleDelete = (id) => {
      if (window.confirm("Are you sure you want to delete this record?")) {
         deleteFeeRecord(id);
      }
   };

   return (
      <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">
         <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
               <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-white">Fee Records</h1>
               <p className="text-neutral-500 dark:text-neutral-400">Manage and audit student fee entries for the current academic session.</p>
            </div>
            <button
               onClick={handleAdd}
               className="bg-indigo-600 text-white px-6 py-3 rounded-2xl flex items-center space-x-2 font-bold uppercase text-[10px] tracking-widest hover:bg-indigo-700 active:scale-95 transition-all shadow-lg shadow-indigo-500/20"
            >
               <span className="material-symbols-outlined text-sm" data-icon="add">add</span>
               <span>Add New Record</span>
            </button>
         </div>

         <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm border border-slate-100 dark:border-slate-800 overflow-hidden">
            <div className="px-8 py-6 border-b border-slate-100 dark:border-slate-800 flex justify-between items-center bg-slate-50/30 dark:bg-slate-800/20">
               <div className="flex items-center space-x-2">
                  <span className="material-symbols-outlined text-indigo-600" data-icon="list_alt">list_alt</span>
                  <h3 className="text-[10px] font-black uppercase tracking-widest text-slate-500">Full Record Registry</h3>
               </div>
            </div>
            <div className="overflow-x-auto">
               <table className="w-full text-left border-collapse">
                  <thead>
                     <tr className="bg-slate-50/50 dark:bg-slate-800/50">
                        <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800">Record ID</th>
                        <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800">Student Name</th>
                        <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800">Department</th>
                        <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800 text-center">Amount</th>
                        <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800">Date</th>
                        <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800 text-center">Status</th>
                        <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 border-b border-slate-100 dark:border-slate-800 text-right">Actions</th>
                     </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
                     {feeRecords.map((record) => (
                        <tr key={record.id} className="hover:bg-indigo-50/30 dark:hover:bg-indigo-900/10 transition-colors group">
                           <td className="px-8 py-5 text-xs font-mono font-bold tracking-tight text-indigo-600 dark:text-indigo-400">{record.id}</td>
                           <td className="px-8 py-5 text-sm font-bold text-slate-900 dark:text-white">{record.studentName}</td>
                           <td className="px-8 py-5 text-xs text-slate-500 font-medium">{record.department}</td>
                           <td className="px-8 py-5 text-sm font-black text-center text-slate-900 dark:text-white">${Number(record.amount).toLocaleString('en-US', { minimumFractionDigits: 2 })}</td>
                           <td className="px-8 py-5 text-xs text-slate-400 font-bold">{record.date}</td>
                           <td className="px-8 py-5 text-center">
                              <span
                                 className={`inline-block px-3 py-1 rounded-lg text-[10px] font-black uppercase tracking-widest border ${record.status === 'Verified' ? 'bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900/50' :
                                       record.status === 'Processing' ? 'bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-950/20 dark:border-amber-900/50' :
                                          record.status === 'Bounced' ? 'bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-950/20 dark:border-rose-900/50' : 'bg-slate-50 text-slate-500 border-slate-200'
                                    }`}
                              >
                                 {record.status}
                              </span>
                           </td>
                           <td className="px-8 py-5 text-right">
                              <div className="flex justify-end gap-2">
                                 <button onClick={() => handleDelete(record.id)} className="w-8 h-8 rounded-lg flex items-center justify-center text-rose-600 hover:bg-rose-100 transition-colors">
                                    <span className="material-symbols-outlined text-base">delete</span>
                                 </button>
                                 <button onClick={() => handleEdit(record.id)} className="w-8 h-8 rounded-lg flex items-center justify-center text-indigo-600 hover:bg-indigo-100 transition-colors">
                                    <span className="material-symbols-outlined text-base">edit</span>
                                 </button>
                              </div>
                           </td>
                        </tr>
                     ))}
                     {feeRecords.length === 0 && (
                        <tr>
                           <td colSpan="7" className="px-8 py-12 text-center text-slate-400 text-xs font-bold uppercase tracking-widest">
                              No fee records found in system ledger.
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
