import React, { useState, useMemo } from 'react';
import { useNavigate } from 'react-router-dom';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar, Legend } from 'recharts';

export default function AttendanceFacultyDashboard() {
   const navigate = useNavigate();
   const [activeTab, setActiveTab] = useState('Dashboard');
   const [markingSession, setMarkingSession] = useState(null);

   // --- 1. MOCK DATA & STATE ---
   const [sessions, setSessions] = useState([
      { id: 'CS-402', dept: 'Computer Science', subject: 'Advanced Algorithms', time: '09:00 AM - 10:30 AM', status: 'Completed', present: 42, total: 45 },
      { id: 'EE-101', dept: 'Electrical Engineering', subject: 'Basic Circuitry', time: '10:45 AM - 12:15 PM', status: 'Pending', present: 0, total: 38 },
      { id: 'ME-305', dept: 'Mechanical Engineering', subject: 'Thermodynamics II', time: '01:00 PM - 02:30 PM', status: 'Completed', present: 35, total: 40 },
      { id: 'MA-202', dept: 'Mathematics Dept', subject: 'Discrete Structures', time: '02:45 PM - 04:15 PM', status: 'In-Progress', present: 20, total: 40 },
   ]);

   const [students, setStudents] = useState([
      { id: 'S101', name: 'Alice Johnson', status: 'Present' },
      { id: 'S102', name: 'Bob Smith', status: 'Absent' },
      { id: 'S103', name: 'Charlie Brown', status: 'Present' },
      { id: 'S104', name: 'Diana Prince', status: 'Present' },
      { id: 'S105', name: 'Edward Norton', status: 'Absent' },
   ]);

   const weeklyTrend = [
      { name: 'Mon', value: 92 },
      { name: 'Tue', value: 95 },
      { name: 'Wed', value: 89 },
      { name: 'Thu', value: 94 },
      { name: 'Fri', value: 91 },
      { name: 'Sat', value: 85 },
      { name: 'Sun', value: 80 },
   ];

   const stats = useMemo(() => ({
      rate: "94.2%",
      marked: `${sessions.filter(s => s.status === 'Completed').length} / ${sessions.length}`,
      pending: sessions.filter(s => s.status === 'Pending').length,
      presence: "2.4K"
   }), [sessions]);

   // --- 2. HANDLERS ---
   const handleLogout = () => navigate('/login');
   
   const toggleAttendance = (id) => {
      setStudents(prev => prev.map(s => s.id === id ? { ...s, status: s.status === 'Present' ? 'Absent' : 'Present' } : s));
   };

   const saveSession = () => {
      if (!markingSession) return;
      setSessions(prev => prev.map(s => s.id === markingSession.id ? { ...s, status: 'Completed', present: students.filter(st => st.status === 'Present').length } : s));
      setMarkingSession(null);
      setActiveTab('Dashboard');
   };

   // --- 3. UI HELPERS ---
   const navLinkClass = (tabName) =>
      activeTab === tabName
         ? "flex items-center gap-3 px-4 py-3 text-indigo-700 dark:text-indigo-300 bg-white dark:bg-slate-900 rounded-xl shadow-sm shadow-indigo-500/10 transition-all translate-x-1 duration-200 cursor-pointer"
         : "flex items-center gap-3 px-4 py-3 text-slate-500 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800/50 transition-all cursor-pointer";

   return (
      <div className="bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 min-h-screen font-inter selection:bg-indigo-500 selection:text-white">
         <div className="flex h-screen overflow-hidden">

            {/* TopNavBar */}
            <nav className="fixed top-0 w-full z-50 bg-white/80 dark:bg-slate-900/80 backdrop-blur-xl flex justify-between items-center px-8 h-16 shadow-sm shadow-indigo-500/5 border-b border-indigo-50/50 dark:border-indigo-950/20">
               <div className="flex items-center gap-2">
                  <span className="text-xl font-bold tracking-tighter text-indigo-700 dark:text-indigo-400 font-sans">CMS Attendance</span>
               </div>
               <div className="flex items-center gap-6">

                  <div className="flex items-center gap-3">
                     <div className="text-right hidden sm:block">
                        <p className="text-xs font-bold text-slate-900 dark:text-white leading-none">Jane Smith</p>
                        <p className="text-[10px] text-slate-500 uppercase tracking-tighter font-medium">Attendance Faculty</p>
                     </div>
                     <button onClick={handleLogout} className="bg-indigo-600 text-white px-5 py-1.5 rounded-full text-sm font-semibold hover:bg-indigo-700 transition-all scale-95 duration-200 active:scale-90 shadow-lg shadow-indigo-500/10">Logout</button>
                  </div>
               </div>
            </nav>

            {/* SideNavBar */}
            <aside className="h-full w-64 pt-16 bg-slate-50 dark:bg-slate-950 flex flex-col gap-2 p-4 border-r border-indigo-50/50 dark:border-indigo-950/20 hidden md:flex shrink-0">
               <div className="mb-6 px-4 pt-4">
                  <h2 className="text-lg font-black text-indigo-700">Attendance</h2>
                  <p className="text-[10px] text-neutral-500 uppercase tracking-widest font-bold">Faculty Portal</p>
               </div>
               <nav className="flex flex-col gap-2">
                  <div onClick={() => setActiveTab('Dashboard')} className={navLinkClass('Dashboard')}>
                     <span className="material-symbols-outlined">dashboard</span>
                     <span className="font-medium text-sm">Dashboard</span>
                  </div>
                  <div onClick={() => setActiveTab('Mark Session')} className={navLinkClass('Mark Session')}>
                     <span className="material-symbols-outlined">edit_calendar</span>
                     <span className="font-medium text-sm">Mark Session</span>
                  </div>
                  <div onClick={() => setActiveTab('Student Logs')} className={navLinkClass('Student Logs')}>
                     <span className="material-symbols-outlined">groups</span>
                     <span className="font-medium text-sm">Student Logs</span>
                  </div>
                  <div onClick={() => setActiveTab('Reports')} className={navLinkClass('Reports')}>
                     <span className="material-symbols-outlined">analytics</span>
                     <span className="font-medium text-sm">Department Reports</span>
                  </div>
               </nav>
               <div className="mt-auto p-4">
                  <button onClick={() => setActiveTab('Mark Session')} className="w-full bg-gradient-to-r from-indigo-600 to-indigo-800 text-white py-3 rounded-xl font-bold flex items-center justify-center gap-2 shadow-lg shadow-indigo-500/20 hover:opacity-90 transition-all active:scale-95">
                     <span className="material-symbols-outlined text-sm">add_task</span>
                     Quick Log
                  </button>
               </div>
            </aside>

            {/* Main Content Area */}
            <div className="flex-1 flex flex-col pt-16 min-w-0 overflow-hidden">
               <main className="flex-1 overflow-y-auto p-8 bg-white dark:bg-slate-900 shadow-inner rounded-tl-3xl border-t border-l border-indigo-50/50 dark:border-indigo-950/20">
                  <div className="max-w-7xl mx-auto space-y-8 animate-in fade-in duration-500">

                     {/* VIEW: DASHBOARD */}
                     {activeTab === 'Dashboard' && (
                        <>
                           <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
                              <div>
                                 <h1 className="text-3xl font-extrabold tracking-tight text-neutral-900 dark:text-white">Management Dashboard</h1>
                                 <p className="text-neutral-500 dark:text-neutral-400">Monitoring real-time presence and department-wide faculty logging sessions.</p>
                              </div>
                              <div className="flex gap-3">
                                 <button onClick={() => setActiveTab('Mark Session')} className="bg-indigo-600 text-white px-6 py-2.5 rounded-xl font-bold flex items-center gap-2 hover:bg-indigo-700 transition-all active:scale-95 shadow-md shadow-indigo-500/10">
                                    <span className="material-symbols-outlined text-sm">calendar_add_on</span>
                                    New Session
                                 </button>
                              </div>
                           </header>

                           <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                              {[
                                 { label: 'Presence Rate', val: stats.rate, sub: '2.1% from prev. day', icon: 'trending_up', color: 'emerald' },
                                 { label: 'Classes Marked', val: stats.marked, sub: '75% Daily Target', icon: 'calendar_today', color: 'indigo' },
                                 { label: 'Pending Records', val: stats.pending.toString().padStart(2, '0'), sub: 'Action Required', icon: 'notification_important', color: 'amber' },
                                 { label: 'Campus Presence', val: stats.presence, sub: 'Real-time Sync', icon: 'groups', color: 'rose' },
                              ].map((s, idx) => (
                                 <div key={idx} className={`bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 border-l-4 ${s.color === 'emerald' ? 'border-l-emerald-500' : s.color === 'indigo' ? 'border-l-indigo-500' : s.color === 'amber' ? 'border-l-amber-500' : 'border-l-rose-500'} relative transition-transform hover:-translate-y-1`}>
                                    <div className="flex justify-between items-start">
                                       <div>
                                          <p className="text-[10px] font-bold text-neutral-500 dark:text-neutral-400 tracking-widest uppercase">{s.label}</p>
                                          <h3 className="text-2xl font-black mt-1 text-slate-900 dark:text-white">{s.val}</h3>
                                       </div>
                                       <div className={`p-2 rounded-xl bg-${s.color}-100 dark:bg-${s.color}-950/40 text-${s.color}-600`}>
                                          <span className="material-symbols-outlined">{s.icon}</span>
                                       </div>
                                    </div>
                                    <div className={`mt-4 flex items-center gap-1 text-${s.color}-600 text-xs font-bold`}>
                                       <span className="material-symbols-outlined text-xs">{s.icon === 'trending_up' ? 'arrow_upward' : s.icon === 'calendar_today' ? 'done_all' : s.icon === 'notification_important' ? 'priority_high' : 'visibility'}</span>
                                       <span>{s.sub}</span>
                                    </div>
                                 </div>
                              ))}
                           </section>

                           <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                              <div className="lg:col-span-8 space-y-8">
                                 <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800">
                                    <div className="flex justify-between items-center mb-8">
                                       <h4 className="font-bold text-lg text-slate-900 dark:text-white">Weekly Attendance Trend</h4>
                                       <span className="bg-slate-100 dark:bg-slate-800 px-3 py-1 rounded-full text-[10px] font-black uppercase tracking-widest text-slate-500">Current Week</span>
                                    </div>
                                    <div className="h-64 w-full">
                                       <ResponsiveContainer width="100%" height="100%">
                                          <AreaChart data={weeklyTrend}>
                                             <defs>
                                                <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                                                   <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1} />
                                                   <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                                                </linearGradient>
                                             </defs>
                                             <XAxis dataKey="name" hide />
                                             <YAxis hide />
                                             <Tooltip contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }} />
                                             <Area type="monotone" dataKey="value" stroke="#4f46e5" fillOpacity={1} fill="url(#colorValue)" strokeWidth={3} />
                                          </AreaChart>
                                       </ResponsiveContainer>
                                       <div className="flex justify-between mt-6 text-[10px] font-black text-slate-400 uppercase tracking-[0.2em] px-2">
                                          {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map(m => <span key={m}>{m}</span>)}
                                       </div>
                                    </div>
                                 </div>

                                 <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm overflow-hidden border border-slate-100 dark:border-slate-800">
                                    <div className="px-8 py-8 flex justify-between items-center border-b border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/20">
                                       <div>
                                          <h4 className="font-bold text-xl text-slate-900 dark:text-white">Recent Activity</h4>
                                          <p className="text-xs text-slate-500 mt-1">Status of scheduled faculty sessions</p>
                                       </div>
                                       <div className="flex items-center gap-4">
                                          <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest border-r pr-4 border-slate-200 dark:border-slate-700">Filter By Dept.</span>
                                          <span className="text-[10px] font-black text-indigo-600 uppercase tracking-widest cursor-pointer hover:underline">Newest First</span>
                                       </div>
                                    </div>
                                    <div className="overflow-x-auto">
                                       <table className="w-full text-left">
                                          <thead>
                                             <tr className="bg-slate-50/50 dark:bg-slate-800/30 text-left">
                                                <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Class ID</th>
                                                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Subject Detail</th>
                                                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Session Time</th>
                                                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Logging Status</th>
                                                <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest text-right">Action</th>
                                             </tr>
                                          </thead>
                                          <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
                                             {sessions.map((act, i) => (
                                                <tr key={i} className="hover:bg-slate-50/50 dark:hover:bg-indigo-950/10 transition-colors group cursor-pointer">
                                                   <td className="px-8 py-6 text-xs font-black text-indigo-600 dark:text-indigo-400">{act.id}</td>
                                                   <td className="px-8 py-6">
                                                      <p className="font-bold text-sm text-slate-900 dark:text-white tracking-tight">{act.dept}</p>
                                                      <p className="text-[10px] text-slate-400 font-bold uppercase mt-0.5">{act.subject}</p>
                                                   </td>
                                                   <td className="px-8 py-6 text-xs font-semibold text-slate-500">{act.time}</td>
                                                   <td className="px-8 py-6">
                                                      <span className={`text-[10px] px-3 py-1 rounded-lg font-black uppercase tracking-widest border ${act.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                                                         act.status === 'Pending' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                                                            'bg-indigo-50 text-indigo-700 border-indigo-100'
                                                         }`}>
                                                         {act.status}
                                                      </span>
                                                   </td>
                                                   <td className="px-8 py-6 text-right">
                                                      <button 
                                                         onClick={(e) => {
                                                            e.stopPropagation();
                                                            if(act.status === 'Pending' || act.status === 'In-Progress'){
                                                               setMarkingSession(act);
                                                               setActiveTab('Mark Session');
                                                            }
                                                         }}
                                                         className="text-[10px] font-black uppercase text-slate-400 group-hover:text-indigo-600 transition-colors cursor-pointer hover:underline"
                                                      >
                                                         {act.status === 'Completed' ? 'View Log' : 'Mark Now'}
                                                      </button>
                                                   </td>
                                                </tr>
                                             ))}
                                          </tbody>
                                       </table>
                                    </div>
                                 </div>
                              </div>

                              <div className="lg:col-span-4 space-y-6">
                                 <div className="bg-slate-900 p-8 rounded-3xl shadow-xl shadow-slate-900/10 text-white relative overflow-hidden group">
                                    <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full -translate-x-12 -translate-y-12 blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
                                    <div className="relative z-10 text-left">
                                       <div className="flex items-center gap-4 mb-8">
                                          <div className="w-12 h-12 bg-white/10 backdrop-blur-md rounded-2xl flex items-center justify-center">
                                             <span className="material-symbols-outlined text-indigo-400 text-3xl">school</span>
                                          </div>
                                          <div>
                                             <h4 className="text-[10px] font-black uppercase tracking-[0.25em] text-white/50">Faculty Active</h4>
                                             <h5 className="text-xl font-bold tracking-tight">Prof. Jane Smith</h5>
                                          </div>
                                       </div>
                                       <div className="space-y-4">
                                          <div className="flex justify-between border-b border-white/5 pb-3">
                                             <span className="text-[10px] uppercase font-bold tracking-widest text-white/40">Dept Code</span>
                                             <span className="text-xs font-black">EDU-ATT-04</span>
                                          </div>
                                          <div className="flex justify-between border-b border-white/5 pb-3">
                                             <span className="text-[10px] uppercase font-bold tracking-widest text-white/40">Term</span>
                                             <span className="text-xs font-black">Fall 2024</span>
                                          </div>
                                          <div className="flex justify-between items-center mt-6">
                                             <span className="text-[10px] uppercase font-bold tracking-widest text-white/40">Access Level</span>
                                             <span className="text-[10px] px-3 py-1 bg-indigo-600 rounded-lg font-black uppercase shadow-lg shadow-indigo-600/30">ATT-ADMIN</span>
                                          </div>
                                       </div>
                                    </div>
                                 </div>

                                 <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm text-left">
                                    <h4 className="text-xs font-black uppercase tracking-widest text-slate-400 flex items-center gap-2 mb-6">
                                       <span className="material-symbols-outlined text-sm text-indigo-600">info_i</span>
                                       System Protocols
                                    </h4>
                                    <p className="text-xs leading-relaxed text-slate-500 font-medium mb-6">
                                       All attendance records must be finalized within <span className="text-slate-900 dark:text-white font-bold">24 hours</span> of session completion.
                                    </p>
                                    <div className="bg-amber-50 dark:bg-amber-950/20 p-5 rounded-2xl border border-amber-100 dark:border-amber-900/50 flex gap-4">
                                       <span className="material-symbols-outlined text-amber-600">notification_important</span>
                                       <div>
                                          <p className="font-bold text-xs text-amber-900 dark:text-amber-300">Clearing Deadline</p>
                                          <p className="text-[10px] text-amber-700 dark:text-amber-500 mt-1 font-medium">You have {stats.pending} sessions pending.</p>
                                       </div>
                                    </div>
                                 </div>
                              </div>
                           </div>
                        </>
                     )}

                     {/* VIEW: MARK SESSION */}
                     {activeTab === 'Mark Session' && (
                        <div className="space-y-8 text-left">
                           <header className="flex justify-between items-end">
                              <div>
                                 <h1 className="text-3xl font-extrabold tracking-tight">Session Attendance</h1>
                                 <p className="text-neutral-500">{markingSession ? `${markingSession.subject} (${markingSession.id})` : "Select a session to begin logging student presence."}</p>
                              </div>
                              {markingSession && (
                                 <button onClick={saveSession} className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-500/20">Finalize Ledger</button>
                              )}
                           </header>

                           {markingSession ? (
                              <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm">
                                 <table className="w-full text-left">
                                    <thead>
                                       <tr className="bg-slate-50/50">
                                          <th className="px-10 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Student Identity</th>
                                          <th className="px-10 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Department-ID</th>
                                          <th className="px-10 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Verification</th>
                                       </tr>
                                    </thead>
                                    <tbody className="divide-y">
                                       {students.map(stu => (
                                          <tr key={stu.id}>
                                             <td className="px-10 py-6">
                                                <p className="text-sm font-bold">{stu.name}</p>
                                                <p className="text-[10px] text-slate-400 font-bold uppercase tracking-widest">Enrollment Verified</p>
                                             </td>
                                             <td className="px-10 py-6 text-xs font-mono font-bold text-slate-500">{stu.id}</td>
                                             <td className="px-10 py-6 text-right">
                                                <button 
                                                   onClick={() => toggleAttendance(stu.id)}
                                                   className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${
                                                      stu.status === 'Present' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' : 'bg-rose-50 text-rose-600 border border-rose-100'
                                                   }`}
                                                >
                                                   {stu.status}
                                                </button>
                                             </td>
                                          </tr>
                                       ))}
                                    </tbody>
                                 </table>
                              </div>
                           ) : (
                              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                 {sessions.filter(s => s.status !== 'Completed').map(s => (
                                    <div key={s.id} onClick={() => setMarkingSession(s)} className="p-8 bg-slate-50 dark:bg-slate-800 rounded-3xl border border-slate-200 dark:border-slate-700 cursor-pointer hover:border-indigo-500 transition-all">
                                       <p className="text-[10px] font-black uppercase text-indigo-600 mb-4">{s.id}</p>
                                       <h4 className="text-lg font-black mb-2">{s.subject}</h4>
                                       <p className="text-xs text-slate-500 mb-6">{s.time}</p>
                                       <button className="text-[10px] font-black uppercase text-slate-400 group-hover:text-indigo-600 transition-colors cursor-pointer hover:underline">Start Marking</button>
                                    </div>
                                 ))}
                              </div>
                           )}
                        </div>
                     )}

                     {/* VIEW: STUDENT LOGS */}
                     {activeTab === 'Student Logs' && (
                        <div className="space-y-8 text-left">
                           <header>
                              <h1 className="text-3xl font-extrabold tracking-tight">Department Logs</h1>
                              <p className="text-neutral-500">Historical records of all student attendance events.</p>
                           </header>
                           <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 overflow-hidden shadow-sm">
                              <table className="w-full text-left">
                                 <thead className="bg-slate-50/50">
                                    <tr>
                                       <th className="px-10 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Class Ref</th>
                                       <th className="px-10 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Course Detail</th>
                                       <th className="px-10 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400 text-center">Density</th>
                                       <th className="px-10 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Logged On</th>
                                    </tr>
                                 </thead>
                                 <tbody className="divide-y">
                                    {sessions.filter(s => s.status === 'Completed').map(s => (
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
                     )}

                     {/* VIEW: REPORTS */}
                     {activeTab === 'Reports' && (
                        <div className="space-y-8 text-left">
                           <header>
                              <h1 className="text-3xl font-extrabold tracking-tight">Department Reports</h1>
                              <p className="text-neutral-500">Quantitative analysis of student presence across all modules.</p>
                           </header>
                           <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                              <div className="bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm">
                                 <h4 className="text-sm font-black text-indigo-700 uppercase mb-8">Subject-wise Saturation</h4>
                                 <div className="h-64">
                                    <ResponsiveContainer width="100%" height="100%">
                                       <BarChart data={sessions.map(s => ({ name: s.id, val: (s.present/s.total)*100 }))}>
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
                                       <p className="text-4xl font-black">{stats.rate}</p>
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
                     )}

                  </div>
               </main>
            </div>

         </div>
      </div>
   );
}
