import React, { useState, useMemo } from 'react';

const StudentList = () => {
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  const [students] = useState([
    { id: 1, name: 'Alice Schmidt', email: 'a.schmidt@university.edu', enrollId: '#ENR-2024-001', status: 'Active', dept: 'Computer Science' },
    { id: 2, name: 'James Miller', email: 'j.miller@university.edu', enrollId: '#ENR-2024-042', status: 'Active', dept: 'Mechanical Eng.' },
    { id: 3, name: 'Elena Korov', email: 'e.korov@university.edu', enrollId: '#ENR-2023-988', status: 'Restricted', dept: 'Physics' },
    { id: 4, name: 'David Wu', email: 'd.wu@university.edu', enrollId: '#ENR-2024-112', status: 'Pending', dept: 'Business' },
    { id: 5, name: 'Sophia Chen', email: 's.chen@university.edu', enrollId: '#ENR-2024-150', status: 'Active', dept: 'Mathematics' },
    { id: 6, name: 'Markus Twan', email: 'm.twan@university.edu', enrollId: '#ENR-2024-201', status: 'Active', dept: 'Arts' },
    { id: 7, name: 'Lily Evans', email: 'l.evans@university.edu', enrollId: '#ENR-2024-250', status: 'Pending', dept: 'Biology' },
  ]);

  const filteredStudents = useMemo(() => {
    return students.filter(s => 
      s.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
      s.enrollId.toLowerCase().includes(searchQuery.toLowerCase())
    );
  }, [students, searchQuery]);

  const paginatedStudents = filteredStudents.slice((currentPage - 1) * itemsPerPage, currentPage * itemsPerPage);

  return (
    <div className="space-y-8 animate-in slide-in-from-bottom-4 duration-500 text-left">
      <header className="flex justify-between items-center">
        <h1 className="text-3xl font-extrabold tracking-tight">Student Repository</h1>
        <div className="relative">
          <input 
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-full px-5 py-2 text-xs w-64 focus:ring-2 focus:ring-indigo-500 transition-all outline-none" 
            placeholder="Search students..." 
            type="text" 
          />
          <span className="material-symbols-outlined absolute right-4 top-2 text-sm text-slate-400">search</span>
        </div>
      </header>

      <div className="bg-white dark:bg-slate-900 rounded-3xl border border-slate-100 dark:border-slate-800 shadow-sm overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 dark:bg-slate-800/10">
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Student Identity</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400">Enrollment ID</th>
                <th className="px-8 py-4 text-[10px] font-black uppercase tracking-widest text-slate-400 text-center">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-50 dark:divide-slate-800">
              {paginatedStudents.map((stu) => (
                <tr key={stu.id} className="hover:bg-slate-50/50 dark:hover:bg-indigo-950/10 transition-colors">
                  <td className="px-8 py-6">
                    <div className="flex items-center gap-4">
                      <div className="w-10 h-10 rounded-xl bg-indigo-50 dark:bg-indigo-950 text-indigo-600 flex items-center justify-center font-bold text-xs uppercase">
                        {stu.name.charAt(0)}
                      </div>
                      <div>
                        <p className="text-sm font-bold text-slate-900 dark:text-white">{stu.name}</p>
                        <p className="text-[10px] text-slate-500 font-medium uppercase">{stu.dept}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-8 py-6 text-sm font-bold text-slate-900 dark:text-white tracking-widest">{stu.enrollId}</td>
                  <td className="px-8 py-6 text-center">
                    <span className={`px-2.5 py-1 rounded-full text-[9px] font-black uppercase tracking-widest border ${
                      stu.status === 'Active' ? 'bg-emerald-50 text-emerald-700 border-emerald-100' : 'bg-amber-50 text-amber-700 border-amber-100'
                    }`}>
                      {stu.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className="px-8 py-4 bg-slate-50/50 dark:bg-slate-800/30 border-t border-slate-100 dark:border-slate-800 flex justify-between items-center">
          <span className="text-[10px] font-bold text-slate-400 uppercase">Showing {paginatedStudents.length} of {filteredStudents.length} records</span>
          <div className="flex gap-2">
            <button onClick={() => setCurrentPage(Math.max(1, currentPage - 1))} className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 hover:bg-white transition-all"><span className="material-symbols-outlined text-sm">chevron_left</span></button>
            <button className="w-8 h-8 rounded-lg bg-indigo-600 text-white flex items-center justify-center text-xs font-bold">{currentPage}</button>
            <button onClick={() => setCurrentPage(currentPage + 1)} className="w-8 h-8 rounded-lg border border-slate-200 dark:border-slate-800 flex items-center justify-center text-slate-400 hover:bg-white transition-all"><span className="material-symbols-outlined text-sm">chevron_right</span></button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentList;
