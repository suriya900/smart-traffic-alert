
import React from 'react';
import { RouteSegment } from '../../types';

interface Props {
  delayMultiplier: number;
  segments: RouteSegment[];
}

const AlertEngineModule: React.FC<Props> = ({ delayMultiplier, segments }) => {
  const isThresholdBroken = delayMultiplier > 1.25;

  return (
    <div className="space-y-10 animate-in fade-in slide-in-from-right-10 duration-700">
      <div className="bg-slate-900 border border-white/5 p-16 rounded-[4rem] shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-96 h-96 bg-blue-600/5 blur-[100px] rounded-full"></div>
        
        <div className="relative z-10 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div className="space-y-8">
            <div className="inline-flex items-center gap-3 px-4 py-2 bg-blue-500/10 border border-blue-500/20 rounded-full text-blue-400 text-xs font-black uppercase tracking-widest">
               <span className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></span>
               Core Intelligence Logic
            </div>
            <h3 className="text-6xl font-black text-white italic tracking-tighter leading-tight">The <span className="text-blue-500">25% Threshold</span> Rule.</h3>
            <p className="text-xl text-slate-400 leading-relaxed font-medium">
              We don't bother you for minor delays. Only when traffic increases by more than 25% of your usual commute time do we trigger the 10-minute early warning.
            </p>
            
            <div className="grid grid-cols-2 gap-6">
              <div className="bg-slate-950 p-8 rounded-3xl border border-white/5">
                 <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Baseline</div>
                 <div className="text-4xl font-black text-white">45m</div>
              </div>
              <div className={`bg-slate-950 p-8 rounded-3xl border transition-all duration-500 ${isThresholdBroken ? 'border-red-500/40 shadow-[0_0_30px_rgba(239,68,68,0.1)]' : 'border-white/5'}`}>
                 <div className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-1">Current</div>
                 <div className={`text-4xl font-black ${isThresholdBroken ? 'text-red-500' : 'text-blue-400'}`}>
                   {Math.round(45 * delayMultiplier)}m
                 </div>
              </div>
            </div>
          </div>

          <div className="flex flex-col items-center justify-center p-12 bg-slate-950/50 rounded-[4rem] border border-white/5 space-y-10">
             <div className="w-full space-y-4">
                <div className="flex justify-between items-end">
                   <span className="text-[10px] font-black text-slate-500 uppercase">Stability Index</span>
                   <span className={`text-[10px] font-black uppercase ${isThresholdBroken ? 'text-red-500' : 'text-blue-500'}`}>
                     {isThresholdBroken ? 'CRITICAL BREACH' : 'STABLE STATE'}
                   </span>
                </div>
                <div className="h-4 w-full bg-slate-900 rounded-full overflow-hidden border border-white/5">
                   <div 
                     className={`h-full transition-all duration-1000 ${isThresholdBroken ? 'bg-red-600' : 'bg-blue-600'}`}
                     style={{ width: `${Math.min(((delayMultiplier - 1) / 0.5) * 100, 100)}%` }}
                   ></div>
                </div>
             </div>
             
             <div className="text-center">
                <div className={`text-8xl font-black italic tracking-tighter mb-2 transition-colors duration-500 ${isThresholdBroken ? 'text-red-500' : 'text-white'}`}>
                  {Math.round((delayMultiplier - 1) * 100)}%
                </div>
                <div className="text-xs font-black text-slate-500 uppercase tracking-[0.3em]">Traffic Inflation</div>
             </div>

             <div className={`px-8 py-3 rounded-2xl text-[10px] font-black uppercase tracking-widest transition-all ${isThresholdBroken ? 'bg-red-600 text-white animate-bounce' : 'bg-slate-900 text-slate-500 opacity-50'}`}>
               {isThresholdBroken ? 'TRIGGERING ALERTS' : 'MONITORING PASSIVELY'}
             </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AlertEngineModule;
