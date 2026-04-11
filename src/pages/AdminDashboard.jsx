import React from 'react';
import { useNavigate } from 'react-router-dom';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend
} from 'recharts';

// --- Mock Data ---
const attendanceData = [
  { name: 'Mon', attendance: 95 },
  { name: 'Tue', attendance: 92 },
  { name: 'Wed', attendance: 97 },
  { name: 'Thu', attendance: 90 },
  { name: 'Fri', attendance: 98 },
];

const feesData = [
  { month: 'Jan', amount: 151000 },
  { month: 'Feb', amount: 125000 },
  { month: 'Mar', amount: 200000 },
  { month: 'Apr', amount: 135000 },
  { month: 'May', amount: 180000 },
  { month: 'Jun', amount: 210000 },
];

const courseData = [
  { name: 'Engineering', value: 450 },
  { name: 'Sciences', value: 300 },
  { name: 'Business', value: 200 },
  { name: 'Arts & Hum.', value: 150 },
];

const COLORS = ['#3b82f6', '#10b981', '#f59e0b', '#8b5cf6'];

const recentStudents = [
  { id: '#ST001', name: 'Eleanor Shellstrop', course: 'Philosophy', date: 'Oct 24, 2023', status: 'Active' },
  { id: '#ST002', name: 'Chidi Anagonye', course: 'Ethics & Morals', date: 'Oct 23, 2023', status: 'Active' },
  { id: '#ST003', name: 'Tahani Al-Jamil', course: 'Event Management', date: 'Oct 23, 2023', status: 'Pending' },
  { id: '#ST004', name: 'Jason Mendoza', course: 'Performing Arts', date: 'Oct 21, 2023', status: 'Inactive' },
];

const facultyActivities = [
  { initial: 'DR', name: 'Dr. Robert Ford', action: 'Uploaded new syllabus for CS-301', time: '2 hrs ago' },
  { initial: 'AL', name: 'Prof. Ada Lovelace', action: 'Submitted grades for Math-101', time: '4 hrs ago' },
  { initial: 'GH', name: 'Grace Hopper', action: 'Approved 15 student leave requests', time: '5 hrs ago' },
  { initial: 'AT', name: 'Alan Turing', action: 'Scheduled seminar in Auditorium B', time: '1 day ago' },
];

const courseSummary = [
  { title: 'Active Courses', count: 124, trend: '+4 this month', color: 'text-emerald-600', icon: 'check_circle' },
  { title: 'Archived Courses', count: 18, trend: 'Historical', color: 'text-neutral-500', icon: 'archive' },
  { title: 'Pending Approval', count: 6, trend: 'Needs review', color: 'text-amber-500', icon: 'pending_actions' },
];

