
import React from 'react';
import { UserProfile } from '../../types';

interface Props {
  onTrigger: () => void;
  profile: UserProfile;
}

const SOSModule: React.FC<Props> = ({ onTrigger, profile }) => {
  return (
    <div className="max-w-5xl mx-auto space-y-10 animate-in fade-in duration-700">
      <div className="bg-gradient-to-br from-red-600/20 to-slate-900 border border-red-500/20 p-16 rounded-[4rem] shadow-2xl flex flex-col md:flex-row items-center gap-16">
         <div className="flex-1 space-y-8">
            <h3 className="text-6xl font-black text-white italic tracking-tighter">Emergency <span className="text-red-500">Dispatch</span></h3>
            <p className="text-xl text-slate-300 leading-relaxed">
              Instantly transmit your live GPS coordinates to your registered emergency contacts and the nearest hospital.
            </p>
            
            <div className="space-y-4">
              <h4 className="text-xs font-black text-slate-500 uppercase tracking-widest">Active Guardians</h4>
              <div className="flex gap-4">
                {profile.emergencyContacts.map(c => (
                  <div key={c.id} className="bg-slate-950/50 px-4 py-2 rounded-xl border border-white/5 flex items-center gap-3">
                     <i className="fas fa-user-shield text-red-500 text-xs"></i>
                     <span className="text-xs font-bold text-white">{c.name}</span>
                  </div>
                ))}
              </div>
            </div>

            <button 
              onClick={onTrigger}
              className="px-16 py-6 bg-red-600 hover:bg-red-700 text-white font-black text-2xl italic tracking-tighter rounded-3xl shadow-[0_20px_60px_rgba(220,38,38,0.3)] transition-all active:scale-95 uppercase"
            >
              TRIGGER SOS NOW
            </button>
         </div>

         <div className="w-full md:w-80 space-y-6">
            <div className="bg-slate-950 p-8 rounded-[3rem] border border-white/5 shadow-xl relative overflow-hidden group">
               <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-100 transition-opacity">
                 <i className="fas fa-hospital-user text-6xl text-white"></i>
               </div>
               <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-2">Nearest Hospital</div>
               <div className="text-2xl font-bold text-white mb-1">CMCH Coimbatore</div>
               <div className="text-sm text-slate-400">8.4 km • 12 mins</div>
            </div>
            
            <div className="bg-slate-950 p-8 rounded-[3rem] border border-white/5 shadow-xl space-y-4">
               <div className="flex items-center gap-3">
                  <i className="fas fa-location-arrow text-blue-500"></i>
                  <span className="text-xs font-bold text-white">Live Link Protection</span>
               </div>
               <div className="h-1 bg-slate-900 rounded-full overflow-hidden">
                  <div className="h-full bg-blue-500 w-[70%]"></div>
               </div>
               <p className="text-[10px] text-slate-500 italic leading-relaxed">Your location is continuously uploaded to the cloud for the duration of the SOS state.</p>
            </div>
         </div>
      </div>
    </div>
  );
};

export default SOSModule;
