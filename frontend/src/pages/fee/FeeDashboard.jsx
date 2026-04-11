import React from 'react';
import { useFeeStore } from '../../store/useFeeStore';

export default function FeeDashboard() {
  const { totalFees, pendingPayments, recentTransactions } = useFeeStore();

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      {/* Header Section */}
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-white">Financial Overview</h1>
          <p className="text-neutral-500 dark:text-neutral-400">Real-time tracking of academic fee collections and outstanding dues.</p>
        </div>
        <div className="flex gap-3">
          <button className="bg-neutral-200 dark:bg-neutral-800 text-indigo-700 dark:text-indigo-400 font-semibold px-6 py-2.5 rounded-xl hover:opacity-80 transition-all active:scale-95">
            Download Report
          </button>
        </div>
      </header>

      {/* Top Summary Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 border-l-4 border-l-emerald-500 relative transition-transform hover:-translate-y-1">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-bold text-neutral-500 dark:text-neutral-400 tracking-widest uppercase">Total Collected</p>
              <h3 className="text-2xl font-black mt-1 text-slate-900 dark:text-white">${(totalFees / 1000).toFixed(1)}K</h3>
            </div>
            <div className="bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600 p-2 rounded-xl">
              <span className="material-symbols-outlined" data-icon="payments">payments</span>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-emerald-600 text-xs font-bold">
            <span className="material-symbols-outlined text-xs">trending_up</span>
            <span>12% from last term</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 border-l-4 border-l-amber-500 relative transition-transform hover:-translate-y-1">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-bold text-neutral-500 dark:text-neutral-400 tracking-widest uppercase">Pending Payments</p>
              <h3 className="text-2xl font-black mt-1 text-slate-900 dark:text-white">{pendingPayments}</h3>
            </div>
            <div className="bg-amber-100 dark:bg-amber-950/40 text-amber-600 p-2 rounded-xl">
              <span className="material-symbols-outlined" data-icon="pending_actions">pending_actions</span>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-amber-600 text-xs font-bold">
            <span className="material-symbols-outlined text-xs">schedule</span>
            <span>Due in 14 days</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 border-l-4 border-l-indigo-500 relative transition-transform hover:-translate-y-1">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-bold text-neutral-500 dark:text-neutral-400 tracking-widest uppercase">Students Paid</p>
              <h3 className="text-2xl font-black mt-1 text-slate-900 dark:text-white">3,840</h3>
            </div>
            <div className="bg-indigo-100 dark:bg-indigo-950/40 text-indigo-600 p-2 rounded-xl">
              <span className="material-symbols-outlined" data-icon="group">group</span>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-indigo-600 text-xs font-bold">
            <span className="material-symbols-outlined text-xs">check_circle</span>
            <span>82% of total</span>
          </div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 border-l-4 border-l-rose-500 relative transition-transform hover:-translate-y-1">
          <div className="flex justify-between items-start">
            <div>
              <p className="text-[10px] font-bold text-neutral-500 dark:text-neutral-400 tracking-widest uppercase">Total Defaulters</p>
              <h3 className="text-2xl font-black mt-1 text-slate-900 dark:text-white">124</h3>
            </div>
            <div className="bg-rose-100 dark:bg-rose-950/40 text-rose-600 p-2 rounded-xl">
              <span className="material-symbols-outlined" data-icon="warning">warning</span>
            </div>
          </div>
          <div className="mt-4 flex items-center gap-1 text-rose-600 text-xs font-bold">
            <span className="material-symbols-outlined text-xs">priority_high</span>
            <span>Immediate Action</span>
          </div>
        </div>
      </section>

      {/* Analytics Section & Alerts */}
      <section className="grid grid-cols-1 md:grid-cols-12 gap-8">
        {/* Main Analytics */}
        <div className="md:col-span-12 lg:col-span-8 space-y-8">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
            <div className="flex justify-between items-center mb-8">
              <h4 className="font-bold text-lg text-slate-900 dark:text-white">Monthly Fee Collection</h4>
              <div className="flex gap-2">
                <span className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-500">2023-24 Term</span>
              </div>
            </div>
            {/* Mock Bar Chart */}
            <div className="flex items-end justify-between h-56 gap-4 px-4 overflow-hidden pt-4">
              {[40, 60, 55, 85, 70, 90, 45].map((height, i) => (
                <div key={i} className={`w-full ${i === 3 ? 'bg-indigo-600' : 'bg-slate-100 dark:bg-slate-800'} rounded-t-xl relative group transition-all hover:bg-indigo-500/20 cursor-pointer`} style={{ height: `${height}%` }}>
                  <div className="absolute -top-10 left-1/2 -translate-x-1/2 bg-slate-900 dark:bg-white text-white dark:text-slate-900 text-[10px] font-bold py-1.5 px-2.5 rounded-lg opacity-0 group-hover:opacity-100 transition-all translate-y-2 group-hover:translate-y-0 shadow-lg">
                    ${(height * 2).toFixed(0)}k
                  </div>
                </div>
              ))}
            </div>
            <div className="flex justify-between mt-6 text-[10px] font-black text-slate-400 uppercase tracking-widest px-4">
              {['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul'].map(m => <span key={m}>{m}</span>)}
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
              <h4 className="font-bold text-md mb-8 text-neutral-900 dark:text-white tracking-tight">Fee Status Distribution</h4>
              <div className="relative w-48 h-48 mx-auto">
                <svg className="w-full h-full transform -rotate-90" viewBox="0 0 36 36">
                  <circle className="stroke-slate-100 dark:stroke-slate-800" cx="18" cy="18" fill="none" r="16" strokeWidth="4"></circle>
                  <circle className="stroke-indigo-600" cx="18" cy="18" fill="none" r="16" strokeDasharray="75, 100" strokeWidth="4" strokeLinecap="round"></circle>
                  <circle className="stroke-amber-500" cx="18" cy="18" fill="none" r="16" strokeDasharray="15, 100" strokeDashoffset="-75" strokeWidth="4" strokeLinecap="round"></circle>
                  <circle className="stroke-rose-600" cx="18" cy="18" fill="none" r="16" strokeDasharray="10, 100" strokeDashoffset="-90" strokeWidth="4" strokeLinecap="round"></circle>
                </svg>
                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-3xl font-black text-neutral-900 dark:text-white">3,964</span>
                  <span className="text-[10px] text-neutral-400 font-bold uppercase tracking-widest">Students</span>
                </div>
              </div>
              <div className="mt-10 space-y-3">
                <div className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-3"><span className="w-2.5 h-2.5 rounded-full bg-indigo-600 shadow-sm shadow-indigo-200"></span> <span className="font-semibold text-slate-600 dark:text-slate-400">Paid Full</span></div>
                  <span className="font-black text-slate-900 dark:text-white">75%</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-3"><span className="w-2.5 h-2.5 rounded-full bg-amber-500 shadow-sm shadow-amber-200"></span> <span className="font-semibold text-slate-600 dark:text-slate-400">Pending</span></div>
                  <span className="font-black text-slate-900 dark:text-white">15%</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <div className="flex items-center gap-3"><span className="w-2.5 h-2.5 rounded-full bg-rose-600 shadow-sm shadow-rose-200"></span> <span className="font-semibold text-slate-600 dark:text-slate-400">Overdue</span></div>
                  <span className="font-black text-slate-900 dark:text-white">10%</span>
                </div>
              </div>
            </div>

            <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 flex flex-col">
              <h4 className="font-bold text-md mb-2 text-neutral-900 dark:text-white">Collection Trend</h4>
              <p className="text-xs text-neutral-500 mb-8 tracking-tight">Real-time daily incoming</p>
              <div className="mt-auto h-40 w-full">
                <svg className="w-full h-full overflow-visible" viewBox="0 0 100 40">
                  <path d="M 0 35 Q 15 30 25 15 Q 40 5 55 25 Q 70 35 85 15 Q 100 5 110 5" fill="none" stroke="#4f46e5" strokeWidth="3" vectorEffect="non-scaling-stroke" strokeLinecap="round"></path>
                  <path d="M 0 35 Q 15 30 25 15 Q 40 5 55 25 Q 70 35 85 15 Q 100 5 110 5 L 110 40 L 0 40 Z" fill="url(#grad2)" opacity="0.15"></path>
                  <defs>
                    <linearGradient id="grad2" x1="0%" x2="0%" y1="0%" y2="100%">
                      <stop offset="0%" style={{ stopColor: '#4f46e5', stopOpacity: 1 }}></stop>
                      <stop offset="100%" style={{ stopColor: '#4f46e5', stopOpacity: 0 }}></stop>
                    </linearGradient>
                  </defs>
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Action Panel & Alerts */}
        <div className="md:col-span-12 lg:col-span-4 space-y-6">
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
            <h4 className="font-bold text-xs uppercase tracking-[0.2em] text-slate-400 mb-8">Management Controls</h4>
            <div className="grid grid-cols-2 gap-4">
              <button className="flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 transition-all group border border-slate-100 dark:border-slate-800 hover:border-indigo-200">
                <span className="material-symbols-outlined text-indigo-600 mb-3 text-3xl group-hover:scale-110 transition-transform" data-icon="add_circle">add_circle</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-400">Add Fee</span>
              </button>
              <button className="flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 transition-all group border border-slate-100 dark:border-slate-800 hover:border-indigo-200">
                <span className="material-symbols-outlined text-indigo-600 mb-3 text-3xl group-hover:scale-110 transition-transform" data-icon="receipt">receipt</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-400">Receipt</span>
              </button>
              <button className="flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 transition-all group border border-slate-100 dark:border-slate-800 hover:border-indigo-200">
                <span className="material-symbols-outlined text-indigo-600 mb-3 text-3xl group-hover:scale-110 transition-transform" data-icon="search">search</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-400">Audit</span>
              </button>
              <button className="flex flex-col items-center justify-center p-6 rounded-2xl bg-slate-50 dark:bg-slate-800/50 hover:bg-indigo-50 dark:hover:bg-indigo-950/20 transition-all group border border-slate-100 dark:border-slate-800 hover:border-indigo-200">
                <span className="material-symbols-outlined text-indigo-600 mb-3 text-3xl group-hover:scale-110 transition-transform" data-icon="file_download">file_download</span>
                <span className="text-[10px] font-black uppercase tracking-widest text-slate-600 dark:text-slate-400">Export</span>
              </button>
            </div>
          </div>

          <div className="space-y-4">
            <h4 className="font-bold text-md flex items-center gap-3 text-slate-900 dark:text-white px-2">
              <span className="material-symbols-outlined text-rose-600" data-icon="notification_important">notification_important</span>
              Priority Alerts
            </h4>
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-1.5 h-full bg-rose-600 transition-all group-hover:w-2"></div>
              <p className="text-[10px] font-black text-rose-600 uppercase tracking-widest mb-1.5">Defaulter Alert</p>
              <h5 className="font-bold text-sm text-slate-900 dark:text-white">Marcus Sterling</h5>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">Outstanding: $2,450.00 (Overdue: 45 Days)</p>
              <button className="mt-4 text-[10px] font-black text-indigo-600 uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all">
                Send Notification <span className="material-symbols-outlined text-xs">arrow_forward</span>
              </button>
            </div>
            <div className="bg-white dark:bg-slate-900 p-5 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 relative overflow-hidden group">
              <div className="absolute top-0 right-0 w-1.5 h-full bg-amber-500 transition-all group-hover:w-2"></div>
              <p className="text-[10px] font-black text-amber-600 uppercase tracking-widest mb-1.5">Batch payment</p>
              <h5 className="font-bold text-sm text-slate-900 dark:text-white">Fall Semester Batch B</h5>
              <p className="text-xs text-slate-500 dark:text-slate-400 mt-1">420 Students haven't completed registration.</p>
              <button className="mt-4 text-[10px] font-black text-indigo-600 uppercase tracking-widest flex items-center gap-2 hover:gap-3 transition-all">
                View Ledger <span className="material-symbols-outlined text-xs">arrow_forward</span>
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Transactions Table */}
      <section className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm overflow-hidden border border-slate-100 dark:border-slate-800">
        <div className="px-8 py-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h4 className="font-bold text-xl text-slate-900 dark:text-white">Recent Transactions</h4>
            <p className="text-xs text-slate-500 mt-1">Latest ledger entries across all departments</p>
          </div>
          <div className="flex gap-4 w-full md:w-auto">
            <div className="flex-1 md:flex-none flex items-center bg-slate-50 dark:bg-slate-800/50 px-5 py-2.5 rounded-xl gap-3 text-xs font-bold uppercase tracking-widest text-slate-500 border border-slate-100 dark:border-slate-700 cursor-pointer hover:bg-white transition-all">
              <span className="material-symbols-outlined text-sm" data-icon="filter_list">filter_list</span>
              <span>Filter Ledger</span>
            </div>
          </div>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 dark:bg-slate-800/30">
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Payer Detail</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Amount</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Ledger Status</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest">Date Reported</th>
                <th className="px-8 py-5 text-[10px] font-black text-slate-400 dark:text-slate-500 uppercase tracking-widest text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800/50">
              {recentTransactions.map((tx, idx) => (
                <tr key={idx} className="hover:bg-slate-50/50 dark:hover:bg-indigo-950/10 transition-colors cursor-pointer group">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className={`w-10 h-10 rounded-2xl flex-shrink-0 ${['bg-indigo-100 text-indigo-700', 'bg-emerald-100 text-emerald-700', 'bg-blue-100 text-blue-700', 'bg-rose-100 text-rose-700'][idx % 4]} dark:opacity-90 flex items-center justify-center text-sm font-bold shadow-sm`}>
                        {tx.title.split(' ').map(n => n[0]).join('')}
                      </div>
                      <div className="min-w-0">
                        <p className="font-bold text-sm text-slate-900 dark:text-white truncate">{tx.title}</p>
                        <p className="text-[10px] text-slate-400 dark:text-slate-500 font-bold uppercase mt-0.5 tracking-tight">{tx.id}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6">
                    <span className="font-black text-sm text-slate-900 dark:text-white">{tx.amount}</span>
                  </td>
                  <td className="px-8 py-6">
                    <span className={`text-[10px] px-3 py-1 rounded-lg font-black uppercase tracking-widest border ${tx.status === 'Verified' ? 'bg-emerald-50 text-emerald-700 border-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900/50' :
                        tx.status === 'Processing' ? 'bg-amber-50 text-amber-700 border-amber-100 dark:bg-amber-950/20 dark:border-amber-900/50' :
                          'bg-rose-50 text-rose-700 border-rose-100 dark:bg-rose-950/20 dark:border-rose-900/50'
                      }`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-xs font-bold text-slate-400 dark:text-slate-500">{tx.date}</td>
                  <td className="px-8 py-6 text-right">
                    <button className="text-slate-300 group-hover:text-indigo-600 dark:group-hover:text-indigo-400 transition-all hover:scale-110 active:scale-90">
                      <span className="material-symbols-outlined text-sm">more_vert</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-8 py-6 bg-slate-50/50 dark:bg-slate-800/30 flex flex-col sm:flex-row justify-between items-center border-t border-slate-100 dark:border-slate-800 gap-4">
          <span className="text-[10px] text-slate-400 font-bold uppercase tracking-[0.2em]">Showing Index {recentTransactions.length} of 240 Entries</span>
          <div className="flex gap-2">
            <button className="w-10 h-10 rounded-xl bg-white dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-400 hover:bg-slate-50 transition-colors flex items-center justify-center"><span className="material-symbols-outlined text-base">chevron_left</span></button>
            <button className="w-10 h-10 rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-200 dark:shadow-indigo-900/40 flex items-center justify-center hover:scale-105 active:scale-95 transition-all"><span className="material-symbols-outlined text-base">chevron_right</span></button>
          </div>
        </div>
      </section>
    </div>
  );
}
