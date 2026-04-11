import React from 'react';
import { useSystemStore } from '../../store/useSystemStore';

export default function AdminCourses() {
  const { courses } = useSystemStore();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Courses Catalog</h1>
          <p className="text-neutral-500 text-sm mt-1">View-only access to all curriculum modules.</p>
        </div>
        <div className="bg-amber-100 text-amber-800 text-xs font-bold px-3 py-1.5 rounded-full border border-amber-200 flex items-center gap-1.5">
          <span className="material-symbols-outlined text-sm">visibility</span> READ ONLY
        </div>
      </div>

      <div className="bg-white dark:bg-neutral-900 rounded-2xl shadow-sm border border-neutral-100 dark:border-neutral-800 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead className="bg-neutral-50 dark:bg-neutral-800/50">
              <tr>
                <th className="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Course ID</th>
                <th className="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Title</th>
                <th className="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider">Department</th>
                <th className="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider text-center">Credits</th>
                <th className="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider text-center">Enrollment</th>
                <th className="px-6 py-4 text-xs font-semibold text-neutral-500 uppercase tracking-wider text-right">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-100 dark:divide-neutral-800">
              {courses.map((course, idx) => (
                <tr key={idx} className="hover:bg-neutral-50 dark:hover:bg-neutral-800/30 transition-colors">
                  <td className="px-6 py-4 text-sm font-medium text-neutral-900 dark:text-neutral-100">{course.id}</td>
                  <td className="px-6 py-4 text-sm text-neutral-600 dark:text-neutral-300 font-medium">{course.title}</td>
                  <td className="px-6 py-4 text-sm text-neutral-500">{course.department}</td>
                  <td className="px-6 py-4 text-sm text-neutral-500 text-center">{course.credits}</td>
                  <td className="px-6 py-4 text-sm text-neutral-500 text-center">{course.studentsEnrolled}</td>
                  <td className="px-6 py-4 text-right">
                    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${
                      course.status === 'Active' ? 'bg-emerald-100 text-emerald-800' :
                      course.status === 'Pending Approval' ? 'bg-amber-100 text-amber-800' :
                      'bg-neutral-100 text-neutral-600 dark:bg-neutral-800 dark:text-neutral-400'
                    }`}>
                      {course.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
