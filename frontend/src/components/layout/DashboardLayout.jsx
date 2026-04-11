import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';

const DashboardLayout = ({ menuItems, userName, userRole, portalName, logoChar = 'C' }) => {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <div className="flex h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 font-inter overflow-hidden">
      {/* SIDEBAR */}
      <aside className="w-64 flex-shrink-0 bg-white dark:bg-slate-900 border-r border-indigo-50/50 dark:border-indigo-950/20 flex flex-col h-full z-20 shadow-sm">
        <div className="px-6 py-8 border-b border-indigo-50/50 dark:border-indigo-950/20">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-indigo-600 text-white flex items-center justify-center font-black text-xl shadow-lg shadow-indigo-500/20">
              {logoChar}
            </div>
            <div>
              <span className="text-xl font-bold tracking-tight block leading-tight">CMS</span>
              <span className="text-[10px] font-black uppercase text-indigo-600 tracking-widest">{portalName}</span>
            </div>
          </div>
        </div>
        
        <nav className="flex-1 py-6 px-4 flex flex-col gap-1.5 overflow-y-auto">
          <p className="px-3 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] mb-3">Main Navigation</p>
          {menuItems.map((item, idx) => (
            <NavLink 
              key={idx} 
              to={item.path} 
              className={({ isActive }) => `flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all duration-200 ${
                isActive 
                  ? 'bg-indigo-50 dark:bg-indigo-900/40 text-indigo-600 dark:text-indigo-400 shadow-sm shadow-indigo-500/5' 
                  : 'text-slate-500 hover:bg-slate-50 dark:hover:bg-slate-800/50 hover:text-slate-900 dark:hover:text-white'
              }`}
            >
              <span className="material-symbols-outlined text-xl">{item.icon}</span>
              <span className="text-sm">{item.label}</span>
            </NavLink>
          ))}
        </nav>

        <div className="p-4 border-t border-indigo-50/50 dark:border-indigo-950/20">
          <button 
            onClick={handleLogout}
            className="flex w-full items-center gap-3 px-4 py-3 text-slate-500 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-900/30 rounded-xl font-bold transition-all"
          >
            <span className="material-symbols-outlined text-xl">logout</span>
            <span className="text-sm">Sign Out</span>
          </button>
        </div>
      </aside>

      {/* MAIN CONTENT AREA */}
      <div className="flex-1 flex flex-col h-full min-w-0 bg-white dark:bg-slate-900 relative">
        {/* TOPBAR */}
        <header className="h-16 flex-shrink-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl border-b border-indigo-50/50 dark:border-indigo-950/20 px-8 flex items-center justify-between z-10">
          <div className="flex-1 flex items-center">
             <h2 className="text-sm font-bold text-slate-400 uppercase tracking-widest hidden md:block">{portalName} Dashboard</h2>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-4 pl-6 border-l border-indigo-50/50 dark:border-indigo-950/20">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-black text-slate-900 dark:text-white leading-none">{userName}</p>
                <p className="text-[10px] text-indigo-600 uppercase font-bold tracking-tighter mt-1">{userRole}</p>
              </div>
              <div className="w-9 h-9 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 flex items-center justify-center font-black text-sm border border-indigo-50/50 dark:border-indigo-950/10">
                {userName.charAt(0)}
              </div>
            </div>
          </div>
        </header>

        {/* PAGE CONTENT */}
        <main className="flex-1 overflow-y-auto p-8 scroll-smooth">
          <div className="max-w-7xl mx-auto">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
};

export default DashboardLayout;
