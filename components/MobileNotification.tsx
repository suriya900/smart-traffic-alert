
import React, { useEffect, useState } from 'react';
import Logo from './Logo';

interface Props {
  message: string | null;
  onClose: () => void;
}

const MobileNotification: React.FC<Props> = ({ message, onClose }) => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (message) {
      setVisible(true);
      const timer = setTimeout(() => {
        setVisible(false);
        setTimeout(onClose, 500); // Wait for exit animation
      }, 6000);
      return () => clearTimeout(timer);
    }
  }, [message, onClose]);

  if (!message && !visible) return null;

  return (
    <div className={`fixed top-6 left-1/2 -translate-x-1/2 z-[2000] w-[90%] max-w-sm transition-all duration-500 transform ${visible ? 'translate-y-0 opacity-100' : '-translate-y-20 opacity-0'}`}>
      <div className="bg-slate-900/90 backdrop-blur-2xl border border-white/10 rounded-3xl p-4 shadow-[0_20px_50px_rgba(0,0,0,0.5)] flex items-start gap-4">
        <div className="w-12 h-12 bg-slate-950 rounded-2xl flex items-center justify-center shadow-lg border border-white/5 shrink-0 p-1">
          <Logo className="w-full h-full" />
        </div>
        <div className="flex-1">
          <div className="flex justify-between items-center mb-1">
            <span className="text-[10px] font-black text-blue-400 uppercase tracking-widest">Traffic Alert</span>
            <span className="text-[10px] text-slate-500">now</span>
          </div>
          <p className="text-sm text-white font-medium leading-tight">
            {message}
          </p>
          <div className="mt-2 h-1 w-full bg-slate-800 rounded-full overflow-hidden">
             <div className="h-full bg-blue-500 animate-[progress_6s_linear]"></div>
          </div>
        </div>
        <button onClick={() => setVisible(false)} className="text-slate-500 hover:text-white transition-colors">
          <i className="fas fa-times"></i>
        </button>
      </div>
      <style>{`
        @keyframes progress {
          from { width: 100%; }
          to { width: 0%; }
        }
      `}</style>
    </div>
  );
};

export default MobileNotification;
