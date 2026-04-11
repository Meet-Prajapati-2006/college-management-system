import React from 'react';
import { NavLink, Outlet, useNavigate } from 'react-router-dom';

export default function AdminLayout() {
  const navigate = useNavigate();

  const menuItems = [
    { icon: 'dashboard', label: 'Dashboard', path: '/admin/dashboard' },
    { icon: 'school', label: 'Students', path: '/admin/students' },
    { icon: 'local_library', label: 'Faculty', path: '/admin/faculty' },
    { icon: 'menu_book', label: 'Courses', path: '/admin/courses' },
    { icon: 'payments', label: 'Fees', path: '/admin/fees' },
    { icon: 'calendar_month', label: 'Attendance', path: '/admin/attendance' },
  ];

  return (
    <div className="flex h-screen bg-neutral-50 dark:bg-neutral-950 font-sans text-neutral-900 dark:text-neutral-100 overflow-hidden">
      {/* LEFT SIDEBAR */}
      <aside className="w-64 flex-shrink-0 bg-white dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-800 flex flex-col h-full shadow-[2px_0_12px_rgba(0,0,0,0.02)] z-20">
        <div className="px-6 py-6 border-b border-neutral-200 dark:border-neutral-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-lg">C</div>
            <span className="text-xl font-bold tracking-tight">Collegiate</span>
          </div>
        </div>
        <nav className="flex-1 py-6 px-4 flex flex-col gap-1.5 overflow-y-auto custom-scrollbar">
          <p className="px-2 text-xs font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider mb-2">Main Menu</p>
          {menuItems.map((item, idx) => (
            <NavLink 
              key={idx} 
              to={item.path} 
              className={({ isActive }) => `flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-all duration-200 ${isActive ? 'bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400' : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-white'}`}
            >
              <span className="material-symbols-outlined text-xl">{item.icon}</span>
              {item.label}
            </NavLink>
          ))}
        </nav>
        <div className="p-4 border-t border-neutral-200 dark:border-neutral-800">
           <button onClick={() => navigate('/login')} className="flex w-full items-center gap-3 px-3 py-2.5 text-neutral-600 dark:text-neutral-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-900/30 rounded-lg font-medium transition-all">
              <span className="material-symbols-outlined text-xl">logout</span>
              Log Out
           </button>
        </div>
      </aside>

      {/* RIGHT CONTENT AREA */}
      <div className="flex-1 flex flex-col h-full min-w-0">
        
        {/* TOP NAVBAR */}
        <header className="h-16 flex-shrink-0 bg-white dark:bg-neutral-900 border-b border-neutral-200 dark:border-neutral-800 px-6 lg:px-8 flex items-center justify-between z-10 shadow-sm">
          <div className="flex-1 flex items-center">
            <div className="relative w-full max-w-md hidden md:block">
              <span className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-neutral-400">search</span>
              <input 
                type="text" 
                placeholder="Search students, faculty, or courses..." 
                className="w-full pl-10 pr-4 py-2 bg-neutral-100 dark:bg-neutral-800 border-transparent rounded-full text-sm focus:border-blue-500 focus:bg-white dark:focus:bg-neutral-900 focus:ring-2 focus:ring-blue-100 transition-all outline-none"
              />
            </div>
          </div>
          <div className="flex items-center gap-5">
            <button className="relative p-2 text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800 rounded-full transition-colors">
              <span className="material-symbols-outlined">notifications</span>
              <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-rose-500 rounded-full border-2 border-white dark:border-neutral-900"></span>
            </button>
            <div className="flex items-center gap-3 pl-5 border-l border-neutral-200 dark:border-neutral-800">
              <div className="text-right hidden sm:block">
                <p className="text-sm font-semibold">Admin User</p>
                <p className="text-xs text-neutral-500">Super Administrator</p>
              </div>
              <div className="w-9 h-9 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">A</div>
            </div>
          </div>
        </header>

        {/* MAIN DASHBOARD CONTENT */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 scroll-smooth">
          <Outlet />
        </main>
      </div>
    </div>
  );
}
