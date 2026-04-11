import React from 'react';

const StudentEnrollments = () => {
  const enrollments = [
    { id: 1, studentId: 1, courseName: 'Advanced AI', status: 'Active', date: '2024-01-12' },
    { id: 2, studentId: 2, courseName: 'Fluid Dynamics', status: 'Completed', date: '2023-09-05' },
    { id: 3, studentId: 4, courseName: 'Full Stack Dev', status: 'Pending', date: '2024-02-01' },
    { id: 4, studentId: 5, courseName: 'Data Science', status: 'Active', date: '2024-01-20' },
  ];

  return (
    <div className="space-y-8 animate-in fade-in slide-in-from-top-4 duration-500 text-left">
      <header>
        <h1 className="text-3xl font-black tracking-tighter uppercase text-slate-900 dark:text-white">Module Clearances</h1>
        <p className="text-slate-500 italic opacity-70">Authenticated session distribution across collegiate modules.</p>
      </header>
      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm">
        <table className="w-full text-left">
          <thead className="bg-slate-50/30">
            <tr>
              <th className="px-10 py-5 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Ledger-ID</th>
              <th className="px-10 py-5 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Course Designation</th>
              <th className="px-10 py-5 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400 text-center">Status</th>
              <th className="px-10 py-5 text-[10px] font-black uppercase tracking-[0.3em] text-slate-400">Date Logged</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
            {enrollments.map(e => (
              <tr key={e.id} className="hover:bg-indigo-50/10 transition-colors">
                <td className="px-10 py-6 text-sm font-mono text-indigo-600 font-bold">#ENR-{e.id}</td>
                <td className="px-10 py-6">
                   <p className="text-base font-black tracking-tight text-slate-900 dark:text-white">{e.courseName}</p>
                   <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest mt-0.5">Faculty Administered</p>
                </td>
                <td className="px-10 py-6 text-center">
                  <span className={`px-4 py-1 rounded-lg text-[9px] font-black uppercase tracking-widest ${
                    e.status === 'Active' ? 'bg-indigo-50 text-indigo-600' : 'bg-emerald-50 text-emerald-600'
                  }`}>{e.status}</span>
                </td>
                <td className="px-10 py-6 text-xs text-slate-400 font-bold font-mono">{e.date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default StudentEnrollments;
