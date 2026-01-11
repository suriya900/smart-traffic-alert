
import React, { useState, useEffect, useCallback } from 'react';
import { ReportType, UserReport, RouteSegment, UserProfile, GeoZone, ZoneType } from './types';
import { INITIAL_SEGMENTS } from './constants';
import LandingPage from './components/LandingPage';
import LoginForm from './components/LoginForm';
import MobileNotification from './components/MobileNotification';
import Logo from './components/Logo';
import TrafficMap from './components/TrafficMap';
import { speakAlert, playNotificationSound } from './services/voiceService';
import { requestNotificationPermission, sendSystemNotification } from './services/notificationService';
import { addReport, subscribeToReports, updateReportStatus, deleteReport } from './services/firebaseService';

// Module Components
import ReportModule from './components/modules/ReportModule';
import AdminModule from './components/modules/AdminModule';
import RouteModule from './components/modules/RouteModule';
import VoiceModule from './components/modules/VoiceModule';
import SOSModule from './components/modules/SOSModule';
import LearningModule from './components/modules/LearningModule';
import AlertEngineModule from './components/modules/AlertEngineModule';

type AuthState = 'landing' | 'login' | 'authenticated';
type UserRole = 'user' | 'admin' | null;

const DEFAULT_PROFILE: UserProfile = {
  name: 'Surya',
  email: 'surya@gptc.edu.in',
  phone: '+91 93614 1844',
  profilePic: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?auto=format&fit=crop&q=80&w=200',
  emergencyContacts: [
    { id: '1', name: 'Parent', phone: '+91 90000 11111', relationship: 'Home' },
    { id: '2', name: 'GPTC Warden', phone: '+91 90000 22222', relationship: 'College' }
  ],
  preferences: {
    voiceAlerts: true,
    pushNotifications: true,
    thresholdAlerts: true
  }
};

const STORAGE_KEY = 'smart_traffic_reports_db';
const GEOZONE_STORAGE_KEY = 'smart_traffic_geozones_db';

