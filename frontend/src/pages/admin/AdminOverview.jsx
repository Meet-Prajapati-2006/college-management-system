import React from 'react';
import { Link } from 'react-router-dom';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer,
  LineChart, Line, PieChart, Pie, Cell, Legend
} from 'recharts';
import { useSystemStore } from '../../store/useSystemStore';
import { useFeeStore } from '../../store/useFeeStore';

// --- Mock Chart Data ---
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

const facultyActivities = [
  { initial: 'DR', name: 'Dr. Robert Ford', action: 'Uploaded new syllabus for CS-301', time: '2 hrs ago' },
  { initial: 'AL', name: 'Prof. Ada Lovelace', action: 'Submitted grades for Math-101', time: '4 hrs ago' },
  { initial: 'GH', name: 'Grace Hopper', action: 'Approved 15 student leave requests', time: '5 hrs ago' },
  { initial: 'AT', name: 'Alan Turing', action: 'Scheduled seminar in Auditorium B', time: '1 day ago' },
];

export default function AdminOverview() {
  const { students, faculty, courses } = useSystemStore();
  const { totalFees } = useFeeStore();

  const recentStudents = students.slice(0, 4);
  const activeCourses = courses.filter(c => c.status === 'Active').length;
  const archivedCourses = courses.filter(c => c.status === 'Archived').length;
  const pendingCourses = courses.filter(c => c.status === 'Pending Approval').length;

  return (
    <>
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold tracking-tight">System Overview</h1>
        <button className="text-sm font-semibold bg-white dark:bg-neutral-800 text-neutral-700 dark:text-neutral-200 border border-neutral-200 dark:border-neutral-700 px-4 py-2 rounded-lg hover:shadow-sm transition-all flex items-center gap-2">
          <span className="material-symbols-outlined text-sm">download</span> Export Report
        </button>
      </div>

      {/* SUMMARY CARDS */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <Link to="/admin/students" className="block focus:outline-none">
          <div className="bg-white dark:bg-neutral-900 p-6 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800 flex items-center hover:shadow-md hover:-translate-y-1 transition-all">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-blue-100 text-blue-600 mr-4`}>
              <span className="material-symbols-outlined">school</span>
            </div>
            <div>
              <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">Total Students</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-white mt-1">{students.length}</p>
            </div>
          </div>
        </Link>
        <Link to="/admin/faculty" className="block focus:outline-none">
          <div className="bg-white dark:bg-neutral-900 p-6 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800 flex items-center hover:shadow-md hover:-translate-y-1 transition-all">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-purple-100 text-purple-600 mr-4`}>
              <span className="material-symbols-outlined">local_library</span>
            </div>
            <div>
              <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">Total Faculty</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-white mt-1">{faculty.length}</p>
            </div>
          </div>
        </Link>
        <Link to="/admin/courses" className="block focus:outline-none">
          <div className="bg-white dark:bg-neutral-900 p-6 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800 flex items-center hover:shadow-md hover:-translate-y-1 transition-all">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-emerald-100 text-emerald-600 mr-4`}>
              <span className="material-symbols-outlined">menu_book</span>
            </div>
            <div>
              <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">Total Courses</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-white mt-1">{courses.length}</p>
            </div>
          </div>
        </Link>
        <Link to="/admin/fees" className="block focus:outline-none">
          <div className="bg-white dark:bg-neutral-900 p-6 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800 flex items-center hover:shadow-md hover:-translate-y-1 transition-all">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center bg-amber-100 text-amber-600 mr-4`}>
              <span className="material-symbols-outlined">account_balance_wallet</span>
            </div>
            <div>
              <p className="text-sm font-medium text-neutral-500 dark:text-neutral-400">Fees Collected</p>
              <p className="text-2xl font-bold text-neutral-900 dark:text-white mt-1">${(totalFees / 1000).toFixed(1)}K</p>
            </div>
          </div>
        </Link>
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
            <div className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none mb-[24px]">
                <span className="text-2xl font-black text-neutral-800 dark:text-white">1,100</span>
                <span className="text-[10px] uppercase font-bold text-neutral-400">Total</span>
            </div>
          </div>
        </div>

      </div>

      {/* LOWER SECTION: Table & Summaries */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 pb-12">
        
        {/* Student Registration Table */}
        <div className="lg:col-span-2 bg-white dark:bg-neutral-900 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800">
          <div className="p-6 border-b border-neutral-100 dark:border-neutral-800 flex justify-between items-center">
            <h2 className="text-base font-bold text-neutral-800 dark:text-neutral-100">Recent Registrations</h2>
            <Link to="/admin/students" className="text-blue-600 text-sm font-semibold hover:underline">View All</Link>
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
          
          <Link to="/admin/faculty" className="block focus:outline-none flex-1">
            <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800 h-full hover:shadow-md transition-all">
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
          </Link>

          <Link to="/admin/courses" className="block focus:outline-none">
            <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800 hover:shadow-md transition-all">
              <div className="p-5 border-b border-neutral-100 dark:border-neutral-800">
                <h2 className="text-base font-bold text-neutral-800 dark:text-neutral-100">Course Summary</h2>
              </div>
              <div className="p-5 space-y-4">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-emerald-600 text-[22px]">check_circle</span>
                    <div>
                      <p className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">Active Courses</p>
                    </div>
                  </div>
                  <div className="text-lg font-bold text-neutral-900 dark:text-white bg-neutral-50 dark:bg-neutral-800 px-3 py-1 rounded-lg">
                    {activeCourses}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-neutral-500 text-[22px]">archive</span>
                    <div>
                      <p className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">Archived Courses</p>
                    </div>
                  </div>
                  <div className="text-lg font-bold text-neutral-900 dark:text-white bg-neutral-50 dark:bg-neutral-800 px-3 py-1 rounded-lg">
                    {archivedCourses}
                  </div>
                </div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <span className="material-symbols-outlined text-amber-500 text-[22px]">pending_actions</span>
                    <div>
                      <p className="text-sm font-semibold text-neutral-800 dark:text-neutral-200">Pending Approval</p>
                    </div>
                  </div>
                  <div className="text-lg font-bold text-neutral-900 dark:text-white bg-neutral-50 dark:bg-neutral-800 px-3 py-1 rounded-lg">
                    {pendingCourses}
                  </div>
                </div>
              </div>
            </div>
          </Link>

        </div>
      </div>
    </>
  );
}
