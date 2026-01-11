
import React, { useState } from 'react';
import Logo from './Logo';

interface Props {
  role: 'user' | 'admin';
  onLogin: (role: 'user' | 'admin') => void;
  onBack: () => void;
}

const LoginForm: React.FC<Props> = ({ role, onLogin, onBack }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    // Simulate Firebase Auth delay
    setTimeout(() => {
      onLogin(role);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="bg-slate-900/90 backdrop-blur-2xl p-10 rounded-[3rem] border border-white/5 shadow-2xl w-full max-w-md animate-in zoom-in-95 duration-500 relative z-10">
      <button onClick={onBack} className="text-[10px] font-black uppercase tracking-widest text-slate-500 hover:text-white mb-8 flex items-center gap-2 transition-colors">
        <i className="fas fa-arrow-left text-[8px]"></i> Return to Home
      </button>
      
      <div className="mb-10 text-center">
        <div className={`w-24 h-24 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl bg-slate-950 p-4 border border-white/5`}>
          <Logo className="w-full h-full" />
        </div>
        <h2 className="text-4xl font-black text-white italic tracking-tighter uppercase">{role} Protocol</h2>
        <p className="text-xs font-bold text-slate-500 mt-2 tracking-widest uppercase">Secure Identity Verification</p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-6">
        <div>
          <input 
            type="email" 
            required
            className="w-full bg-slate-950 border border-white/10 rounded-2xl px-6 py-5 text-white font-bold outline-none focus:ring-2 focus:ring-blue-600 transition-all text-sm"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <span className="text-[8px] font-black text-slate-600 uppercase mt-2 ml-4 block tracking-widest">Authorized Email Hash</span>
        </div>
        <div>
          <input 
            type="password" 
            required
            className="w-full bg-slate-950 border border-white/10 rounded-2xl px-6 py-5 text-white font-bold outline-none focus:ring-2 focus:ring-blue-600 transition-all text-sm"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
          <span className="text-[8px] font-black text-slate-600 uppercase mt-2 ml-4 block tracking-widest">Encrypted Pass-Key</span>
        </div>
        
        <button 
          type="submit"
          disabled={isLoading}
          className={`w-full py-5 rounded-2xl font-black text-white shadow-xl transition-all active:scale-95 flex items-center justify-center gap-3 uppercase tracking-widest text-xs mt-4 ${
            role === 'admin' ? 'bg-purple-600 hover:bg-purple-700 shadow-purple-900/20' : 'bg-blue-600 hover:bg-blue-700 shadow-blue-900/20'
          }`}
        >
          {isLoading ? (
            <i className="fas fa-circle-notch animate-spin"></i>
          ) : (
            <>Initialize Access <i className="fas fa-bolt-lightning text-[10px]"></i></>
          )}
        </button>
      </form>

      <div className="mt-10 pt-8 border-t border-white/5 text-center flex flex-col items-center gap-3">
        <Logo className="w-6 h-6 opacity-40" />
        <p className="text-[9px] font-black text-slate-600 uppercase tracking-widest">
          End-to-End Encrypted Session • <span className="text-blue-500 italic">Smart Traffic Alert System</span>
        </p>
      </div>
    </div>
  );
};

export default LoginForm;
