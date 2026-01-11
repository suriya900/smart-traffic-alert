
import React from 'react';
import { speakAlert, playNotificationSound } from '../../services/voiceService';

interface Props {
  isHandsFree: boolean;
  onToggleHandsFree: () => void;
  onTestAlert: (message: string) => void;
}

const VoiceModule: React.FC<Props> = ({ isHandsFree, onToggleHandsFree, onTestAlert }) => {
  const runVoiceDiagnostic = () => {
    // Both visual and audible feedback
    onTestAlert("Voice Diagnostic Active. System is monitoring your daily route from Mettupalayam to GPTC Coimbatore. Hands-free alerts are functional.");
  };

  return (
    <div className="max-w-4xl mx-auto animate-in slide-in-from-top-10 duration-700">
      <div className="bg-slate-900 border border-white/5 p-16 rounded-[4rem] shadow-2xl relative overflow-hidden flex flex-col items-center text-center">
        <div className={`absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-transparent via-blue-500 to-transparent transition-opacity duration-1000 ${isHandsFree ? 'opacity-100' : 'opacity-0'}`}></div>
        
        <div className={`w-32 h-32 rounded-full flex items-center justify-center mb-10 transition-all duration-500 ${isHandsFree ? 'bg-blue-600 shadow-[0_0_50px_rgba(59,130,246,0.5)] scale-110' : 'bg-slate-950 border border-white/10 opacity-50'}`}>
           <i className={`fas fa-microphone text-4xl ${isHandsFree ? 'text-white animate-pulse' : 'text-slate-600'}`}></i>
        </div>

        <h3 className="text-5xl font-black text-white italic tracking-tighter mb-4">Voice Alert Intelligence</h3>
        <p className="text-xl text-slate-400 max-w-lg mb-12">
          When active, the AI will synthesize audio for all traffic alerts and incident reports. Total hands-free guidance for safer commutes.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 w-full justify-center">
          <button 
            onClick={onToggleHandsFree}
            className={`px-12 py-5 rounded-3xl font-black uppercase tracking-widest transition-all shadow-2xl active:scale-95 flex items-center justify-center gap-4 ${isHandsFree ? 'bg-red-600 hover:bg-red-700 text-white shadow-red-500/20' : 'bg-white hover:bg-blue-50 text-slate-950'}`}
          >
            {isHandsFree ? (
              <><i className="fas fa-power-off"></i> Disable Engine</>
            ) : (
              <><i className="fas fa-play"></i> Enable Engine</>
            )}
          </button>
          
          <button 
            onClick={runVoiceDiagnostic}
            className="px-12 py-5 bg-slate-800 border border-white/10 text-blue-400 rounded-3xl font-black uppercase tracking-widest hover:bg-slate-700 hover:text-white transition-all active:scale-95 flex items-center justify-center gap-4 shadow-xl"
          >
            <i className="fas fa-vial"></i> Test Alert
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-20 w-full text-left">
           <div className="bg-slate-950 p-8 rounded-3xl border border-white/5 space-y-3">
              <i className="fas fa-volume-high text-blue-500 text-2xl"></i>
              <h4 className="text-lg font-bold text-white">Dynamic Volume</h4>
              <p className="text-xs text-slate-500 leading-relaxed">Adjusts alert volume based on background noise levels automatically.</p>
           </div>
           <div className="bg-slate-950 p-8 rounded-3xl border border-white/5 space-y-3">
              <i className="fas fa-language text-purple-500 text-2xl"></i>
              <h4 className="text-lg font-bold text-white">Multilingual Alerts</h4>
              <p className="text-xs text-slate-500 leading-relaxed">Supports synthesized traffic updates in professional natural tones.</p>
           </div>
        </div>
      </div>
    </div>
  );
};

export default VoiceModule;
