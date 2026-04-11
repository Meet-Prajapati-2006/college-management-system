import React, { useState } from 'react';

const AttendanceMarking = () => {
  const [markingSession, setMarkingSession] = useState(null);
  
  // Mock data preserved from the original monolith
  const [sessions] = useState([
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

  const toggleAttendance = (id) => {
    setStudents(prev => prev.map(s => s.id === id ? { ...s, status: s.status === 'Present' ? 'Absent' : 'Present' } : s));
  };

  const saveSession = () => {
    alert('Session Ledger Finalized Locally!');
    setMarkingSession(null);
  };

  return (
    <div className="space-y-8 text-left animate-in slide-in-from-bottom duration-500">
      <header className="flex justify-between items-end">
        <div>
          <h1 className="text-3xl font-extrabold tracking-tight">Session Attendance</h1>
          <p className="text-slate-500">{markingSession ? `${markingSession.subject} (${markingSession.id})` : "Select a session to begin logging student presence."}</p>
        </div>
        {markingSession && (
          <button onClick={saveSession} className="bg-indigo-600 text-white px-8 py-3 rounded-2xl font-black text-xs uppercase tracking-widest shadow-xl shadow-indigo-500/20">Finalize Ledger</button>
        )}
      </header>

      {markingSession ? (
        <div className="bg-white dark:bg-slate-900 rounded-[2.5rem] border border-slate-100 dark:border-slate-800 overflow-hidden shadow-sm">
          <table className="w-full text-left">
            <thead>
              <tr className="bg-slate-50/50 dark:bg-slate-800/50">
                <th className="px-10 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Student Identity</th>
                <th className="px-10 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400">Department-ID</th>
                <th className="px-10 py-5 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Verification</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 dark:divide-slate-800">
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
                        stu.status === 'Present' 
                          ? 'bg-emerald-50 text-emerald-600 border border-emerald-100 dark:bg-emerald-950/20 dark:border-emerald-900/50' 
                          : 'bg-rose-50 text-rose-600 border border-rose-100 dark:bg-rose-950/20 dark:border-rose-900/50'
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
            <div key={s.id} onClick={() => setMarkingSession(s)} className="p-8 bg-white dark:bg-slate-900 rounded-3xl border border-slate-200 dark:border-slate-700 cursor-pointer hover:border-indigo-500 transition-all shadow-sm">
              <p className="text-[10px] font-black uppercase text-indigo-600 mb-4">{s.id}</p>
              <h4 className="text-lg font-black mb-2">{s.subject}</h4>
              <p className="text-xs text-slate-500 mb-6">{s.time}</p>
              <button className="text-[10px] font-black uppercase text-indigo-400 hover:underline">Start Marking</button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default AttendanceMarking;
