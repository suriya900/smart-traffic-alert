
import React, { useEffect, useRef } from 'react';
import { RouteSegment, TrafficLevel, UserReport, GeoZone, ZoneType } from '../types';
import { REPORT_ICONS } from '../constants';

interface Props {
  segments: RouteSegment[];
  reports: UserReport[];
  geoZones?: GeoZone[];
  onReportClick: (report: UserReport) => void;
  onMapClick?: (lat: number, lng: number) => void;
}

const TrafficMap: React.FC<Props> = ({ segments, reports, geoZones = [], onReportClick, onMapClick }) => {
  const mapRef = useRef<HTMLDivElement>(null);
  const leafletMap = useRef<any>(null);
  const markersRef = useRef<any[]>([]);
  const zonesRef = useRef<any[]>([]);

  useEffect(() => {
    if (mapRef.current && !leafletMap.current) {
      // @ts-ignore
      leafletMap.current = L.map(mapRef.current, {
        zoomControl: false,
        attributionControl: false
      }).setView([11.300, 76.940], 11);
      
      // @ts-ignore
      L.tileLayer('https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png').addTo(leafletMap.current);

      leafletMap.current.on('click', (e: any) => {
        if (onMapClick) onMapClick(e.latlng.lat, e.latlng.lng);
      });
    }

    return () => {
      if (leafletMap.current) {
        leafletMap.current.remove();
        leafletMap.current = null;
      }
    };
  }, [onMapClick]);

  // Update zones when geoZones change
  useEffect(() => {
    if (!leafletMap.current) return;
    zonesRef.current.forEach(z => z.remove());
    zonesRef.current = [];

    geoZones
      .filter(z => z && z.center)
      .forEach(zone => {
        const lat = zone.center.lat ?? (11.300 - ((zone.center.y ?? 0) / 1000));
        const lng = zone.center.lng ?? (76.940 + ((zone.center.x ?? 0) / 1000));

        const color = 
          zone.type === ZoneType.SCHOOL ? '#3b82f6' : 
          zone.type === ZoneType.HOSPITAL ? '#10b981' : 
          zone.type === ZoneType.DANGER ? '#ef4444' : '#a855f7';

        // @ts-ignore
        const circle = L.circle([lat, lng], {
          color: color,
          fillColor: color,
          fillOpacity: 0.15,
          radius: zone.radius * 10, // Scale radius for visualization
          weight: 2,
          dashArray: '5, 10'
        }).addTo(leafletMap.current);

        circle.bindTooltip(`${zone.name} (${zone.type.toUpperCase()})`, { permanent: false, direction: 'top' });
        zonesRef.current.push(circle);
      });
  }, [geoZones]);

  // Update markers when reports change
  useEffect(() => {
    if (!leafletMap.current) return;
    markersRef.current.forEach(m => m.remove());
    markersRef.current = [];

    reports
      .filter(r => r && r.location && r.location.x !== undefined && r.location.y !== undefined)
      .forEach(report => {
        const lat = 11.300 - ((report.location.y ?? 0) / 1000);
        const lng = 76.940 + ((report.location.x ?? 0) / 1000);

        // @ts-ignore
        const icon = L.divIcon({
          className: 'custom-div-icon',
          html: `<div class="w-8 h-8 bg-red-600 rounded-full flex items-center justify-center text-white shadow-lg border-2 border-white animate-bounce"><i class="fas ${REPORT_ICONS[report.type]}"></i></div>`,
          iconSize: [32, 32],
          iconAnchor: [16, 16]
        });

        // @ts-ignore
        const marker = L.marker([lat, lng], { icon }).addTo(leafletMap.current);
        marker.on('click', () => onReportClick(report));
        markersRef.current.push(marker);
      });
  }, [reports, onReportClick]);

  return (
    <div className="relative w-full aspect-[4/3] bg-slate-900 rounded-[2.5rem] overflow-hidden shadow-2xl border border-white/5">
      <div ref={mapRef} className="w-full h-full z-0" />
      <div className="absolute top-6 right-6 z-[1000] bg-slate-950/80 backdrop-blur-md px-4 py-2 rounded-2xl border border-white/10 text-[10px] font-black text-blue-400 flex items-center gap-2">
        <span className="w-2 h-2 bg-blue-500 rounded-full animate-ping"></span>
        GEO-MONITORING ACTIVE
      </div>
      <style>{`
        .leaflet-container { background: transparent !important; }
        .leaflet-grab { cursor: auto !important; }
      `}</style>
    </div>
  );
};

export default TrafficMap;
