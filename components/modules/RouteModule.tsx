
import React from 'react';
import { RouteSegment, UserReport, TrafficLevel, GeoZone } from '../../types';
import TrafficMap from '../TrafficMap';

interface Props {
  segments: RouteSegment[];
  reports: UserReport[];
  geoZones?: GeoZone[];
}

const RouteModule: React.FC<Props> = ({ segments, reports, geoZones }) => {
  return (
    <div className="space-y-8 animate-in zoom-in-95 duration-700">
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        <div className="lg:col-span-3">
          <TrafficMap segments={segments} reports={reports} geoZones={geoZones} onReportClick={() => {}} />
        </div>
        
        <div className="space-y-6">
          <div className="bg-slate-900 border border-white/5 p-8 rounded-[3rem] shadow-2xl">
            <h3 className="text-xl font-black italic text-white mb-6">Route Summary</h3>
            <div className="space-y-6">
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-green-600/20 rounded-2xl flex items-center justify-center text-green-500">
                   <i className="fas fa-location-dot"></i>
                 </div>
                 <div>
                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Start</div>
                    <div className="text-sm font-bold text-white">Mettupalayam</div>
                 </div>
              </div>
              <div className="h-8 border-l-2 border-dashed border-slate-800 ml-6"></div>
              <div className="flex items-center gap-4">
                 <div className="w-12 h-12 bg-blue-600/20 rounded-2xl flex items-center justify-center text-blue-500">
                   <i className="fas fa-graduation-cap"></i>
                 </div>
                 <div>
                    <div className="text-[10px] font-black text-slate-500 uppercase tracking-widest">End</div>
                    <div className="text-sm font-bold text-white">GPTC Coimbatore</div>
                 </div>
              </div>
            </div>
            
            <div className="mt-10 pt-10 border-t border-white/5">
              <div className="flex justify-between items-center mb-4">
                <span className="text-xs font-bold text-slate-400">Total Distance</span>
                <span className="text-lg font-black text-white">44 km</span>
              </div>
              <div className="flex justify-between items-center">
                <span className="text-xs font-bold text-slate-400">Current Delay</span>
                <span className="text-lg font-black text-orange-400">+4 mins</span>
              </div>
            </div>
          </div>

          <div className="bg-blue-600 border border-blue-400 p-8 rounded-[3rem] shadow-xl text-white">
             <div className="flex items-center gap-3 mb-4">
                <i className="fas fa-bolt"></i>
                <span className="text-xs font-black uppercase tracking-widest">AI Suggestion</span>
             </div>
             <p className="text-sm font-bold italic leading-relaxed">
               "Traffic at Periyanaickenpalayam is rising. Suggesting taking the bypass through Karamadai service road to save 6 minutes."
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default RouteModule;
