import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const [role, setRole] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

  const handleLogin = (e) => {
    e.preventDefault();
    if (!role) return;
    if (role === 'admin') navigate('/admin/dashboard');
    if (role === 'fee') navigate('/dashboard');
    if (role === 'attendance') navigate('/attendance');
    if (role === 'student') navigate('/student');
  };

  return (
    <div className="relative min-h-screen w-full flex items-center justify-center p-6 overflow-hidden bg-[#0a0a0c] font-inter">
      
      {/* Dynamic Background Elements */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-[-10%] left-[-10%] w-[50%] h-[50%] bg-indigo-600/20 rounded-full blur-[120px] animate-pulse"></div>
        <div className="absolute bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-blue-600/20 rounded-full blur-[120px] animate-pulse" style={{ animationDelay: '2s' }}></div>
        <div className="absolute top-[20%] right-[10%] w-[30%] h-[30%] bg-purple-600/10 rounded-full blur-[100px]"></div>
      </div>

      {/* Grid Pattern Overlay */}
      <div className="absolute inset-0 z-0 opacity-[0.05]" style={{ backgroundImage: 'radial-gradient(circle at 2px 2px, #fff 1px, transparent 0)', backgroundSize: '40px 40px' }}></div>

      <main className="relative z-10 w-full max-w-[480px]">
        {/* Brand Header */}
        <div className="mb-10 text-center animate-in fade-in slide-in-from-top-8 duration-700">
          <div className="inline-flex items-center justify-center w-20 h-20 rounded-3xl bg-gradient-to-br from-indigo-500 to-blue-600 shadow-2xl shadow-indigo-500/20 mb-6 group transition-transform hover:scale-105 duration-500">
            <span className="material-symbols-outlined text-white text-5xl" style={{ fontVariationSettings: "'FILL' 1" }}>account_balance</span>
          </div>
          <h1 className="text-4xl font-black tracking-tight text-white mb-2">CMS <span className="text-indigo-400">Gateway</span></h1>
          <p className="text-slate-400 text-sm font-medium uppercase tracking-[0.3em] opacity-70">Institutional Management Portal</p>
        </div>

        {/* Premium Glassmorphic Card */}
        <div className="relative group">
          <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500/30 to-blue-500/30 rounded-[2.5rem] blur opacity-30 group-hover:opacity-50 transition duration-1000"></div>
          
          <div className="relative bg-white/[0.03] backdrop-blur-3xl border border-white/10 p-10 sm:p-12 rounded-[2.5rem] shadow-2xl shadow-black/50">
            <form className="space-y-8" onSubmit={handleLogin}>
              
              {/* Role Selection - Premium Select */}
              <div className="space-y-3">
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-indigo-300 ml-1">Access Tier</label>
                <div className="relative group/select">
                  <select 
                    value={role} 
                    onChange={(e) => setRole(e.target.value)} 
                    required 
                    className="w-full bg-white/[0.05] border border-white/10 text-white rounded-2xl py-4 px-6 appearance-none focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-indigo-500/50 transition-all font-medium text-base hover:bg-white/[0.08]"
                  >
                    <option disabled value="" className="bg-[#1a1c22]">Select your department...</option>
                    <option value="admin" className="bg-[#1a1c22]">Administrative Office</option>
                    <option value="fee" className="bg-[#1a1c22]">Finance & Fee Faculty</option>
                    <option value="attendance" className="bg-[#1a1c22]">Academic Attendance</option>
                    <option value="student" className="bg-[#1a1c22]">Student Records</option>
                  </select>
                  <div className="absolute inset-y-0 right-0 flex items-center pr-6 pointer-events-none text-indigo-400">
                    <span className="material-symbols-outlined">expand_more</span>
                  </div>
                </div>
              </div>

              {/* Email Input */}
              <div className="space-y-3">
                <label className="block text-[10px] font-black uppercase tracking-[0.2em] text-indigo-300 ml-1">Identification</label>
                <div className="relative group/input">
                  <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none text-slate-500 group-focus-within/input:text-indigo-400 transition-colors">
                    <span className="material-symbols-outlined text-xl">alternate_email</span>
                  </div>
                  <input 
                    required 
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full bg-white/[0.05] border border-white/10 text-white rounded-2xl py-4 pl-14 pr-6 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-medium placeholder:text-slate-600 hover:bg-white/[0.08]" 
                    placeholder="name@college.edu" 
                    type="email"
                  />
                </div>
              </div>

              {/* Password Input */}
              <div className="space-y-3">
                <div className="flex justify-between items-center ml-1">
                  <label className="text-[10px] font-black uppercase tracking-[0.2em] text-indigo-300">Security Key</label>
                  <button type="button" className="text-[10px] font-black uppercase tracking-[0.1em] text-slate-500 hover:text-indigo-400 transition-colors">Recovery</button>
                </div>
                <div className="relative group/input">
                  <div className="absolute inset-y-0 left-0 pl-6 flex items-center pointer-events-none text-slate-500 group-focus-within/input:text-indigo-400 transition-colors">
                    <span className="material-symbols-outlined text-xl">lock</span>
                  </div>
                  <input 
                    required 
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    className="w-full bg-white/[0.05] border border-white/10 text-white rounded-2xl py-4 pl-14 pr-6 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-medium placeholder:text-slate-600 hover:bg-white/[0.08]" 
                    placeholder="••••••••" 
                    type="password"
                  />
                </div>
              </div>

              {/* Enhanced Login Button */}
              <button className="relative w-full overflow-hidden group/btn bg-indigo-600 text-white py-5 rounded-2xl font-black uppercase tracking-[0.2em] text-xs shadow-2xl shadow-indigo-600/20 active:scale-95 transition-all duration-300 border border-indigo-500/50" type="submit">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-indigo-600 transition-all duration-500 group-hover/btn:scale-110"></div>
                <div className="absolute inset-0 opacity-0 group-hover/btn:opacity-20 transition-opacity bg-[radial-gradient(circle_at_center,_#fff_1px,_transparent_0)] bg-[length:20px_20px]"></div>
                <span className="relative z-10 flex items-center justify-center gap-3">
                  Initialize Access
                  <span className="material-symbols-outlined text-base group-hover/btn:translate-x-1 transition-transform">arrow_forward</span>
                </span>
              </button>
            </form>

            {/* Footer Support */}
            <div className="mt-12 pt-8 border-t border-white/5 flex flex-col gap-4">
              <div className="flex items-center justify-center gap-6">
                <button className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-indigo-400 transition-all flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">support_agent</span>
                  Help Center
                </button>
                <div className="w-1 h-1 rounded-full bg-slate-800"></div>
                <button className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-indigo-400 transition-all flex items-center gap-2">
                  <span className="material-symbols-outlined text-sm">vpn_key</span>
                  System Status
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Dynamic Multi-Factor Security Status */}
        <div className="mt-10 flex items-center justify-center gap-3 animate-in fade-in zoom-in duration-1000 delay-500">
          <div className="h-[1px] w-8 bg-white/10"></div>
          <div className="flex items-center gap-2 px-4 py-2 bg-indigo-500/5 backdrop-blur-md rounded-full border border-indigo-500/10 transition-all hover:bg-indigo-500/10 cursor-default">
            <span className="material-symbols-outlined text-indigo-500 text-xs animate-pulse">lock</span>
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400">256-bit AES Authenticated Tunnel</span>
          </div>
          <div className="h-[1px] w-8 bg-white/10"></div>
        </div>
      </main>

      {/* Modern Perspective Accents */}
      <div className="fixed bottom-0 left-0 w-full p-4 pointer-events-none select-none overflow-hidden opacity-20">
        <div className="flex justify-between items-end border-t border-white/5 pt-4">
          <div className="text-[40px] font-black tracking-tighter text-white/5 leading-none">CMS_SYSTEM_v4.2</div>
          <div className="text-[40px] font-black tracking-tighter text-white/5 leading-none uppercase">Verified_Node_#01</div>
        </div>
      </div>
    </div>
  );
}
