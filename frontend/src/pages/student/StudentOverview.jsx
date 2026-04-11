import React, { useMemo } from 'react';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, Legend } from 'recharts';
import StatCard from '../../components/common/StatCard';

const StudentOverview = () => {
  const students = [
    { id: 1, name: 'Alice Schmidt', status: 'Active' },
    { id: 2, name: 'James Miller', status: 'Active' },
    { id: 3, name: 'Elena Korov', status: 'Restricted' },
    { id: 4, name: 'David Wu', status: 'Pending' },
    { id: 5, name: 'Sophia Chen', status: 'Active' },
  ];

  const stats = useMemo(() => ({
    total: students.length,
    active: students.filter(s => s.status === 'Active').length,
    pending: students.filter(s => s.status === 'Pending').length,
    modules: 86
  }), []);

  const enrollmentTrend = [
    { month: 'Jan', students: 1100 },
    { month: 'Feb', students: 1150 },
    { month: 'Mar', students: 1180 },
    { month: 'Apr', students: 1220 },
    { month: 'May', students: 1250 },
    { month: 'Jun', students: 1284 },
  ];

  return (
    <div className="space-y-8 animate-in fade-in duration-500 text-left">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight text-slate-900 dark:text-white">Student Information Management</h1>
          <p className="text-slate-500 dark:text-slate-400">Holistic database for student records, enrollments, and academic tracking.</p>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <StatCard label="Total Students" value={stats.total.toString()} subtext="+12% this year" icon="groups" color="indigo" />
        <StatCard label="New Enrollments" value={stats.pending.toString()} subtext="Awaiting Verification" icon="school" color="amber" />
        <StatCard label="Active Modules" value={stats.modules.toString()} subtext="Course Distribution" icon="menu_book" color="blue" />
      </div>

      {/* Chart Section */}
      <div className="bg-white dark:bg-slate-900 p-8 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm">
        <div className="flex justify-between items-center mb-6">
          <h4 className="font-bold text-lg">Growth Analysis</h4>
          <span className="text-[10px] font-black uppercase text-slate-400">Historical Trend</span>
        </div>
        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={enrollmentTrend}>
              <defs>
                <linearGradient id="colorStudents" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#4f46e5" stopOpacity={0.1} />
                  <stop offset="95%" stopColor="#4f46e5" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 10, fill: '#64748b' }} />
              <YAxis hide domain={['dataMin - 100', 'dataMax + 100']} />
              <Tooltip
                contentStyle={{ borderRadius: '12px', border: 'none', boxShadow: '0 10px 15px -3px rgb(0 0 0 / 0.1)' }}
                cursor={{ stroke: '#4f46e5', strokeWidth: 2 }}
              />
              <Legend verticalAlign="top" height={36} />
              <Area name="Student Admittance" type="monotone" dataKey="students" stroke="#4f46e5" strokeWidth={3} fillOpacity={1} fill="url(#colorStudents)" />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Action Cards */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 pb-8">
        <div className="bg-slate-900 text-white p-10 rounded-[2.5rem] relative overflow-hidden group shadow-2xl">
          <div className="relative z-10">
            <p className="text-[10px] font-black tracking-[0.3em] uppercase opacity-50 mb-6">Course Management</p>
            <h4 className="text-4xl font-black tracking-tighter leading-tight max-w-sm">Optimizing Module Capacities</h4>
            <p className="mt-4 text-sm opacity-60 max-w-md">Real-time alerts for student enrollment thresholds across core modules.</p>
            <button className="mt-8 px-8 py-3.5 bg-indigo-600 text-white rounded-2xl font-black uppercase text-[10px] tracking-widest hover:bg-indigo-700 hover:-translate-y-1 transition-all shadow-lg shadow-indigo-500/20">Audit Capacity</button>
          </div>
          <div className="absolute -right-12 -bottom-12 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl group-hover:bg-indigo-500/20 transition-all duration-700"></div>
        </div>

        <div className="bg-white dark:bg-slate-900 p-10 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 shadow-sm flex flex-col">
          <h4 className="text-sm font-black uppercase tracking-widest mb-6">Pending Faculty Actions</h4>
          <div className="space-y-6">
            <div className="flex gap-4 items-start">
              <div className="w-6 h-6 rounded-lg bg-emerald-100 dark:bg-emerald-950 flex shadow-inner items-center justify-center shrink-0 mt-1">
                <span className="material-symbols-outlined text-emerald-600 text-sm">done</span>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white">Verify Winter Batch #A4</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[9px] font-bold text-rose-500 uppercase">Priority: High</span>
                  <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                  <span className="text-[9px] font-medium text-slate-400">Due Today</span>
                </div>
              </div>
            </div>
            <div className="flex gap-4 items-start">
              <div className="w-6 h-6 rounded-lg bg-slate-100 dark:bg-slate-800 flex items-center justify-center shrink-0 mt-1 text-slate-300">
                <span className="material-symbols-outlined text-sm">pending</span>
              </div>
              <div>
                <p className="text-sm font-bold text-slate-900 dark:text-white opacity-70">Approve Student Transfers</p>
                <div className="flex items-center gap-2 mt-1">
                  <span className="text-[9px] font-bold text-slate-400 uppercase">Priority: Med</span>
                  <span className="w-1 h-1 rounded-full bg-slate-300"></span>
                  <span className="text-[9px] font-medium text-slate-400">7 Requests</span>
                </div>
              </div>
            </div>
          </div>
          <button className="mt-auto pt-8 text-[10px] font-black uppercase text-indigo-600 hover:translate-x-1 transition-all flex items-center gap-2">
            View Task List <span className="material-symbols-outlined text-xs">arrow_forward</span>
          </button>
        </div>
      </div>
    </div>
  );
};

export default StudentOverview;
