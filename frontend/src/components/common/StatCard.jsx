import React from 'react';

const StatCard = ({ label, value, subtext, icon, color = 'indigo' }) => {
  const colorVariants = {
    emerald: 'border-l-emerald-500 bg-emerald-100 dark:bg-emerald-950/40 text-emerald-600',
    indigo: 'border-l-indigo-500 bg-indigo-100 dark:bg-indigo-950/40 text-indigo-600',
    amber: 'border-l-amber-500 bg-amber-100 dark:bg-amber-950/40 text-amber-600',
    rose: 'border-l-rose-500 bg-rose-100 dark:bg-rose-950/40 text-rose-600',
    blue: 'border-l-blue-500 bg-blue-100 dark:bg-blue-950/40 text-blue-600',
  };

  const currentVariant = colorVariants[color] || colorVariants.indigo;

  return (
    <div className={`bg-white dark:bg-slate-900 p-6 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-800 border-l-4 ${currentVariant.split(' ')[0]} relative transition-transform hover:-translate-y-1`}>
      <div className="flex justify-between items-start">
        <div>
          <p className="text-[10px] font-bold text-neutral-500 dark:text-neutral-400 tracking-widest uppercase">{label}</p>
          <h3 className="text-2xl font-black mt-1 text-slate-900 dark:text-white">{value}</h3>
        </div>
        <div className={`p-2 rounded-xl ${currentVariant.split(' ').slice(1).join(' ')}`}>
          <span className="material-symbols-outlined">{icon}</span>
        </div>
      </div>
      <div className={`mt-4 flex items-center gap-1 ${currentVariant.split(' ').pop()} text-xs font-bold`}>
        <span className="text-[10px] uppercase tracking-wider">{subtext}</span>
      </div>
    </div>
  );
};

export default StatCard;
