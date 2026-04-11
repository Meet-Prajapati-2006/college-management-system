import React from 'react';

const AttendanceLogs = () => {
  const sessions = [
    { id: 'CS-402', dept: 'Computer Science', subject: 'Advanced Algorithms', time: '09:00 AM - 10:30 AM', status: 'Completed', present: 42, total: 45 },
    { id: 'ME-305', dept: 'Mechanical Engineering', subject: 'Thermodynamics II', time: '01:00 PM - 02:30 PM', status: 'Completed', present: 35, total: 40 },
  ];

  return (
    <div className="space-y-8 text-left animate-in fade-in duration-500">
      <header>
        <h1 className="text-3xl font-extrabold tracking-tight">Department Logs</h1>
        <p className="text-slate-500">Historical records of all student attendance events.</p>
      </header>
      <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-50/50 dark:bg-slate-800/50">
            <tr>
              <th className="px-10 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Class Ref</th>
              <th className="px-10 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Course Detail</th>
              <th className="px-10 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400 text-center">Density</th>
              <th className="px-10 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Logged On</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {sessions.map(s => (
              <tr key={s.id}>
                <td className="px-10 py-6 text-sm font-bold text-indigo-600">{s.id}</td>
                <td className="px-10 py-6">
                  <p className="text-sm font-bold">{s.subject}</p>
                  <p className="text-[10px] text-slate-400 font-bold uppercase">{s.time}</p>
                </td>
                <td className="px-10 py-6 text-center">
                  <span className="text-xs font-black">{Math.round((s.present / s.total) * 100)}%</span>
                </td>
                <td className="px-10 py-6 text-[10px] font-black uppercase text-slate-400">Validated 2024-10-12</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default AttendanceLogs;
