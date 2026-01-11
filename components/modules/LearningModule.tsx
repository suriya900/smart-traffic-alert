
import React from 'react';

const LearningModule: React.FC = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 animate-in slide-in-from-left-6 duration-700">
      <div className="bg-slate-900 border border-white/5 p-12 rounded-[4rem] shadow-2xl space-y-10">
        <div className="flex items-center gap-6">
           <div className="w-20 h-20 bg-blue-600/10 rounded-[2rem] flex items-center justify-center border border-blue-500/20">
              <i className="fas fa-robot text-blue-400 text-3xl"></i>
           </div>
           <div>
              <h3 className="text-3xl font-black text-white italic tracking-tighter">AI Route Optimization</h3>
              <p className="text-slate-400 font-medium">Auto-monitoring your daily routines.</p>
           </div>
        </div>

        <div className="space-y-6">
           <div className="bg-slate-950 p-8 rounded-[2.5rem] border border-white/5 flex justify-between items-center group hover:border-blue-500/30 transition-all">
              <div>
                 <div className="text-[10px] font-black text-blue-500 uppercase tracking-widest mb-1">Detected Usual Route</div>
                 <div className="text-xl font-bold text-white">Mettupalayam ➔ GPTC</div>
                 <div className="text-xs text-slate-500 mt-1">Found in 14 historical commutes this month</div>
              </div>
              <div className="w-12 h-12 bg-blue-600/10 rounded-full flex items-center justify-center text-blue-400 opacity-40 group-hover:opacity-100">
                <i className="fas fa-star"></i>
              </div>
           </div>

           <div className="bg-slate-950 p-8 rounded-[2.5rem] border border-white/5 flex justify-between items-center opacity-50 grayscale hover:grayscale-0 hover:opacity-100 transition-all">
              <div>
                 <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Potential Pattern</div>
                 <div className="text-xl font-bold text-white">GPTC ➔ Home</div>
                 <div className="text-xs text-slate-500 mt-1">Analyzing return trip timing...</div>
              </div>
              <div className="w-12 h-12 bg-slate-900 rounded-full flex items-center justify-center text-slate-600">
                <i className="fas fa-magnifying-glass-chart"></i>
              </div>
           </div>
        </div>
      </div>

      <div className="bg-slate-900 border border-white/5 p-12 rounded-[4rem] shadow-2xl flex flex-col items-center justify-center text-center space-y-8">
         <div className="relative">
            <div className="w-48 h-48 rounded-full border-8 border-slate-950 border-t-blue-500 animate-spin-slow"></div>
            <div className="absolute inset-0 flex flex-col items-center justify-center">
               <span className="text-4xl font-black text-white italic">84%</span>
               <span className="text-[9px] font-black text-slate-500 uppercase">Learning Progress</span>
            </div>
         </div>
         <div className="space-y-4 max-w-sm">
            <h4 className="text-2xl font-black text-white italic tracking-tighter">Intelligence Maturation</h4>
            <p className="text-sm text-slate-400 leading-relaxed italic">
              "System is currently collecting data on Thudiyalur intersection delays. Expected to reach full predictive accuracy in 4 more trips."
            </p>
         </div>
      </div>
      
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
        .animate-spin-slow { animation: spin-slow 8s linear infinite; }
      `}</style>
    </div>
  );
};

export default LearningModule;
