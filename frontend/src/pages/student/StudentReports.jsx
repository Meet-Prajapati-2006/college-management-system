import React from 'react';

const StudentReports = () => {
  const stats = {
    total: 240,
    active: 180,
  };

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-left-4 duration-500 text-left">
      <header className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-black tracking-tighter uppercase text-slate-900 dark:text-white">Audit Intelligence</h2>
          <p className="text-slate-500 opacity-60">Consolidated institutional metadata audits.</p>
        </div>
      </header>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
         <div className="bg-slate-900 text-white p-12 rounded-[3rem] shadow-2xl overflow-hidden relative group text-left">
            <p className="text-[10px] font-black opacity-40 uppercase tracking-[0.2em] mb-12">Total Admittance Density</p>
            <h3 className="text-7xl font-black tracking-tighter">{stats.total}</h3>
            <p className="text-sm opacity-50 mt-6 max-w-sm">Verified cumulative count of students currently logged in the faculty registry queue.</p>
         </div>
         <div className="bg-indigo-600 text-white p-12 rounded-[3rem] shadow-lg shadow-indigo-500/20 overflow-hidden relative group text-left">
            <p className="text-[10px] font-black opacity-40 uppercase tracking-[0.2em] mb-12">Module Saturation</p>
            <h3 className="text-7xl font-black tracking-tighter">{Math.round((stats.active/stats.total)*100)}%</h3>
             <p className="text-sm opacity-50 mt-6 max-w-sm">Calculated average distribution across core collegiate faculty modules.</p>
         </div>
      </div>
    </div>
  );
};

export default StudentReports;
