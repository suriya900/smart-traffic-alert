
export enum TrafficLevel {
  FREE = 'green',
  MEDIUM = 'orange',
  HEAVY = 'red',
  BLOCKED = 'black'
}

export enum ReportType {
  ACCIDENT = 'ACCIDENT',
  TRAFFIC_JAM = 'TRAFFIC_JAM',
  ROAD_DAMAGE = 'ROAD_DAMAGE',
  ROADBLOCK = 'ROADBLOCK'
}

export enum ZoneType {
  SCHOOL = 'school',
  HOSPITAL = 'hospital',
  DANGER = 'danger',
  CUSTOM = 'custom'
}

export interface GeoZone {
  id: string;
  name: string;
  type: ZoneType;
  center: { x: number; y: number; lat?: number; lng?: number };
  radius: number;
  rules: {
    fasterAlerts: boolean;
    highPriority: boolean;
    instantSOS: boolean;
  };
}

export interface UserReport {
  id: string;
  type: ReportType;
  location: { x: number; y: number; name: string };
  description: string;
  timestamp: number;
  status: 'pending' | 'approved' | 'deleted';
  reporter: string;
}

export interface RouteSegment {
  id: string;
  from: string;
  to: string;
  path: string;
  currentTraffic: TrafficLevel;
  averageDelay: number;
  currentDelay: number;
}

export interface EmergencyContact {
  id: string;
  name: string;
  phone: string;
  relationship: string;
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  profilePic: string;
  emergencyContacts: EmergencyContact[];
  preferences: {
    voiceAlerts: boolean;
    pushNotifications: boolean;
    thresholdAlerts: boolean;
  };
}

export interface LearnedRoute {
  id: string;
  from: string;
  to: string;
  frequency: number;
  lastUsed: number;
  isMonitored: boolean;
  typicalTime: string;
}

export interface AppState {
  reports: UserReport[];
  segments: RouteSegment[];
  isEmergency: boolean;
  userLocation: { x: number; y: number } | null;
  learnedRoutes: LearnedRoute[];
}
