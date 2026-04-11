import React from 'react';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, CartesianGrid } from 'recharts';

const AttendanceReports = () => {
  const sessions = [
    { id: 'CS-402', present: 42, total: 45 },
    { id: 'EE-101', present: 0, total: 38 },
    { id: 'ME-305', present: 35, total: 40 },
    { id: 'MA-202', present: 20, total: 40 },
  ];

  return (
    <div className="space-y-8 text-left animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-extrabold tracking-tight">Department Reports</h1>
        <p className="text-slate-500">Quantitative analysis of student presence across all modules.</p>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm">
          <h4 className="text-sm font-black text-indigo-700 uppercase mb-8">Subject-wise Saturation</h4>
          <div className="h-64">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={sessions.map(s => ({ name: s.id, val: s.total > 0 ? (s.present / s.total) * 100 : 0 }))}>
                <CartesianGrid strokeDasharray="3 3" vertical={false} />
                <XAxis dataKey="name" hide />
                <Tooltip />
                <Bar dataKey="val" fill="#4f46e5" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </div>
        <div className="bg-slate-900 text-white p-10 rounded-[2.5rem]">
          <h4 className="text-xs font-black text-white/50 uppercase mb-10 tracking-[0.2em]">Institutional Summary</h4>
          <div className="space-y-6">
            <div className="flex justify-between items-end border-b border-white/5 pb-6">
              <p className="text-[10px] uppercase font-bold text-white/40">Average Presence</p>
              <p className="text-4xl font-black">94.2%</p>
            </div>
            <div className="flex justify-between items-end border-b border-white/5 pb-6">
              <p className="text-[10px] uppercase font-bold text-white/40">Total Audited</p>
              <p className="text-4xl font-black">{sessions.length}</p>
            </div>
            <div className="flex justify-between items-end">
              <p className="text-[10px] uppercase font-bold text-white/40">Anomaly Rate</p>
              <p className="text-4xl font-black text-indigo-400">0.4%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AttendanceReports;
