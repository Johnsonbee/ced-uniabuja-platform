import React from 'react'
import { Link } from 'react-router-dom'
import { ShieldAlert, Users, Database, Server, ArrowLeft, Mail } from 'lucide-react'
import { Logo } from '@/components/ui/Logo'

export function SystemNoticePage() {
  return (
    <div className="min-h-screen bg-slate-950 text-slate-150 flex items-center justify-center p-4 relative overflow-hidden font-sans select-none">
      {/* Background radial glow effects */}
      <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-emerald-900/15 rounded-full filter blur-[120px] animate-pulse-slow pointer-events-none" style={{ animationDuration: '8s' }} />
      <div className="absolute bottom-1/4 right-1/4 w-96 h-96 bg-amber-900/15 rounded-full filter blur-[120px] pointer-events-none" style={{ animationDuration: '12s' }} />
      
      {/* Mesh Grid Overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:3rem_3rem] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_50%,#000_70%,transparent_100%)] pointer-events-none" />

      <div className="w-full max-w-xl relative z-10 animate-fade-in">
        {/* Header Branding */}
        <div className="text-center mb-8 flex flex-col items-center">
          <div className="p-3 bg-slate-900/80 rounded-2xl border border-slate-800/60 shadow-xl mb-4 flex items-center justify-center">
            <Logo size="md" className="brightness-125" />
          </div>
          <h2 className="text-xs font-semibold tracking-widest text-emerald-500 uppercase">CED UniAbuja</h2>
          <p className="text-[11px] text-slate-500 mt-1 uppercase tracking-wider">Centre for Entrepreneurship Development</p>
        </div>

        {/* System Notice Card */}
        <div className="bg-slate-900/50 backdrop-blur-xl border border-slate-800/80 rounded-2xl p-6 md:p-8 shadow-2xl relative overflow-hidden">
          {/* Top colored highlight line */}
          <div className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-transparent via-amber-500/40 to-transparent" />
          
          {/* Status Badge */}
          <div className="flex justify-center mb-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-400 text-xs font-medium tracking-wide uppercase shadow-sm">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-amber-500"></span>
              </span>
              Sandbox Phase Concluded
            </div>
          </div>

          <h1 className="text-2xl md:text-3xl font-extrabold text-center tracking-tight text-white mb-6">
            System Notice
          </h1>

          {/* Metric Block */}
          <div className="grid grid-cols-3 gap-3 mb-6">
            <div className="bg-slate-950/60 border border-slate-800/40 rounded-xl p-3 text-center transition-all hover:border-slate-700/50">
              <Users className="w-5 h-5 text-emerald-400 mx-auto mb-1.5" />
              <div className="text-lg font-bold text-white tracking-tight">80</div>
              <div className="text-[9px] text-slate-400 uppercase tracking-widest font-semibold">Active Profiles</div>
            </div>
            
            <div className="bg-slate-950/60 border border-slate-800/40 rounded-xl p-3 text-center transition-all hover:border-slate-700/50">
              <Database className="w-5 h-5 text-amber-500 mx-auto mb-1.5" />
              <div className="text-lg font-bold text-white tracking-tight">Paused</div>
              <div className="text-[9px] text-slate-400 uppercase tracking-widest font-semibold">Sync Status</div>
            </div>

            <div className="bg-slate-950/60 border border-slate-800/40 rounded-xl p-3 text-center transition-all hover:border-slate-700/50">
              <Server className="w-5 h-5 text-blue-400 mx-auto mb-1.5" />
              <div className="text-lg font-bold text-white tracking-tight">Pending</div>
              <div className="text-[9px] text-slate-400 uppercase tracking-widest font-semibold">Allocations</div>
            </div>
          </div>

          {/* Core Notice Message */}
          <div className="bg-slate-950/50 border border-slate-900/60 rounded-xl p-5 md:p-6 mb-8 text-slate-300 leading-relaxed text-sm shadow-inner text-center md:text-left">
            <p className="font-semibold text-white text-base mb-3 flex items-center justify-center md:justify-start gap-2">
              <ShieldAlert className="w-5 h-5 text-amber-500 flex-shrink-0" />
              Phase 1 Sandbox Concluded.
            </p>
            <p className="text-slate-300 text-sm leading-relaxed mb-4">
              The initial infrastructure testing phase has completed successfully with 80 active profiles recorded. 
              Database synchronization and course registrations are currently paused pending administrative licensing, 
              core institutional funding, and production server allocation.
            </p>
            <p className="text-slate-400 font-medium text-xs border-t border-slate-800/60 pt-3 text-center md:text-left">
              Please contact the center administration for further updates.
            </p>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row gap-3">
            <Link
              to="/"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl border border-slate-800 bg-slate-950/30 text-slate-300 hover:text-white hover:bg-slate-900 hover:border-slate-700 transition-all font-medium text-sm shadow-sm"
            >
              <ArrowLeft className="w-4 h-4" />
              Back to Homepage
            </Link>
            
            <a
              href="mailto:ced@uniabuja.edu.ng"
              className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-sm transition-all shadow-md shadow-emerald-950/40 hover:shadow-emerald-950/60"
            >
              <Mail className="w-4 h-4" />
              Contact CED Admin
            </a>
          </div>
        </div>

        {/* Footer Branding details */}
        <p className="text-center text-[10px] text-slate-650 mt-8 uppercase tracking-widest">
          © {new Date().getFullYear()} Centre for Entrepreneurship Development, University of Abuja.
        </p>
      </div>
    </div>
  )
}
