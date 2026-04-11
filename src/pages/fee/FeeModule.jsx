import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';

export default function FeeModule() {
  const navigate = useNavigate();

  const handleLogout = () => {
    navigate('/login');
  };

  const navLinkClass = ({ isActive }) =>
    isActive
      ? "flex items-center gap-3 px-4 py-3 text-indigo-700 dark:text-indigo-300 bg-white dark:bg-slate-900 rounded-xl shadow-sm shadow-indigo-500/10 transition-all translate-x-1 duration-200"
      : "flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-all";

  return (
    <div className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen font-inter selection:bg-indigo-500 selection:text-white">
      <div className="flex h-screen overflow-hidden">
        
        {/* TopNavBar */}
        <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl flex justify-between items-center px-8 h-16 shadow-sm shadow-indigo-500/5 border-b border-indigo-50/50 dark:border-indigo-950/20">
          <div className="flex items-center gap-2">
            <span className="text-xl font-bold tracking-tighter text-indigo-700 dark:text-indigo-400">CMS Fee Faculty</span>
          </div>
          <div className="flex items-center gap-6">
            <div className="hidden md:flex items-center gap-6 pr-6 border-r border-slate-200 dark:border-slate-800">
              <span className="text-slate-500 dark:text-slate-400 font-medium text-sm hover:text-indigo-600 transition-colors cursor-pointer">Support</span>
              <span className="text-slate-500 dark:text-slate-400 font-medium text-sm hover:text-indigo-600 transition-colors cursor-pointer">Knowledge Base</span>
            </div>
            <div className="flex items-center gap-3">
               <span className="text-slate-500 dark:text-slate-400 font-medium font-inter tracking-tight hidden sm:block">Faculty Member</span>
               <button onClick={handleLogout} className="bg-indigo-600 text-white px-5 py-1.5 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all scale-95 duration-200 active:scale-90">Logout</button>
            </div>
          </div>
        </nav>

        {/* SideNavBar */}
        <aside className="h-full w-64 pt-16 bg-slate-50 dark:bg-slate-950 flex flex-col gap-2 p-4 border-r border-indigo-50/50 dark:border-indigo-950/20 hidden md:flex">
          <div className="mb-6 px-4 pt-4">
            <h2 className="text-lg font-black text-indigo-700">Faculty Portal</h2>
            <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Academic Management</p>
          </div>
          <nav className="flex flex-col gap-2">
            <NavLink to="/dashboard" className={navLinkClass}>
              <span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
              <span className="font-medium text-sm">Dashboard</span>
            </NavLink>
            <NavLink to="/fee-records" className={navLinkClass}>
              <span className="material-symbols-outlined" data-icon="receipt_long">receipt_long</span>
              <span className="font-medium text-sm">Fee Records</span>
            </NavLink>
            <NavLink to="/payments" className={navLinkClass}>
              <span className="material-symbols-outlined" data-icon="payments">payments</span>
              <span className="font-medium text-sm">Payments</span>
            </NavLink>
            <NavLink to="/fee-reports" className={navLinkClass}>
              <span className="material-symbols-outlined" data-icon="assessment">assessment</span>
              <span className="font-medium text-sm">Fee Reports</span>
            </NavLink>
          </nav>
          <div className="mt-auto p-4">
            <button className="w-full bg-gradient-to-r from-indigo-600 to-indigo-800 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 hover:opacity-90 transition-all active:scale-95">
              <span className="material-symbols-outlined text-sm">add</span>
              New Record
            </button>
          </div>
        </aside>

        {/* Main Content Area */}
        <div className="flex-1 flex flex-col pt-16 min-w-0 overflow-hidden">
          <main className="flex-1 overflow-y-auto p-8 bg-white dark:bg-slate-900 shadow-inner rounded-tl-3xl border-t border-l border-indigo-50/50 dark:border-indigo-950/20">
            <Outlet />
          </main>
        </div>

      </div>
    </div>
  );
}
