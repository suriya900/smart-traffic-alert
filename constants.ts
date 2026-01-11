
import { TrafficLevel, ReportType, RouteSegment } from './types';

export const INITIAL_SEGMENTS: RouteSegment[] = [
  { id: 's1', from: 'Mettupalayam', to: 'Karamadai', path: 'M 100 100 L 200 150', currentTraffic: TrafficLevel.FREE, averageDelay: 8, currentDelay: 8 },
  { id: 's2', from: 'Karamadai', to: 'Periyanaickenpalayam', path: 'M 200 150 L 300 250', currentTraffic: TrafficLevel.MEDIUM, averageDelay: 12, currentDelay: 14 },
  { id: 's3', from: 'Periyanaickenpalayam', to: 'Thudiyalur', path: 'M 300 250 L 400 350', currentTraffic: TrafficLevel.FREE, averageDelay: 10, currentDelay: 10 },
  { id: 's4', from: 'Thudiyalur', to: 'GPTC Coimbatore', path: 'M 400 350 L 450 450', currentTraffic: TrafficLevel.FREE, averageDelay: 5, currentDelay: 5 },
  { id: 'h1', from: 'GPTC Coimbatore', to: 'CMCH Hospital', path: 'M 450 450 L 500 550', currentTraffic: TrafficLevel.FREE, averageDelay: 15, currentDelay: 15 },
];

export const LOCATIONS = [
  { name: 'Mettupalayam', x: 100, y: 100 },
  { name: 'Karamadai', x: 200, y: 150 },
  { name: 'Periyanaickenpalayam', x: 300, y: 250 },
  { name: 'Thudiyalur', x: 400, y: 350 },
  { name: 'GPTC Coimbatore', x: 450, y: 450 },
  { name: 'CMCH Hospital', x: 500, y: 550 }
];

export const REPORT_ICONS: Record<ReportType, string> = {
  [ReportType.ACCIDENT]: 'fa-car-burst',
  [ReportType.TRAFFIC_JAM]: 'fa-car-side',
  [ReportType.ROAD_DAMAGE]: 'fa-road-barrier',
  [ReportType.ROADBLOCK]: 'fa-hand-stop',
};
