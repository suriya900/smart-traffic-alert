
import React, { useMemo, useState } from 'react';
import { UserReport, RouteSegment, GeoZone, ZoneType } from '../../types';
import TrafficMap from '../TrafficMap';
import { updateReportStatus, deleteReport } from '../../services/firebaseService';

interface Props {
  reports: UserReport[];
  setReports: React.Dispatch<React.SetStateAction<UserReport[]>>;
  segments: RouteSegment[];
  geoZones: GeoZone[];
  setGeoZones: React.Dispatch<React.SetStateAction<GeoZone[]>>;
}

const AdminModule: React.FC<Props> = ({ reports, setReports, segments, geoZones, setGeoZones }) => {
  const [isDrawing, setIsDrawing] = useState(false);
  const [newZoneName, setNewZoneName] = useState('');
  const [selectedZoneType, setSelectedZoneType] = useState<ZoneType>(ZoneType.SCHOOL);

  const stats = useMemo(() => ({
    total: reports.filter(Boolean).length,
    pending: reports.filter(r => r && r.status === 'pending').length,
    zones: geoZones.length,
    critical: reports.filter(r => r && r.type === 'ACCIDENT').length
  }), [reports, geoZones]);

  const handleAction = async (id: string, action: 'approve' | 'delete') => {
    try {
      if (action === 'delete') {
        await deleteReport(id);
      } else {
        await updateReportStatus(id, 'approved');
      }
    } catch (error) {
      console.error('Action error:', error);
    }
  };

  const handleMapClick = (lat: number, lng: number) => {
    if (!isDrawing) return;
    const newZone: GeoZone = {
      id: Math.random().toString(36).substr(2, 9),
      name: newZoneName || `Zone ${geoZones.length + 1}`,
      type: selectedZoneType,
      center: { x: 0, y: 0, lat, lng },
      radius: 50,
      rules: {
        fasterAlerts: true,
        highPriority: selectedZoneType === ZoneType.HOSPITAL,
        instantSOS: selectedZoneType === ZoneType.DANGER
      }
    };
    setGeoZones(prev => [...prev, newZone]);
    setIsDrawing(false);
    setNewZoneName('');
  };

  const deleteZone = (id: string) => setGeoZones(prev => prev.filter(z => z.id !== id));

  const toggleZoneRule = (zoneId: string, ruleKey: keyof GeoZone['rules']) => {
    setGeoZones(prev => prev.map(z => z.id === zoneId ? {
      ...z,
      rules: { ...z.rules, [ruleKey]: !z.rules[ruleKey] }
    } : z));
  };

  return (
    <div className="h-full flex flex-col gap-8 animate-in fade-in duration-700">
      {/* Metric Bar */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
        {[
          { label: "Active Nodes", val: stats.total, icon: "fa-database", color: "text-purple-400" },
          { label: "Pending Approvals", val: stats.pending, icon: "fa-hourglass-start", color: "text-yellow-400" },
          { label: "Geo-Fence Zones", val: stats.zones, icon: "fa-earth-asia", color: "text-blue-400" },
          { label: "Critical Alerts", val: stats.critical, icon: "fa-triangle-exclamation", color: "text-red-400" }
        ].map((s, i) => (
          <div key={i} className="bg-slate-900 border border-white/5 p-6 rounded-[2rem] shadow-xl flex items-center gap-6">
            <div className={`w-12 h-12 bg-slate-950 rounded-2xl flex items-center justify-center text-lg ${s.color}`}>
              <i className={`fas ${s.icon}`}></i>
            </div>
            <div>
               <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest">{s.label}</div>
               <div className="text-2xl font-black text-white italic">{s.val}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="flex-1 grid grid-cols-1 lg:grid-cols-3 gap-8 min-h-0">
        
        {/* PANEL 1: APPROVALS */}
        <div className="bg-slate-900 border border-white/5 rounded-[3rem] shadow-2xl flex flex-col overflow-hidden">
          <div className="p-8 border-b border-white/5 flex justify-between items-center bg-slate-950/30">
            <h3 className="text-xl font-black italic text-white flex items-center gap-3 uppercase">
              <i className="fas fa-clipboard-check text-purple-500"></i> Verification
            </h3>
          </div>
          <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
            {reports
              .filter(r => r && r.status === 'pending')
              .map(r => (
              <div key={r.id} className="bg-slate-950 p-6 rounded-[2.5rem] border border-white/5 space-y-4 hover:border-purple-500/40 transition-all">
                 <div className="flex justify-between items-start">
                    <span className="text-[10px] font-black text-purple-400 uppercase tracking-widest">{r.type ?? 'UNKNOWN'}</span>
                    <span className="text-[9px] font-black text-slate-500 uppercase">{r.location?.name ?? 'Unknown Location'}</span>
                 </div>
                 <p className="text-sm font-bold text-white leading-tight">"{r.description ?? 'No description'}"</p>
                 <div className="flex gap-2">
                    <button onClick={() => handleAction(r.id, 'approve')} className="flex-1 py-3 bg-green-600/10 text-green-500 hover:bg-green-600 hover:text-white rounded-2xl text-[9px] font-black uppercase transition-all">Publish</button>
                    <button onClick={() => handleAction(r.id, 'delete')} className="flex-1 py-3 bg-red-600/10 text-red-500 hover:bg-red-600 hover:text-white rounded-2xl text-[9px] font-black uppercase transition-all">Scrub</button>
                 </div>
              </div>
            ))}
          </div>
        </div>

        {/* PANEL 2 & 3: GEO-FENCING (Large Panel) */}
        <div className="lg:col-span-2 bg-slate-900 border border-white/5 rounded-[3rem] shadow-2xl flex flex-col overflow-hidden relative">
          <div className="p-8 border-b border-white/5 bg-slate-950/30 flex justify-between items-center">
            <h3 className="text-xl font-black italic text-white flex items-center gap-3 uppercase tracking-tighter">
              <i className="fas fa-map-location-dot text-blue-500"></i> 🗺️ 3. Geo-Fencing Control Panel
            </h3>
            <div className="flex gap-2">
              {isDrawing && (
                <div className="flex items-center gap-2 animate-pulse">
                   <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                   <span className="text-[10px] font-black text-red-500 uppercase tracking-widest">Click map to place zone</span>
                </div>
              )}
              <button 
                onClick={() => setIsDrawing(!isDrawing)}
                className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${isDrawing ? 'bg-red-600 text-white' : 'bg-blue-600 text-white shadow-lg shadow-blue-500/20'}`}
              >
                {isDrawing ? 'Cancel Draw' : 'Draw Zone'}
              </button>
            </div>
          </div>

          <div className="flex-1 grid grid-cols-1 lg:grid-cols-5 min-h-0">
            {/* Map Area */}
            <div className="lg:col-span-3 p-6 flex flex-col gap-6">
              <div className="flex-1 rounded-[2.5rem] overflow-hidden border border-white/5 relative">
                 <TrafficMap segments={segments} reports={reports.filter(r => r.status === 'approved')} geoZones={geoZones} onReportClick={() => {}} onMapClick={handleMapClick} />
                 {isDrawing && (
                   <div className="absolute inset-0 z-[1001] bg-blue-500/5 pointer-events-none border-4 border-blue-500/20 border-dashed rounded-[2.5rem]"></div>
                 )}
              </div>
              <div className="flex gap-4">
                 <input 
                   placeholder="ZONE NAME (e.g. SCHOOL ZONE)..."
                   value={newZoneName}
                   onChange={e => setNewZoneName(e.target.value)}
                   className="flex-1 bg-slate-950 border border-white/10 rounded-2xl px-6 py-4 text-xs font-bold text-white outline-none focus:ring-2 focus:ring-blue-600"
                 />
                 <select 
                   value={selectedZoneType}
                   onChange={e => setSelectedZoneType(e.target.value as ZoneType)}
                   className="bg-slate-950 border border-white/10 rounded-2xl px-6 py-4 text-[10px] font-black text-blue-400 outline-none uppercase"
                 >
                    {Object.values(ZoneType).map(t => <option key={t} value={t}>{t.toUpperCase()}</option>)}
                 </select>
              </div>
            </div>

            {/* Config Area */}
            <div className="lg:col-span-2 border-l border-white/5 flex flex-col bg-slate-950/20">
              <div className="p-6 border-b border-white/5 bg-slate-950/40">
                 <h4 className="text-[10px] font-black text-slate-500 uppercase tracking-widest">Active Perimeters</h4>
              </div>
              <div className="flex-1 overflow-y-auto p-6 space-y-4 custom-scrollbar">
                 {geoZones.map(zone => (
                   <div key={zone.id} className="bg-slate-900/50 p-6 rounded-[2rem] border border-white/5 space-y-4">
                      <div className="flex justify-between items-start">
                         <div>
                            <div className="text-[10px] font-black text-blue-400 uppercase tracking-widest mb-1">{zone.type} Zone</div>
                            <div className="text-sm font-bold text-white">{zone.name}</div>
                         </div>
                         <button onClick={() => deleteZone(zone.id)} className="text-slate-600 hover:text-red-500 transition-colors">
                            <i className="fas fa-trash-can text-xs"></i>
                         </button>
                      </div>
                      
                      <div className="space-y-2 pt-2">
                        {[
                          { key: 'fasterAlerts', label: 'Faster Alerts', icon: 'fa-bolt' },
                          { key: 'highPriority', label: 'Priority Reports', icon: 'fa-star' },
                          { key: 'instantSOS', label: 'Auto SOS Relay', icon: 'fa-phone-volume' }
                        ].map(rule => (
                          <div key={rule.key} className="flex items-center justify-between">
                            <div className="flex items-center gap-2 text-[9px] font-black text-slate-500 uppercase">
                               <i className={`fas ${rule.icon} w-4`}></i>
                               {rule.label}
                            </div>
                            <button 
                              onClick={() => toggleZoneRule(zone.id, rule.key as keyof GeoZone['rules'])}
                              className={`w-8 h-4 rounded-full relative transition-colors ${zone.rules[rule.key as keyof GeoZone['rules']] ? 'bg-blue-600' : 'bg-slate-800'}`}
                            >
                               <div className={`absolute top-0.5 w-3 h-3 rounded-full bg-white transition-all ${zone.rules[rule.key as keyof GeoZone['rules']] ? 'right-0.5' : 'left-0.5'}`}></div>
                            </button>
                          </div>
                        ))}
                      </div>
                   </div>
                 ))}
                 {geoZones.length === 0 && (
                   <div className="h-full flex flex-col items-center justify-center opacity-20 italic text-center gap-4">
                      <i className="fas fa-radar text-4xl"></i>
                      <div className="text-[10px] font-black uppercase tracking-widest">No Geo-Fences Established</div>
                   </div>
                 )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminModule;