const App: React.FC = () => {
  const [authState, setAuthState] = useState<AuthState>('landing');
  const [userRole, setUserRole] = useState<UserRole>(null);
  const [loginRoleTarget, setLoginRoleTarget] = useState<'user' | 'admin'>('user');
  const [activeModule, setActiveModule] = useState<number>(1);
  const [isMapOverlayVisible, setIsMapOverlayVisible] = useState(false);

  const [segments, setSegments] = useState<RouteSegment[]>(INITIAL_SEGMENTS);
  const [reports, setReports] = useState<UserReport[]>([]);
  const [geoZones, setGeoZones] = useState<GeoZone[]>([]);
  const [isSOSActive, setIsSOSActive] = useState(false);
  const [activeNotification, setActiveNotification] = useState<string | null>(null);
  const [manualDelayMultiplier, setManualDelayMultiplier] = useState(1);
  const [isHandsFree, setIsHandsFree] = useState(false);

  // Load state from persistent storage and Firebase
  useEffect(() => {
    // Subscribe to Firebase reports in real-time
    const unsubscribe = subscribeToReports((firebaseReports) => {
      setReports(firebaseReports);
    });

    // Load geoZones from localStorage (fallback)
    const savedZones = localStorage.getItem(GEOZONE_STORAGE_KEY);
    if (savedZones) {
      try { setGeoZones(JSON.parse(savedZones)); } catch (e) { console.error(e); }
    }

    return unsubscribe;
  }, []);

  // Save geoZones to persistent storage
  useEffect(() => { localStorage.setItem(GEOZONE_STORAGE_KEY, JSON.stringify(geoZones)); }, [geoZones]);

  const triggerAlert = useCallback((message: string, isVoice: boolean = true) => {
    setActiveNotification(message);
    sendSystemNotification("SmartTraffic Alert", message);
    
    if (DEFAULT_PROFILE.preferences.voiceAlerts || isHandsFree) {
      playNotificationSound();
      if (isVoice) {
        speakAlert(message);
      }
    }
  }, [isHandsFree]);

  const handleLogin = (role: 'user' | 'admin') => {
    setUserRole(role);
    setAuthState('authenticated');
    requestNotificationPermission();
    if (role === 'admin') {
      setActiveModule(2);
      speakAlert(`Admin Protocol Initiated.`);
    } else {
      setActiveModule(1);
      speakAlert(`Welcome Surya.`);
    }
  };

  const handleAddReport = async (report: Omit<UserReport, 'id' | 'timestamp' | 'status'>) => {
    try {
      await addReport({ ...report, status: 'pending' });
      triggerAlert(`New ${report.type} logged near ${report.location.name}.`);
    } catch (error) {
      triggerAlert(`Error submitting report. Please try again.`, false);
      console.error('Report submission error:', error);
    }
  };

  const renderModule = () => {
    if (userRole === 'admin') return (
      <AdminModule 
        reports={reports} 
        setReports={setReports} 
        segments={segments} 
        geoZones={geoZones}
        setGeoZones={setGeoZones}
      />
    );
    
    switch (activeModule) {
      case 1: return <ReportModule reports={reports} onAddReport={handleAddReport} />;
      case 3: return <RouteModule segments={segments} reports={reports.filter(r => r.status === 'approved')} geoZones={geoZones} />;
      case 4: return <VoiceModule isHandsFree={isHandsFree} onToggleHandsFree={() => setIsHandsFree(!isHandsFree)} onTestAlert={(msg) => triggerAlert(msg)} />;
      case 5: return <SOSModule onTrigger={() => setIsSOSActive(true)} profile={DEFAULT_PROFILE} />;
      case 6: return <LearningModule />;
      case 7: return <AlertEngineModule delayMultiplier={manualDelayMultiplier} segments={segments} />;
      default: return <ReportModule reports={reports} onAddReport={handleAddReport} />;
    }
  };

  const visibleModules = userRole === 'admin' ? [2] : [1, 3, 4, 5, 6, 7];

  const getModuleName = (m: number) => {
    switch(m) {
      case 1: return "Report Module";
      case 2: return "Admin Dashboard";
      case 3: return "Smart Route Suggestion";
      case 4: return "Voice Alerts & Hands-Free Mode";
      case 5: return "SOS Emergency Button";
      case 6: return "Daily Route Learning";
      case 7: return "Real-Time Traffic Alert Engine";
      default: return `Mod ${m}`;
    }
  };

  return (
    <div className="min-h-screen bg-[#001D21] flex flex-col text-slate-200 overflow-hidden">
      <MobileNotification message={activeNotification} onClose={() => setActiveNotification(null)} />

      {isMapOverlayVisible && (
        <div className="fixed inset-0 z-[3000] bg-[#001D21] flex flex-col animate-in fade-in zoom-in-95 duration-500">
          <header className="p-6 border-b border-white/5 bg-[#002b2e]/80 backdrop-blur-md flex justify-between items-center">
            <div className="flex items-center gap-4">
              <Logo className="w-10 h-10" />
              <div>
                <h2 className="text-[10px] font-black uppercase text-teal-500 tracking-widest">Live Network Visualizer</h2>
                <h1 className="text-2xl font-black text-white italic tracking-tighter uppercase">Global Traffic Map</h1>
              </div>
            </div>
            <button onClick={() => setIsMapOverlayVisible(false)} className="w-12 h-12 bg-slate-900 hover:bg-red-600 hover:text-white rounded-full flex items-center justify-center transition-all border border-white/10">
              <i className="fas fa-times"></i>
            </button>
          </header>
          <div className="flex-1 p-6 flex flex-col">
            <div className="flex-1 min-h-0 rounded-[3rem] overflow-hidden border border-white/5 shadow-2xl">
              <TrafficMap segments={segments} reports={reports.filter(r => r.status === 'approved')} geoZones={geoZones} onReportClick={() => {}} />
            </div>
          </div>
        </div>
      )}

      {authState === 'landing' ? (
        <LandingPage onSelectRole={(role) => {setLoginRoleTarget(role); setAuthState('login');}} onViewMap={() => setIsMapOverlayVisible(true)} />
      ) : authState === 'login' ? (
        <div className="flex-1 flex items-center justify-center p-6 relative">
          <LoginForm role={loginRoleTarget} onLogin={handleLogin} onBack={() => setAuthState('landing')} />
        </div>
      ) : (
        <div className="flex flex-col md:flex-row flex-1 overflow-hidden">
          <nav className={`w-full md:w-28 border-b md:border-r border-white/5 flex md:flex-col items-center py-8 gap-4 z-50 shadow-2xl overflow-y-auto no-scrollbar transition-colors duration-500 ${userRole === 'admin' ? 'bg-[#001D21]' : 'bg-[#002b2e]'}`}>
            <div className={`w-14 h-14 rounded-2xl flex items-center justify-center shadow-lg mb-4 shrink-0 transition-all bg-white border border-white/5`}>
              <Logo className="w-12 h-12" />
            </div>
            {visibleModules.map((m) => (
              <button 
                key={m}
                onClick={() => setActiveModule(m)}
                className={`w-16 h-20 rounded-2xl flex flex-col items-center justify-center transition-all group relative shrink-0 ${activeModule === m ? (userRole === 'admin' ? 'bg-purple-600' : 'bg-teal-600') + ' text-white shadow-lg scale-105' : 'text-slate-500 hover:text-teal-400 hover:bg-slate-800'}`}
              >
                <i className={`fas ${
                  m === 1 ? 'fa-users' : 
                  m === 2 ? 'fa-server' : 
                  m === 3 ? 'fa-route' : 
                  m === 4 ? 'fa-microphone' : 
                  m === 5 ? 'fa-circle-exclamation' : 
                  m === 6 ? 'fa-brain' : 'fa-gauge-high'
                } text-xl`}></i>
                <span className="text-[7px] font-black uppercase mt-1 opacity-70 text-center px-1 leading-[1.1]">{getModuleName(m)}</span>
              </button>
            ))}
            <div className="mt-auto hidden md:flex flex-col gap-4 items-center">
               <button onClick={() => { setAuthState('landing'); setUserRole(null); }} className="w-12 h-12 text-slate-600 hover:text-red-400 transition-colors">
                 <i className="fas fa-power-off text-xl"></i>
               </button>
            </div>
          </nav>
          <main className="flex-1 overflow-y-auto bg-[#001D21] p-6 md:p-10 relative">
            <div className="w-full h-full flex flex-col">
              <header className="mb-10 flex flex-col md:flex-row justify-between items-start md:items-end gap-6">
                <div className="animate-in fade-in slide-in-from-left-4 duration-500 flex items-center gap-6">
                  <Logo className="w-16 h-16" />
                  <div>
                    <h2 className={`text-xs font-black uppercase tracking-[0.4em] mb-2 ${userRole === 'admin' ? 'text-purple-500' : 'text-teal-500'}`}>{userRole === 'admin' ? 'CENTRAL ADMINISTRATION' : 'SMART TRAFFIC ALERT SYSTEM'}</h2>
                    <h1 className="text-5xl font-black text-white italic tracking-tighter">{getModuleName(activeModule)}</h1>
                  </div>
                </div>
              </header>
              <div className="flex-1 min-h-0">
                {renderModule()}
              </div>
            </div>
          </main>
        </div>
      )}
    </div>
  );
};

export default App;
