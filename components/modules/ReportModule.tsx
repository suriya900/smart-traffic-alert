
import React, { useState } from 'react';
import { ReportType, UserReport, TrafficLevel } from '../../types';
import { REPORT_ICONS, LOCATIONS } from '../../constants';

interface Props {
  reports: UserReport[];
  onAddReport: (report: Omit<UserReport, 'id' | 'timestamp' | 'status'>) => void;
}

const ReportModule: React.FC<Props> = ({ reports, onAddReport }) => {
  const [selectedType, setSelectedType] = useState<ReportType>(ReportType.TRAFFIC_JAM);
  const [locationName, setLocationName] = useState('Karamadai');
  const [desc, setDesc] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const loc = LOCATIONS.find(l => l.name === locationName) || LOCATIONS[0];
    onAddReport({
      type: selectedType,
      location: { ...loc },
      description: desc || `Reported ${selectedType.toLowerCase().replace('_', ' ')} near ${locationName}`,
      reporter: 'Surya'
    });
    setDesc('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 animate-in fade-in slide-in-from-bottom-6 duration-700">
      <div className="bg-slate-900 border border-white/5 p-8 rounded-[3rem] shadow-2xl space-y-8">
        <h3 className="text-2xl font-black italic text-white flex items-center gap-3">
          <i className="fas fa-paper-plane text-blue-500"></i> Submit Incident
        </h3>
        
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="grid grid-cols-2 gap-4">
            {Object.values(ReportType).map(type => (
              <button
                key={type}
                type="button"
                onClick={() => setSelectedType(type)}
                className={`p-6 rounded-[2rem] border transition-all flex flex-col items-center gap-3 group ${
                  selectedType === type ? 'bg-blue-600 border-blue-400 shadow-xl' : 'bg-slate-950 border-white/5 hover:border-blue-500/30'
                }`}
              >
                <i className={`fas ${REPORT_ICONS[type]} text-2xl ${selectedType === type ? 'text-white' : 'text-slate-500 group-hover:text-blue-400'}`}></i>
                <span className="text-[10px] font-black uppercase tracking-widest">{type.replace('_', ' ')}</span>
              </button>
            ))}
          </div>

          <div className="space-y-4">
            <div>
              <select 
                value={locationName}
                onChange={(e) => setLocationName(e.target.value)}
                className="w-full bg-slate-950 border border-white/10 rounded-2xl px-6 py-5 text-white font-bold outline-none focus:ring-2 focus:ring-blue-600 appearance-none"
              >
                {LOCATIONS.map(l => <option key={l.name} value={l.name}>LOCATION: {l.name.toUpperCase()}</option>)}
              </select>
            </div>
            <div>
              <textarea 
                value={desc}
                onChange={(e) => setDesc(e.target.value)}
                placeholder="INCIDENT DESCRIPTION: Briefly describe the situation (Optional)..."
                className="w-full bg-slate-950 border border-white/10 rounded-2xl px-6 py-5 text-white font-medium outline-none focus:ring-2 focus:ring-blue-600 min-h-[140px] resize-none placeholder:text-slate-600 placeholder:font-black placeholder:uppercase placeholder:text-[10px]"
              />
            </div>
          </div>

          <button type="submit" className="w-full py-5 bg-white text-slate-950 font-black rounded-3xl hover:bg-blue-50 transition-all shadow-xl active:scale-95 text-sm uppercase tracking-widest">
            Dispatch Report
          </button>
        </form>
      </div>

      <div className="space-y-6">
        <h3 className="text-xl font-bold text-slate-500 uppercase tracking-widest flex items-center gap-3">
          <i className="fas fa-clock-rotate-left"></i> Live Feed
        </h3>
        <div className="space-y-4 max-h-[600px] overflow-y-auto pr-2 custom-scrollbar">
          {reports
            .filter(r => r && r.type && r.location)
            .map((r, i) => (
            <div key={r.id} className="bg-slate-900 border border-white/5 p-6 rounded-[2rem] flex items-center gap-6 animate-in slide-in-from-right-4 duration-300">
               <div className={`w-14 h-14 rounded-2xl flex items-center justify-center text-xl ${r.type === ReportType.ACCIDENT ? 'bg-red-600/20 text-red-500' : 'bg-blue-600/20 text-blue-400'}`}>
                 <i className={`fas ${REPORT_ICONS[r.type] ?? 'fa-alert'}`}></i>
               </div>
               <div className="flex-1">
                 <div className="flex justify-between items-center mb-1">
                    <span className="text-[10px] font-black text-slate-500 uppercase tracking-widest">{r.location?.name ?? 'Unknown Location'}</span>
                    <span className={`text-[8px] font-bold px-2 py-0.5 rounded-full uppercase ${r.status === 'pending' ? 'bg-yellow-500/10 text-yellow-500' : 'bg-green-500/10 text-green-500'}`}>
                      {r.status ?? 'pending'}
                    </span>
                 </div>
                 <p className="text-sm font-bold text-white leading-tight">{r.description ?? 'No description provided'}</p>
                 <span className="text-[10px] text-slate-600 font-medium mt-1 block">Network Segment Node: {r.id?.substr(0,4)?.toUpperCase() ?? 'XXXX'}</span>
               </div>
            </div>
          ))}
          {reports.filter(r => r && r.type && r.location).length === 0 && (
            <div className="h-64 flex flex-col items-center justify-center text-slate-600 opacity-30 italic">
               <i className="fas fa-database text-4xl mb-4"></i>
               No reports in the database.
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default ReportModule;
