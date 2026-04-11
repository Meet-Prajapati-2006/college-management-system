import React from 'react';
import { Link } from 'react-router-dom';

export default function AccessDeniedScreen() {
  return (
    <div className="bg-background text-on-surface min-h-screen selection:bg-primary selection:text-on-primary">
      
{/* TopNavBar Suppression Check: Transactional screen - Suppress Nav Shell as per instructions */}
<main className="flex-grow flex items-center justify-center p-6 bg-surface-container-low">
<div className="relative w-full max-w-2xl">
{/* Structural Brutalism: Architectural Sectioning via Tonal Shifts */}
<div className="bg-surface-container-lowest border border-outline-variant p-12 md:p-20 flex flex-col items-center text-center shadow-[8px_8px_0px_0px_rgba(0,0,0,1)]">
{/* Iconography */}
<div className="mb-8">
<span className="material-symbols-outlined text-primary text-7xl" data-icon="lock" style={{"fontVariationSettings":"'FILL' 0"}}>
                        lock
                    </span>
</div>
{/* Content: Editorial Blueprint */}
<div className="space-y-6 max-w-md">
<h1 className="text-primary font-headline font-black text-4xl md:text-5xl tracking-tighter uppercase">
                        403 - Access Denied
                    </h1>
<div className="h-1 w-24 bg-primary mx-auto"></div>
<p className="text-on-surface-variant font-body text-lg leading-relaxed">
                        You do not have permission to access this module. Please contact the system administrator if you believe this is an error.
                    </p>
</div>
{/* RBAC Status Metadata */}
<div className="mt-10 mb-12">
<span className="font-label text-xs tracking-widest text-on-surface-variant border border-outline px-3 py-1 uppercase font-bold">
                        Security Exception: Restricted Access
                    </span>
</div>
{/* Action Button: Primary Block */}
<div className="w-full flex justify-center">
<a className="bg-primary text-on-primary font-label font-bold py-4 px-10 uppercase tracking-widest transition-all active:translate-x-1 active:translate-y-1 active:shadow-none hover:bg-on-surface hover:text-white flex items-center gap-3" href="#">
<span className="material-symbols-outlined" data-icon="dashboard">dashboard</span>
                        Go Back to Dashboard
                    </a>
</div>
</div>
{/* Background Decorative Blueprint Element (Asymmetric) */}
<div className="absolute -top-4 -left-4 w-full h-full border border-primary -z-10 opacity-10 pointer-events-none"></div>
<div className="absolute top-1/2 left-0 -translate-y-1/2 -ml-8 hidden lg:block">
<span className="font-label text-[10px] uppercase tracking-[0.5em] text-outline rotate-90 inline-block origin-left">
                    Ref_Error_Log_403_Module_Access
                </span>
</div>
</div>
</main>
{/* SideNavBar Suppression Check: Task-focused/Linear journey - Suppress SideNav */}
{/* Footer Meta-info */}
<footer className="p-6 flex justify-between items-end">
<div className="space-y-1">
<p className="font-label text-[10px] font-bold text-outline uppercase tracking-widest">System Identity</p>
<p className="font-headline font-black text-xl tracking-tighter text-primary">CMS</p>
</div>
<div className="text-right">
<p className="font-label text-[10px] text-outline uppercase tracking-widest">Session Context</p>
<p className="font-body text-xs text-on-surface-variant">Unauthorized Attempt Logged</p>
</div>
</footer>

    </div>
  );
}
