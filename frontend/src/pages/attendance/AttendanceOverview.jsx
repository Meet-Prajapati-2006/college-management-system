import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer } from 'recharts';
import StatCard from '../../components/common/StatCard';

const AttendanceOverview = () => {
  // Mock data preserved from the original monolith
  const sessions = [
    { id: 'CS-402', dept: 'Computer Science', subject: 'Advanced Algorithms', time: '09:00 AM - 10:30 AM', status: 'Completed', present: 42, total: 45 },
    { id: 'EE-101', dept: 'Electrical Engineering', subject: 'Basic Circuitry', time: '10:45 AM - 12:15 PM', status: 'Pending', present: 0, total: 38 },
    { id: 'ME-305', dept: 'Mechanical Engineering', subject: 'Thermodynamics II', time: '01:00 PM - 02:30 PM', status: 'Completed', present: 35, total: 40 },
    { id: 'MA-202', dept: 'Mathematics Dept', subject: 'Discrete Structures', time: '02:45 PM - 04:15 PM', status: 'In-Progress', present: 20, total: 40 },
  ];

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
  }), []);

  return (
    <div className="space-y-8 animate-in fade-in duration-500">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4 text-left">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Management Dashboard</h1>
          <p className="text-slate-500 dark:text-slate-400">Monitoring real-time presence and department-wide faculty logging sessions.</p>
        </div>
      </header>

      {/* Stats Grid */}
      <section className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard label="Presence Rate" value={stats.rate} subtext="2.1% from prev. day" icon="trending_up" color="emerald" />
        <StatCard label="Classes Marked" value={stats.marked} subtext="75% Daily Target" icon="calendar_today" color="indigo" />
        <StatCard label="Pending Records" value={stats.pending.toString().padStart(2, '0')} subtext="Action Required" icon="notification_important" color="amber" />
        <StatCard label="Campus Presence" value={stats.presence} subtext="Real-time Sync" icon="groups" color="rose" />
      </section>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
        <div className="lg:col-span-8 space-y-8">
          {/* Chart Section */}
          <div className="bg-white dark:bg-slate-900 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 text-left">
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

          {/* Activity Table */}
          <div className="bg-white dark:bg-slate-900 rounded-3xl shadow-sm overflow-hidden border border-slate-100 dark:border-slate-800 text-left">
            <div className="px-8 py-8 flex justify-between items-center border-b border-slate-100 dark:border-slate-800 bg-slate-50/30 dark:bg-slate-800/20">
              <div>
                <h4 className="font-bold text-xl text-slate-900 dark:text-white">Recent Activity</h4>
                <p className="text-xs text-slate-500 mt-1">Status of scheduled faculty sessions</p>
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead>
                  <tr className="bg-slate-50/50 dark:bg-slate-800/30 text-left">
                    <th className="px-8 py-5 text-[10px] font-black text-slate-400 uppercase tracking-widest">Class ID</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Subject Detail</th>
                    <th className="px-8 py-5 text-[10px] font-black text-slate-500 uppercase tracking-widest">Logging Status</th>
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
                      <td className="px-8 py-6">
                        <span className={`text-[10px] px-3 py-1 rounded-lg font-black uppercase tracking-widest border ${
                          act.status === 'Completed' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' :
                          act.status === 'Pending' ? 'bg-amber-50 text-amber-700 border-amber-100' :
                          'bg-indigo-50 text-indigo-700 border-indigo-100'
                        }`}>
                          {act.status}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        <div className="lg:col-span-4 space-y-6">
          <div className="bg-slate-900 p-8 rounded-3xl shadow-xl shadow-slate-900/10 text-white relative overflow-hidden group text-left">
            <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/20 rounded-full -translate-x-12 -translate-y-12 blur-3xl group-hover:scale-150 transition-transform duration-700"></div>
            <div className="relative z-10">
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
        </div>
      </div>
    </div>
  );
};

export default AttendanceOverview;
