
import React, { useMemo } from 'react';
import { UserReport, ReportType } from '../../types';

interface Props {
  reports: UserReport[];
  triggerAlert: (msg: string) => void;
}

const AccidentModule: React.FC<Props> = ({ reports, triggerAlert }) => {
  const accidents = useMemo(() => 
    reports.filter(r => r.type === ReportType.ACCIDENT).sort((a, b) => b.timestamp - a.timestamp),
  [reports]);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 animate-in fade-in duration-700">
       <div className="bg-slate-900 border border-white/5 p-12 rounded-[4rem] shadow-2xl relative overflow-hidden flex flex-col items-center justify-center text-center space-y-8">
          <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-red-600 to-transparent"></div>
          <div className="w-32 h-32 bg-red-600/10 rounded-[3rem] flex items-center justify-center border border-red-500/30 text-red-500 text-5xl animate-pulse">
             <i className="fas fa-car-burst"></i>
          </div>
          <h3 className="text-5xl font-black text-white italic tracking-tighter leading-tight">Accident <br/><span className="text-red-600">Detector</span></h3>
          <p className="text-slate-400 text-lg font-medium leading-relaxed max-w-sm">
            Critical failures and collisions are instantly broadcast to all users within a 5km radius to ensure immediate rerouting.
          </p>
          <div className="flex gap-4">
             <div className="bg-slate-950 px-6 py-3 rounded-2xl border border-white/5">
                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Nearby Reports</div>
                <div className="text-2xl font-black text-white">{accidents.length}</div>
             </div>
             <div className="bg-slate-950 px-6 py-3 rounded-2xl border border-white/5">
                <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-1">Response Type</div>
                <div className="text-2xl font-black text-red-500">Tier 1</div>
             </div>
          </div>
       </div>

       <div className="space-y-6">
          <h3 className="text-xl font-bold text-slate-500 uppercase tracking-widest flex items-center gap-3">
             <i className="fas fa-triangle-exclamation text-red-500"></i> Critical Incidents
          </h3>
          <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
             {accidents.map((r, i) => (
                <div key={r.id} className="bg-slate-900 border border-red-500/20 p-8 rounded-[3rem] shadow-xl group hover:border-red-500/50 transition-all">
                   <div className="flex justify-between items-start mb-4">
                      <div className="px-3 py-1 bg-red-600/10 rounded-full text-[10px] font-black text-red-500 uppercase">Verified Incident</div>
                      <span className="text-[10px] font-bold text-slate-600 italic">2 mins ago</span>
                   </div>
                   <h4 className="text-2xl font-black text-white italic mb-2 tracking-tighter">{r.location.name} Intersection</h4>
                   <p className="text-slate-400 text-sm leading-relaxed mb-6 font-medium">"{r.description}"</p>
                   <div className="flex gap-3">
                      <button className="flex-1 py-3 bg-red-600 text-white rounded-2xl text-[10px] font-black uppercase tracking-widest shadow-lg shadow-red-600/20 active:scale-95 transition-all">Emergency Help</button>
                      <button className="flex-1 py-3 bg-slate-950 border border-white/5 text-slate-400 rounded-2xl text-[10px] font-black uppercase tracking-widest hover:text-white transition-all">Dismiss</button>
                   </div>
                </div>
             ))}
             {accidents.length === 0 && (
                <div className="h-64 flex flex-col items-center justify-center text-slate-600 opacity-20 italic bg-slate-900 rounded-[4rem] border border-white/5">
                   <i className="fas fa-shield-check text-4xl mb-4"></i>
                   No accidents detected on your path.
                </div>
             )}
          </div>
       </div>
    </div>
  );
};

export default AccidentModule;
