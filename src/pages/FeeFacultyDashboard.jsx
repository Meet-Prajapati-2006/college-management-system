import React from 'react';
import { Link } from 'react-router-dom';

export default function FeeFacultyDashboard() {
  return (
    <div className="bg-background text-on-surface min-h-screen selection:bg-primary selection:text-on-primary">
      
<div className="flex h-screen overflow-hidden">
{/* SideNavBar Component */}
<aside className="hidden md:flex flex-col h-full py-8 bg-neutral-50 dark:bg-neutral-900 border-r-0 w-64 docked left-0 z-20">
<div className="px-6 mb-10">
<h2 className="font-sans uppercase tracking-widest text-xs font-bold text-black dark:text-white">FACULTY</h2>
<p className="text-[10px] text-neutral-500 font-bold uppercase tracking-widest mt-1">Fee Department</p>
</div>
<nav className="flex-1 space-y-1">
{/* Dashboard Active */}
<a className="flex items-center px-6 py-3 space-x-3 bg-black text-white dark:bg-white dark:text-black transition-transform translate-x-1" href="#">
<span className="material-symbols-outlined text-sm" data-icon="dashboard">dashboard</span>
<span className="font-sans uppercase tracking-widest text-xs font-bold">Dashboard</span>
</a>
<a className="flex items-center px-6 py-3 space-x-3 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors" href="#">
<span className="material-symbols-outlined text-sm" data-icon="payments">payments</span>
<span className="font-sans uppercase tracking-widest text-xs font-bold">Fee Records</span>
</a>
<a className="flex items-center px-6 py-3 space-x-3 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors" href="#">
<span className="material-symbols-outlined text-sm" data-icon="receipt_long">receipt_long</span>
<span className="font-sans uppercase tracking-widest text-xs font-bold">Payments</span>
</a>
<a className="flex items-center px-6 py-3 space-x-3 text-neutral-600 dark:text-neutral-400 hover:bg-neutral-200 dark:hover:bg-neutral-700 transition-colors" href="#">
<span className="material-symbols-outlined text-sm" data-icon="analytics">analytics</span>
<span className="font-sans uppercase tracking-widest text-xs font-bold">Fee Reports</span>
</a>
</nav>
<div className="px-6 mt-auto border-t border-neutral-200 pt-6">
<div className="flex items-center space-x-3">
<div className="w-8 h-8 bg-neutral-300 flex items-center justify-center">
<span className="material-symbols-outlined text-neutral-600" data-icon="person">person</span>
</div>
<div>
<p className="text-[10px] font-bold uppercase tracking-tighter">John Doe</p>
<p className="text-[9px] text-neutral-500 uppercase">Fee Faculty</p>
</div>
</div>
</div>
</aside>
{/* Main Content Area */}
<div className="flex-1 flex flex-col min-w-0 overflow-hidden">
{/* TopNavBar Component */}
<header className="flex justify-between items-center w-full px-6 h-16 bg-white dark:bg-neutral-900 docked full-width top-0 border-b-0 z-10">
<div className="flex items-center space-x-8">
<div className="text-xl font-black text-black dark:text-white tracking-tighter font-sans">CMS</div>
<div className="relative hidden sm:block">
<span className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
<span className="material-symbols-outlined text-neutral-400 text-sm" data-icon="search">search</span>
</span>
<input className="pl-10 pr-4 py-1.5 bg-surface-container-low border border-outline-variant text-sm focus:border-primary focus:ring-0 w-64" placeholder="Search records..." type="text"/>
</div>
</div>
<div className="flex items-center space-x-6">
<nav className="hidden lg:flex space-x-6">
<a className="text-black dark:text-white font-bold border-b-2 border-black dark:border-white py-5 text-sm tracking-tight" href="#">Overview</a>
<a className="text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors py-5 text-sm tracking-tight" href="#">Audit Trail</a>
<a className="text-neutral-500 dark:text-neutral-400 hover:bg-neutral-100 dark:hover:bg-neutral-800 transition-colors py-5 text-sm tracking-tight" href="#">Settings</a>
</nav>
<div className="flex items-center space-x-4">
<span className="material-symbols-outlined text-neutral-600 cursor-pointer" data-icon="notifications">notifications</span>
<div className="flex items-center space-x-2 border-l border-neutral-200 pl-4">
<span className="material-symbols-outlined text-neutral-800" data-icon="account_circle">account_circle</span>
<span className="text-xs font-bold uppercase tracking-tight">Logout</span>
</div>
</div>
</div>
</header>
{/* Dashboard Content */}
<main className="flex-1 overflow-y-auto bg-surface p-8">
<div className="max-w-7xl mx-auto space-y-8">
{/* Header Section */}
<div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
<div>
<p className="text-label-sm uppercase tracking-[0.2em] text-on-surface-variant font-bold mb-1">Structural Overview</p>
<h1 className="text-headline-lg font-black tracking-tighter text-primary">Fee Management Dashboard</h1>
</div>
<button className="bg-primary text-on-primary px-6 py-3 flex items-center space-x-2 font-bold uppercase text-xs tracking-widest hover:opacity-90 active:scale-95 transition-all">
<span className="material-symbols-outlined text-sm" data-icon="add">add</span>
<span>Add New Fee Record</span>
</button>
</div>
{/* Bento Grid Stats */}
<div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
{/* Total Collected */}
<div className="bg-surface-container-lowest border border-outline-variant p-6 flex flex-col justify-between aspect-video md:aspect-auto h-40">
<div className="flex justify-between items-start">
<span className="material-symbols-outlined text-primary" data-icon="account_balance_wallet">account_balance_wallet</span>
<span className="text-[10px] font-bold uppercase text-outline tracking-widest">MTD TOTAL</span>
</div>
<div>
<div className="text-3xl font-black tracking-tighter">$42,850</div>
<p className="text-[10px] text-on-surface-variant font-medium mt-1 uppercase">Total Fees Collected</p>
</div>
</div>
{/* Pending */}
<div className="bg-surface-container-lowest border border-outline-variant p-6 flex flex-col justify-between h-40">
<div className="flex justify-between items-start">
<span className="material-symbols-outlined text-error" data-icon="pending_actions">pending_actions</span>
<div className="px-2 py-0.5 bg-error-container text-on-error-container text-[8px] font-black uppercase tracking-widest">Urgent</div>
</div>
<div>
<div className="text-3xl font-black tracking-tighter">18</div>
<p className="text-[10px] text-on-surface-variant font-medium mt-1 uppercase">Pending Payments</p>
</div>
</div>
{/* Recently Added */}
<div className="bg-surface-container-lowest border border-outline-variant p-6 flex flex-col justify-between h-40">
<div className="flex justify-between items-start">
<span className="material-symbols-outlined text-primary" data-icon="history">history</span>
<span className="text-[10px] font-bold uppercase text-outline tracking-widest">Last 24h</span>
</div>
<div>
<div className="text-3xl font-black tracking-tighter">124</div>
<p className="text-[10px] text-on-surface-variant font-medium mt-1 uppercase">Recently Added Records</p>
</div>
</div>
{/* Quick Summary Chart Placeholder */}
<div className="md:col-span-3 lg:col-span-1 bg-inverse-surface text-inverse-on-surface p-6 flex flex-col justify-between h-40 relative overflow-hidden">
<div className="relative z-10">
<div className="text-xs font-bold uppercase tracking-widest mb-1">Collection Efficiency</div>
<div className="text-2xl font-black">94.2%</div>
</div>
<div className="flex items-end space-x-1 h-12 relative z-10">
<div className="w-full bg-white opacity-20 h-4"></div>
<div className="w-full bg-white opacity-40 h-8"></div>
<div className="w-full bg-white opacity-60 h-6"></div>
<div className="w-full bg-white opacity-80 h-10"></div>
<div className="w-full bg-white h-12"></div>
</div>
{/* Structural Abstract Decoration */}
<div className="absolute -right-4 -bottom-4 w-24 h-24 border-t border-l border-white/10"></div>
</div>
</div>
{/* Main Workspace: Recent Transactions Table */}
<div className="bg-surface-container-lowest border border-outline-variant">
<div className="px-6 py-4 border-b border-outline-variant flex justify-between items-center bg-surface-container-low">
<div className="flex items-center space-x-2">
<span className="material-symbols-outlined text-sm" data-icon="list_alt">list_alt</span>
<h3 className="text-xs font-bold uppercase tracking-[0.15em]">Recent Transactions</h3>
</div>
<div className="flex items-center space-x-4">
<span className="text-[10px] font-bold text-outline uppercase tracking-widest">Filter By:</span>
<select className="text-[10px] font-bold bg-transparent border-none p-0 focus:ring-0 uppercase tracking-widest">
<option>All Methods</option>
<option>Bank Transfer</option>
<option>Cash</option>
</select>
</div>
</div>
<div className="overflow-x-auto">
<table className="w-full text-left border-collapse">
<thead className="bg-surface-container-low">
<tr>
<th className="px-6 py-3 text-[10px] font-black uppercase tracking-widest text-on-surface-variant border-b border-outline-variant">ID Reference</th>
<th className="px-6 py-3 text-[10px] font-black uppercase tracking-widest text-on-surface-variant border-b border-outline-variant">Payer Entity</th>
<th className="px-6 py-3 text-[10px] font-black uppercase tracking-widest text-on-surface-variant border-b border-outline-variant">Amount</th>
<th className="px-6 py-3 text-[10px] font-black uppercase tracking-widest text-on-surface-variant border-b border-outline-variant">Date</th>
<th className="px-6 py-3 text-[10px] font-black uppercase tracking-widest text-on-surface-variant border-b border-outline-variant">Status</th>
<th className="px-6 py-3 text-[10px] font-black uppercase tracking-widest text-on-surface-variant border-b border-outline-variant text-right">Actions</th>
</tr>
</thead>
<tbody className="divide-y divide-outline-variant/30">
{/* Row 1 */}
<tr className="hover:bg-surface-container transition-colors group">
<td className="px-6 py-4 text-xs font-mono font-bold tracking-tight">#FEE-8829-01</td>
<td className="px-6 py-4">
<div className="text-xs font-bold uppercase tracking-tighter">Academic Year 2024 - Q3</div>
<div className="text-[10px] text-on-surface-variant">Standard Ledger Entry</div>
</td>
<td className="px-6 py-4 text-xs font-black">$2,400.00</td>
<td className="px-6 py-4 text-xs text-on-surface-variant">Oct 24, 2023</td>
<td className="px-6 py-4">
<span className="inline-block px-2 py-0.5 border border-primary text-[8px] font-black uppercase tracking-widest">Verified</span>
</td>
<td className="px-6 py-4 text-right">
<div className="flex justify-end space-x-2">
<button className="px-3 py-1.5 border border-outline-variant text-[9px] font-bold uppercase hover:bg-black hover:text-white transition-all">Details</button>
<button className="px-3 py-1.5 bg-black text-white text-[9px] font-bold uppercase hover:bg-neutral-800 transition-all">Edit</button>
</div>
</td>
</tr>
{/* Row 2 */}
<tr className="hover:bg-surface-container transition-colors group">
<td className="px-6 py-4 text-xs font-mono font-bold tracking-tight">#FEE-8829-02</td>
<td className="px-6 py-4">
<div className="text-xs font-bold uppercase tracking-tighter">Special Lab Assessment Fee</div>
<div className="text-[10px] text-on-surface-variant">Technical Department</div>
</td>
<td className="px-6 py-4 text-xs font-black">$450.00</td>
<td className="px-6 py-4 text-xs text-on-surface-variant">Oct 23, 2023</td>
<td className="px-6 py-4">
<span className="inline-block px-2 py-0.5 border border-outline-variant text-[8px] font-black uppercase tracking-widest text-outline">Processing</span>
</td>
<td className="px-6 py-4 text-right">
<div className="flex justify-end space-x-2">
<button className="px-3 py-1.5 border border-outline-variant text-[9px] font-bold uppercase hover:bg-black hover:text-white transition-all">Details</button>
<button className="px-3 py-1.5 bg-black text-white text-[9px] font-bold uppercase hover:bg-neutral-800 transition-all">Edit</button>
</div>
</td>
</tr>
{/* Row 3 */}
<tr className="hover:bg-surface-container transition-colors group">
<td className="px-6 py-4 text-xs font-mono font-bold tracking-tight">#FEE-8828-94</td>
<td className="px-6 py-4">
<div className="text-xs font-bold uppercase tracking-tighter">Library Late Fine Collective</div>
<div className="text-[10px] text-on-surface-variant">Internal Resource Dept</div>
</td>
<td className="px-6 py-4 text-xs font-black">$85.50</td>
<td className="px-6 py-4 text-xs text-on-surface-variant">Oct 22, 2023</td>
<td className="px-6 py-4">
<span className="inline-block px-2 py-0.5 border border-primary text-[8px] font-black uppercase tracking-widest">Verified</span>
</td>
<td className="px-6 py-4 text-right">
<div className="flex justify-end space-x-2">
<button className="px-3 py-1.5 border border-outline-variant text-[9px] font-bold uppercase hover:bg-black hover:text-white transition-all">Details</button>
<button className="px-3 py-1.5 bg-black text-white text-[9px] font-bold uppercase hover:bg-neutral-800 transition-all">Edit</button>
</div>
</td>
</tr>
{/* Row 4 */}
<tr className="hover:bg-surface-container transition-colors group">
<td className="px-6 py-4 text-xs font-mono font-bold tracking-tight">#FEE-8828-93</td>
<td className="px-6 py-4">
<div className="text-xs font-bold uppercase tracking-tighter">Sports &amp; Infrastructure Fund</div>
<div className="text-[10px] text-on-surface-variant">External Facility Grant</div>
</td>
<td className="px-6 py-4 text-xs font-black">$1,100.00</td>
<td className="px-6 py-4 text-xs text-on-surface-variant">Oct 22, 2023</td>
<td className="px-6 py-4">
<span className="inline-block px-2 py-0.5 border border-error text-error text-[8px] font-black uppercase tracking-widest">Bounced</span>
</td>
<td className="px-6 py-4 text-right">
<div className="flex justify-end space-x-2">
<button className="px-3 py-1.5 border border-outline-variant text-[9px] font-bold uppercase hover:bg-black hover:text-white transition-all">Details</button>
<button className="px-3 py-1.5 bg-black text-white text-[9px] font-bold uppercase hover:bg-neutral-800 transition-all">Edit</button>
</div>
</td>
</tr>
</tbody>
</table>
</div>
<div className="px-6 py-4 bg-surface-container-low flex justify-between items-center border-t border-outline-variant">
<p className="text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">Showing 4 of 1,248 Transactions</p>
<div className="flex space-x-1">
<button className="w-8 h-8 flex items-center justify-center border border-outline-variant text-primary hover:bg-surface-container-highest">
<span className="material-symbols-outlined text-sm" data-icon="chevron_left">chevron_left</span>
</button>
<button className="w-8 h-8 flex items-center justify-center border border-primary bg-primary text-on-primary text-[10px] font-bold">1</button>
<button className="w-8 h-8 flex items-center justify-center border border-outline-variant text-primary hover:bg-surface-container-highest text-[10px] font-bold">2</button>
<button className="w-8 h-8 flex items-center justify-center border border-outline-variant text-primary hover:bg-surface-container-highest text-[10px] font-bold">3</button>
<button className="w-8 h-8 flex items-center justify-center border border-outline-variant text-primary hover:bg-surface-container-highest">
<span className="material-symbols-outlined text-sm" data-icon="chevron_right">chevron_right</span>
</button>
</div>
</div>
</div>
{/* Secondary Section: Department Insights */}
<div className="grid grid-cols-1 md:grid-cols-2 gap-8">
<div className="space-y-4">
<h3 className="text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2">
<span className="w-2 h-2 bg-primary"></span>
                                Distribution Analysis
                            </h3>
<div className="bg-surface-container-low border border-outline-variant p-8 relative">
<div className="space-y-6">
<div>
<div className="flex justify-between text-[10px] font-bold uppercase mb-2">
<span>Tuition Fees</span>
<span>75%</span>
</div>
<div className="w-full bg-surface-container-highest h-1">
<div className="bg-primary h-1" style={{"width":"75%"}}></div>
</div>
</div>
<div>
<div className="flex justify-between text-[10px] font-bold uppercase mb-2">
<span>Examination Fees</span>
<span>15%</span>
</div>
<div className="w-full bg-surface-container-highest h-1">
<div className="bg-primary h-1" style={{"width":"15%"}}></div>
</div>
</div>
<div>
<div className="flex justify-between text-[10px] font-bold uppercase mb-2">
<span>Misc/Activity</span>
<span>10%</span>
</div>
<div className="w-full bg-surface-container-highest h-1">
<div className="bg-primary h-1" style={{"width":"10%"}}></div>
</div>
</div>
</div>
</div>
</div>
<div className="space-y-4">
<h3 className="text-xs font-black uppercase tracking-[0.2em] flex items-center gap-2">
<span className="w-2 h-2 bg-primary"></span>
                                System Health
                            </h3>
<div className="bg-white border border-outline-variant p-6 flex items-start space-x-6">
<div className="flex-shrink-0 w-16 h-16 bg-surface-container-low border border-outline-variant flex items-center justify-center">
<span className="material-symbols-outlined text-3xl text-primary" data-icon="verified_user">verified_user</span>
</div>
<div className="flex-1">
<p className="text-xs font-black uppercase tracking-tight mb-1">Ledger Integrity Check</p>
<p className="text-[10px] text-on-surface-variant leading-relaxed">
                                        Last automated synchronization successful at 04:00 AM UTC. 
                                        All current entries match the primary database architecture. 
                                        No discrepancies detected in the last 72-hour cycle.
                                    </p>
<button className="mt-4 text-[9px] font-black uppercase tracking-widest border-b-2 border-primary pb-0.5">Run Manual Audit</button>
</div>
</div>
</div>
</div>
</div>
</main>
</div>
</div>

    </div>
  );
}