export default function AdminDashboard() {
  const navigate = useNavigate();

  return (
    <div className="flex h-screen bg-neutral-50 dark:bg-neutral-950 font-sans text-neutral-900 dark:text-neutral-100 overflow-hidden">
      
      {/* 1. LEFT SIDEBAR */}
      <aside className="w-64 flex-shrink-0 bg-white dark:bg-neutral-900 border-r border-neutral-200 dark:border-neutral-800 flex flex-col h-full shadow-[2px_0_12px_rgba(0,0,0,0.02)] z-20">
        <div className="px-6 py-6 border-b border-neutral-200 dark:border-neutral-800">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-blue-600 text-white flex items-center justify-center font-bold text-lg">C</div>
            <span className="text-xl font-bold tracking-tight">Collegiate</span>
          </div>
        </div>
        <nav className="flex-1 py-6 px-4 flex flex-col gap-1.5 overflow-y-auto custom-scrollbar">
          <p className="px-2 text-xs font-semibold text-neutral-400 dark:text-neutral-500 uppercase tracking-wider mb-2">Main Menu</p>
          {[
            { icon: 'dashboard', label: 'Dashboard', active: true },
            { icon: 'school', label: 'Students' },
            { icon: 'local_library', label: 'Faculty' },
            { icon: 'menu_book', label: 'Courses' },
            { icon: 'payments', label: 'Fees' },
            { icon: 'calendar_month', label: 'Attendance' },
          ].map((item, idx) => (
            <a key={idx} href="#" className={`flex items-center gap-3 px-3 py-2.5 rounded-lg font-medium transition-all duration-200 ${item.active ? 'bg-blue-50 dark:bg-blue-900/40 text-blue-600 dark:text-blue-400' : 'text-neutral-600 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 hover:text-neutral-900 dark:hover:text-white'}`}>
              <span className="material-symbols-outlined text-xl">{item.icon}</span>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="p-4 border-t border-neutral-200 dark:border-neutral-800">
           <button className="flex w-full items-center gap-3 px-3 py-2.5 text-neutral-600 dark:text-neutral-400 hover:bg-rose-50 hover:text-rose-600 dark:hover:bg-rose-900/30 rounded-lg font-medium transition-all">
              <span className="material-symbols-outlined text-xl">logout</span>
              Log Out
           </button>
        </div>
      </aside>

      {/* RIGHT CONTENT AREA */}
      <div className="flex-1 flex flex-col h-full min-w-0">
        
        {/* 2. TOP NAVBAR */}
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
              <img src="https://i.pravatar.cc/150?u=a0425" alt="Avatar" className="w-9 h-9 rounded-full object-cover border border-neutral-200" />
            </div>
          </div>
        </header>

        {/* 3. MAIN DASHBOARD CONTENT */}
        <main className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 scroll-smooth">
          
          <div className="flex items-center justify-between">
            <h1 className="text-2xl font-bold tracking-tight">System Overview</h1>
            <button className="text-sm font-semibold bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700 px-4 py-2 rounded-lg hover:shadow-sm transition-all flex items-center gap-2">
              <span className="material-symbols-outlined text-sm">download</span> Export Report
            </button>
          </div>

          {/* SUMMARY CARDS */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { title: 'Total Students', value: '4,821', icon: 'school', color: 'text-blue-600', bg: 'bg-blue-100' },
              { title: 'Total Faculty', value: '312', icon: 'local_library', color: 'text-purple-600', bg: 'bg-purple-100' },
              { title: 'Total Courses', value: '148', icon: 'menu_book', color: 'text-emerald-600', bg: 'bg-emerald-100' },
              { title: 'Fees Collected', value: '$2.4M', icon: 'account_balance_wallet', color: 'text-amber-600', bg: 'bg-amber-100' }
            ].map((card, idx) => (
              <div key={idx} className="bg-white dark:bg-neutral-900 p-6 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800 flex items-center hover:shadow-md transition-shadow">
                <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${card.bg} ${card.color} mr-4`}>
                  <span className="material-symbols-outlined">{card.icon}</span>
                </div>
                <div>
                  <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">{card.title}</p>
                  <p className="text-2xl font-bold text-neutral-900 dark:text-white mt-1">{card.value}</p>
                </div>
              </div>
            ))}
          </div>

          {/* CHARTS SECTION */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            
            {/* Bar Chart: Student Attendance */}
            <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 shadow-sm border border-neutral-100 dark:border-neutral-800 flex flex-col">
              <div className="mb-6">
                <h2 className="text-base font-bold text-neutral-800 dark:text-neutral-100">Attendance Overview</h2>
                <p className="text-xs text-neutral-500">Average daily presence across all departments</p>
              </div>
              <div className="flex-1 w-full min-h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <BarChart data={attendanceData} margin={{ top: 0, right: 0, left: -25, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" className="dark:stroke-neutral-800" />
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} />
                    <Tooltip cursor={{fill: '#f3f4f6'}} contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Bar dataKey="attendance" fill="#3b82f6" radius={[4, 4, 0, 0]} barSize={28} />
                  </BarChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Line Chart: Monthly Fees */}
            <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 shadow-sm border border-neutral-100 dark:border-neutral-800 flex flex-col">
              <div className="mb-6">
                <h2 className="text-base font-bold text-neutral-800 dark:text-neutral-100">Fee Collection Trend</h2>
                <p className="text-xs text-neutral-500">Monthly revenue aggregation (in USD)</p>
              </div>
              <div className="flex-1 w-full min-h-[220px]">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={feesData} margin={{ top: 5, right: 10, left: -10, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e5e7eb" className="dark:stroke-neutral-800" />
                    <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fontSize: 12 }} dy={10} />
                    <YAxis axisLine={false} tickLine={false} tick={{ fontSize: 12 }} tickFormatter={(v) => `${v/1000}k`} />
                    <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Line type="monotone" dataKey="amount" stroke="#10b981" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
                  </LineChart>
                </ResponsiveContainer>
              </div>
            </div>

            {/* Pie Chart: Course Distribution */}
            <div className="bg-white dark:bg-neutral-900 rounded-2xl p-6 shadow-sm border border-neutral-100 dark:border-neutral-800 flex flex-col">
              <div className="mb-2">
                <h2 className="text-base font-bold text-neutral-800 dark:text-neutral-100">Course Distribution</h2>
                <p className="text-xs text-neutral-500">Student enrollment by major</p>
              </div>
              <div className="flex-1 w-full min-h-[220px] relative">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie data={courseData} cx="50%" cy="50%" innerRadius={60} outerRadius={80} paddingAngle={3} dataKey="value" stroke="none">
                      {courseData.map((entry, index) => (
                        <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                      ))}
                    </Pie>
                    <Tooltip contentStyle={{ borderRadius: '10px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
                    <Legend verticalAlign="bottom" height={24} iconType="circle" wrapperStyle={{ fontSize: '11px' }} />
                  </PieChart>
                </ResponsiveContainer>
                {/* Center text for donut */}
                <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mb-[24px]">
                    <span className="text-2xl font-black text-neutral-800 dark:text-white">1,050</span>
                    <span className="text-[10px] uppercase font-bold text-neutral-400">Total</span>
                </div>
              </div>
            </div>

          </div>

          {/* LOWER SECTION: Table & Summaries */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-12">
            
            {/* Student Registration Table (Takes 2 columns on lg) */}
            <div className="lg:col-span-2 bg-white dark:bg-neutral-900 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800">
              <div className="p-6 border-b border-neutral-100 dark:border-neutral-800 flex justify-between items-center">
                <h2 className="text-base font-bold text-neutral-800 dark:text-neutral-100">Recent Registrations</h2>
                <button className="text-blue-600 text-sm font-semibold hover:underline">View All</button>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                  <thead className="bg-neutral-50 dark:bg-neutral-800/50">
                    <tr>
                      <th className="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Student ID</th>
                      <th className="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Name</th>
                      <th className="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Course</th>
                      <th className="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Date</th>
                      <th className="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
                    {recentStudents.map((student, idx) => (
                      <tr key={idx} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/30 transition-colors">
                        <td className="px-6 py-4 text-sm font-medium text-neutral-900 dark:text-neutral-100">{student.id}</td>
                        <td className="px-6 py-4 text-sm text-neutral-600 dark:text-neutral-300 font-medium">{student.name}</td>
                        <td className="px-6 py-4 text-sm text-neutral-500">{student.course}</td>
                        <td className="px-6 py-4 text-sm text-neutral-500">{student.date}</td>
                        <td className="px-6 py-4 text-right">
                          <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                            student.status === 'Active' ? 'bg-emerald-100 text-emerald-800' :
                            student.status === 'Pending' ? 'bg-amber-100 text-amber-800' :
                            'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400'
                          }`}>
                            {student.status}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Right Column: Faculty Activity & Course Summary */}
            <div className="flex flex-col gap-6">
              
              {/* Faculty Activity */}
              <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800 flex-1">
                <div className="p-5 border-b border-neutral-100 dark:border-neutral-800">
                  <h2 className="text-base font-bold text-neutral-800 dark:text-neutral-100">Faculty Activity</h2>
                </div>
                <div className="p-5 space-y-4">
                  {facultyActivities.map((activity, idx) => (
                    <div key={idx} className="flex gap-4">
                      <div className="w-8 h-8 rounded-full bg-blue-100 dark:bg-blue-900/40 text-blue-600 flex items-center justify-center font-bold text-xs flex-shrink-0">
                        {activity.initial}
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-semibold text-neutral-800 dark:text-neutral-200 truncate">{activity.name}</p>
                        <p className="text-xs text-neutral-500 line-clamp-1">{activity.action}</p>
                      </div>
                      <div className="text-[10px] text-neutral-400 whitespace-nowrap pt-0.5">
                        {activity.time}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Course Management Summary */}
              <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800">
                <div className="p-5 border-b border-neutral-100 dark:border-neutral-800">
                  <h2 className="text-base font-bold text-neutral-800 dark:text-neutral-100">Course Summary</h2>
                </div>
                <div className="p-5 space-y-4">
                  {courseSummary.map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <span className={`material-symbols-outlined ${item.color} text-[22px]`}>{item.icon}</span>
                        <div>
                          <p className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">{item.title}</p>
                          <p className="text-xs text-neutral-500">{item.trend}</p>
                        </div>
                      </div>
                      <div className="text-lg font-bold text-neutral-900 dark:text-white bg-neutral-50 dark:bg-neutral-800 px-3 py-1 rounded-lg">
                        {item.count}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          </div>
          
        </main>
      </div>
    </div>
  );
}
