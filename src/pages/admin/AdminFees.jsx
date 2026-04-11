import React from 'react';
import { useFeeStore } from '../../store/useFeeStore';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const feesMonthlyTrend = [
  { month: 'Jan', amount: 151000 },
  { month: 'Feb', amount: 125000 },
  { month: 'Mar', amount: 200000 },
  { month: 'Apr', amount: 135000 },
  { month: 'May', amount: 180000 },
  { month: 'Jun', amount: 210000 },
];

export default function AdminFees() {
  const { totalFees, recentTransactions } = useFeeStore();

  return (
    <div className="space-y-8">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Finance Monitoring</h1>
          <p className="text-neutral-500 text-sm mt-1">Institutional revenue and fee collection analytics.</p>
        </div>
        <div className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1.5 rounded-full border border-amber-200 flex items-center gap-1.5">
          <span className="material-symbols-outlined text-sm">visibility</span> READ ONLY
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white dark:bg-neutral-900 p-8 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800 flex flex-col justify-center">
          <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400 mb-1 uppercase tracking-wider">Total Collection</p>
          <p className="text-5xl font-black text-blue-600">${totalFees.toLocaleString()}</p>
          <div className="mt-4 flex items-center gap-2 text-emerald-600 font-bold bg-emerald-50 dark:bg-emerald-900/30 px-3 py-1 rounded-lg w-fit text-sm">
             <span className="material-symbols-outlined text-sm">trending_up</span> +12.5% MTD
          </div>
        </div>

        <div className="bg-white dark:bg-neutral-900 p-6 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800 h-64">
           <p className="text-xs font-bold text-neutral-500 uppercase tracking-widest mb-4">Collection Trend (6 Months)</p>
           <ResponsiveContainer width="100%" height="80%">
              <AreaChart data={feesMonthlyTrend}>
                 <defs>
                    <linearGradient id="colorAmt" x1="0" y1="0" x2="0" y2="1">
                       <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3}/>
                       <stop offset="95%" stopColor="#3b82f6" stopOpacity={0}/>
                    </linearGradient>
                 </defs>
                 <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" className="dark:stroke-neutral-800" />
                 <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{fontSize: 12}} />
                 <YAxis axisLine={false} tickLine={false} tick={{fontSize: 12}} tickFormatter={(v) => `$${v/1000}k`} />
                 <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                 <Area type="monotone" dataKey="amount" stroke="#3b82f6" fillOpacity={1} fill="url(#colorAmt)" strokeWidth={3} />
              </AreaChart>
           </ResponsiveContainer>
        </div>
      </div>

      <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800 overflow-hidden">
        <div className="px-6 py-4 border-b border-neutral-100 dark:border-neutral-800">
           <h2 className="text-base font-bold">Recent Fee Transactions</h2>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-neutral-50 dark:bg-neutral-800/50">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Transaction ID</th>
                <th className="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Entity</th>
                <th className="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Amount</th>
                <th className="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Date</th>
                <th className="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
              {recentTransactions.map((tx, idx) => (
                <tr key={idx} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/30 transition-colors">
                  <td className="px-6 py-4 text-sm font-mono font-medium text-neutral-900 dark:text-neutral-100">{tx.id}</td>
                  <td className="px-6 py-4">
                    <div className="text-sm font-bold">{tx.title}</div>
                    <div className="text-xs text-neutral-500">{tx.subtitle}</div>
                  </td>
                  <td className="px-6 py-4 text-sm font-black">{tx.amount}</td>
                  <td className="px-6 py-4 text-sm text-neutral-500">{tx.date}</td>
                  <td className="px-6 py-4 text-right">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      tx.status === 'Verified' ? 'bg-emerald-100 text-emerald-800' :
                      tx.status === 'Processing' ? 'bg-amber-100 text-amber-800' :
                      'bg-rose-100 text-rose-800'
                    }`}>
                      {tx.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
