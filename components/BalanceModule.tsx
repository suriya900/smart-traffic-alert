
import React from 'react';
import { RouteSegment } from '../types';

interface Props {
  delayMultiplier: number;
  segments: RouteSegment[];
}

const BalanceModule: React.FC<Props> = ({ delayMultiplier, segments }) => {
  const isThresholdBroken = delayMultiplier > 1.25;

  return (
    <div className="animate-in fade-in slide-in-from-right-10 duration-700 space-y-8">
      <div className="bg-slate-900 border border-white/5 p-10 rounded-[3rem] shadow-2xl relative overflow-hidden">
        {/* Decorative Background Icon */}
        <i className="fas fa-scale-balanced absolute -top-10 -right-10 text-[200px] text-white/5 pointer-events-none"></i>
        
        <div className="relative z-10 flex flex-col lg:flex-row gap-12">
          <div className="flex-1 space-y-6">
            <h2 className="text-5xl font-black text-white italic tracking-tighter">Traffic <span className="text-blue-500">Equilibrium</span></h2>
            <p className="text-slate-400 text-xl leading-relaxed">
              Real-time balance check between Typical Commute Time and Current Congestion Levels. 
              The alert triggers when the scale tips past 25%.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-6">
              <div className="bg-slate-950 p-6 rounded-3xl border border-white/5">
                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Commute Baseline</div>
                <div className="text-3xl font-bold text-white">35 Mins</div>
              </div>
              <div className={`bg-slate-950 p-6 rounded-3xl border border-white/5 transition-all ${isThresholdBroken ? 'border-red-500/50' : ''}`}>
                <div className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-1">Current Estimate</div>
                <div className={`text-3xl font-bold ${isThresholdBroken ? 'text-red-500' : 'text-blue-400'}`}>
                  {Math.round(35 * delayMultiplier)} Mins
                </div>
              </div>
            </div>
          </div>

          <div className="flex-1 flex flex-col items-center justify-center p-10 bg-slate-950/50 rounded-[3rem] border border-white/10">
            <div className="w-full max-w-sm space-y-8">
              <div className="flex justify-between items-end mb-2">
                <span className="text-xs font-bold text-slate-500">STABLE</span>
                <span className="text-xs font-bold text-red-500">25% ALERT</span>
              </div>
              <div className="h-4 w-full bg-slate-900 rounded-full border border-white/5 overflow-hidden">
                <div 
                  className={`h-full transition-all duration-1000 ${isThresholdBroken ? 'bg-gradient-to-r from-red-600 to-orange-500' : 'bg-gradient-to-r from-blue-600 to-cyan-400'}`}
                  style={{ width: `${Math.min(((delayMultiplier - 1) / 0.5) * 100, 100)}%` }}
                ></div>
              </div>
              <div className="text-center">
                <div className={`text-5xl font-black italic tracking-tighter mb-2 ${isThresholdBroken ? 'text-red-500' : 'text-white'}`}>
                  {Math.round((delayMultiplier - 1) * 100)}%
                </div>
                <div className="text-xs font-black text-slate-500 uppercase tracking-[0.2em]">Delay Deviation</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {[
          { title: "Flow Efficiency", val: isThresholdBroken ? "64%" : "98%", icon: "fa-water", color: "text-cyan-400" },
          { title: "Saved Time", val: isThresholdBroken ? "0m" : "12m", icon: "fa-clock", color: "text-green-400" },
          { title: "Balance Status", val: isThresholdBroken ? "UNBALANCED" : "STABLE", icon: "fa-check-double", color: isThresholdBroken ? "text-red-500" : "text-blue-500" }
        ].map((stat, i) => (
          <div key={i} className="bg-slate-900 p-8 rounded-[2rem] border border-white/5 flex items-center gap-6">
            <div className={`w-14 h-14 bg-slate-950 rounded-2xl flex items-center justify-center text-xl ${stat.color}`}>
              <i className={`fas ${stat.icon}`}></i>
            </div>
            <div>
              <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{stat.title}</div>
              <div className="text-2xl font-bold text-white">{stat.val}</div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default BalanceModule;
