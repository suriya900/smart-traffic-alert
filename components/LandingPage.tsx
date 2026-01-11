
import React from 'react';
import Logo from './Logo';

interface Props {
  onSelectRole: (role: 'user' | 'admin') => void;
  onViewMap: () => void;
}

const LandingPage: React.FC<Props> = ({ onSelectRole, onViewMap }) => {
  const scrollToSection = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-[#001D21] overflow-x-hidden relative scroll-smooth">
      {/* Background Glows */}
      <div className="absolute top-0 -left-1/4 w-[800px] h-[800px] bg-teal-600/10 blur-[120px] rounded-full"></div>
      <div className="absolute top-[1000px] -right-1/4 w-[800px] h-[800px] bg-lime-600/10 blur-[120px] rounded-full"></div>
      <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1000px] h-[600px] bg-teal-900/20 blur-[150px] rounded-full"></div>

      <nav className="sticky top-0 z-50 px-12 py-6 flex justify-between items-center w-full backdrop-blur-md bg-[#001D21]/50 border-b border-white/5">
        <div className="flex items-center gap-4 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
          <Logo className="w-14 h-14" />
          <span className="text-xl font-bold tracking-tight text-white uppercase italic">Smart Traffic Alert System</span>
        </div>
        
        <div className="flex items-center gap-4">
          <button 
            onClick={() => onSelectRole('user')}
            className="px-5 py-2 bg-teal-600 hover:bg-teal-700 text-white rounded-xl text-sm font-bold shadow-lg shadow-teal-500/20 flex items-center gap-2 transition-all hover:-translate-y-0.5 active:scale-95"
          >
            <i className="fas fa-user"></i>
            User Login
          </button>
          <button 
            onClick={() => onSelectRole('admin')}
            className="px-5 py-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 text-white rounded-xl text-sm font-bold flex items-center gap-2 transition-all hover:-translate-y-0.5 active:scale-95"
          >
            <i className="fas fa-shield-halved"></i>
            Admin Login
          </button>
        </div>
      </nav>

      {/* Hero Section */}
      <div id="hero" className="relative z-10 w-full px-12 py-20 md:py-32 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
        <div className="space-y-8 animate-in fade-in slide-in-from-left-10 duration-700">
          <h1 className="text-6xl md:text-8xl font-black text-white leading-tight">
            Smart Alerts for Your <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-lime-500">Daily Office Route.</span>
          </h1>
          <p className="text-xl text-slate-400 max-w-2xl leading-relaxed">
            Artificial intelligence (AI) and communication technologies designed to monitor road conditions
          </p>
          <div className="flex gap-4">
            <button onClick={() => onSelectRole('user')} className="px-8 py-4 bg-teal-600 hover:bg-teal-700 text-white font-black rounded-2xl transition-all active:scale-95 shadow-xl shadow-teal-500/10">GET STARTED</button>
            <button onClick={onViewMap} className="px-8 py-4 border border-teal-500/30 text-teal-400 hover:bg-teal-500/5 font-black rounded-2xl transition-all">VIEW LIVE MAP</button>
          </div>
        </div>

        <div className="hidden lg:block relative animate-in fade-in zoom-in-90 duration-1000">
          <div className="absolute inset-0 bg-teal-500/20 blur-[100px] rounded-full animate-pulse"></div>
          <div className="relative bg-[#002b2e] p-4 rounded-[40px] border border-teal-500/10 shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-700">
             <img 
               src="https://images.unsplash.com/photo-1544620347-c4fd4a3d5957?auto=format&fit=crop&q=80&w=2069" 
               alt="Traffic App Preview" 
               className="rounded-[30px] opacity-80 w-full mix-blend-luminosity"
             />
             <div className="absolute -bottom-6 -left-6 bg-slate-950 p-6 rounded-2xl border border-teal-500/20 shadow-2xl animate-bounce">
                <div className="flex items-center gap-3">
                  <div className="w-12 h-12 bg-lime-500/20 rounded-lg flex items-center justify-center">
                    <i className="fas fa-check text-lime-500 text-xl"></i>
                  </div>
                  <div>
                    <div className="text-xs text-slate-400 font-bold uppercase tracking-tighter">Route Optimization</div>
                    <div className="text-lg text-white font-bold">12m Saved Today</div>
                  </div>
                </div>
             </div>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <section id="features" className="relative z-10 w-full px-12 py-32 border-t border-white/5">
        <div className="text-center mb-20">
          <h2 className="text-xs font-black text-teal-500 uppercase tracking-[0.3em] mb-4">Powerful Features</h2>
          <h3 className="text-5xl font-black text-white italic tracking-tighter">Community Driven <span className="text-slate-500">Intelligence.</span></h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            { title: "Crowdsourced Reports", desc: "Live incidents reported by users for accidents, roadblocks, and jams.", icon: "fa-users" },
            { title: "25% Threshold Rule", desc: "Unique AI logic that alerts you only when traffic significantly deviates from normal.", icon: "fa-gauge-high" },
            { title: "Smart Route Suggestion", desc: "AI-powered alternative route calculation to bypass congestion nodes automatically.", icon: "fa-route" }
          ].map((item, i) => (
            <div key={i} className="bg-slate-900/30 backdrop-blur-sm p-10 rounded-[3rem] border border-white/5 hover:border-teal-500/30 transition-all hover:-translate-y-2">
              <div className="w-14 h-14 bg-teal-600/10 rounded-2xl flex items-center justify-center text-teal-400 mb-6 text-2xl">
                <i className={`fas ${item.icon}`}></i>
              </div>
              <h4 className="text-xl font-bold text-white mb-4">{item.title}</h4>
              <p className="text-slate-400 leading-relaxed">{item.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Statistics Section - Reduced and Refined */}
      <section id="stats" className="relative z-10 w-full px-12 py-20 border-y border-white/5">
        <div className="max-w-6xl mx-auto grid grid-cols-2 lg:grid-cols-4 gap-12">
          {[
            { label: "Active Commuters", value: "12k+", icon: "fa-user-group", color: "text-teal-400" },
            { label: "Minutes Optimized", value: "850k", icon: "fa-hourglass-half", color: "text-lime-400" },
            { label: "Safety Alerts", value: "3.2k", icon: "fa-shield-halved", color: "text-blue-400" },
            { label: "System Accuracy", value: "99.8%", icon: "fa-bullseye", color: "text-purple-400" }
          ].map((stat, i) => (
            <div key={i} className="flex flex-col items-center group">
              <div className={`text-2xl mb-3 ${stat.color} opacity-80 group-hover:opacity-100 transition-opacity`}>
                <i className={`fas ${stat.icon}`}></i>
              </div>
              <div className="text-3xl font-black text-white italic tracking-tighter mb-1">{stat.value}</div>
              <div className="text-[9px] font-black text-slate-500 uppercase tracking-widest text-center">{stat.label}</div>
            </div>
          ))}
        </div>
      </section>

      {/* Final CTA Section */}
      <section id="cta" className="relative z-10 w-full px-12 py-40 flex flex-col items-center justify-center text-center overflow-hidden">
        <div className="absolute inset-0 flex items-center justify-center opacity-[0.03] pointer-events-none">
          <Logo className="w-[800px] h-[800px] rotate-12" />
        </div>
        
        <div className="relative z-20 space-y-10 max-w-4xl">
          <h2 className="text-6xl md:text-7xl font-black text-white italic tracking-tighter">Ready to revolutionize <span className="text-teal-500">your daily drive?</span></h2>
          <p className="text-xl text-slate-400 leading-relaxed">
            Join thousands of commuters who have already optimized their travel. Experience the 25% threshold difference and get home faster, safer, and smarter.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6 pt-6">
            <button 
              onClick={() => onSelectRole('user')}
              className="px-12 py-6 bg-white text-slate-950 text-xl font-black rounded-3xl hover:bg-teal-50 transition-all shadow-2xl shadow-white/5 flex items-center gap-4 group active:scale-95"
            >
              CREATE FREE ACCOUNT
              <i className="fas fa-arrow-right group-hover:translate-x-2 transition-transform"></i>
            </button>
            <div className="flex items-center gap-8">
               <div className="flex flex-col items-center">
                  <div className="text-white font-black text-2xl">4.9/5</div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">App Store Rating</div>
               </div>
               <div className="w-px h-10 bg-white/10"></div>
               <div className="flex flex-col items-center">
                  <div className="text-white font-black text-2xl">24/7</div>
                  <div className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">Network Monitoring</div>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="relative z-10 w-full px-12 py-20 border-t border-white/5 bg-[#001D21] flex flex-col md:flex-row justify-between items-start gap-16">
        <div className="space-y-6">
          <div className="flex items-center gap-4 cursor-pointer" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
            <Logo className="w-12 h-12" />
            <span className="text-xl font-bold tracking-tight text-white uppercase italic">Smart Traffic Alert System</span>
          </div>
          <div className="flex gap-4">
            <a href="https://twitter.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-500 hover:text-teal-400 hover:bg-teal-400/10 transition-all border border-white/5">
              <i className="fab fa-twitter"></i>
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-500 hover:text-teal-400 hover:bg-teal-400/10 transition-all border border-white/5">
              <i className="fab fa-linkedin"></i>
            </a>
            <a href="https://github.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-500 hover:text-teal-400 hover:bg-teal-400/10 transition-all border border-white/5">
              <i className="fab fa-github"></i>
            </a>
            <a href="https://discord.com" target="_blank" rel="noreferrer" className="w-10 h-10 rounded-full bg-slate-900 flex items-center justify-center text-slate-500 hover:text-teal-400 hover:bg-teal-400/10 transition-all border border-white/5">
              <i className="fab fa-discord"></i>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-16">
          <div className="space-y-4">
            <h4 className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Product</h4>
            <ul className="text-sm text-slate-500 space-y-2">
              <li onClick={onViewMap} className="hover:text-teal-400 transition-colors cursor-pointer">Live Network</li>
              <li onClick={() => scrollToSection('features')} className="hover:text-teal-400 transition-colors cursor-pointer">Route Optimizer</li>
              <li onClick={() => onSelectRole('user')} className="hover:text-teal-400 transition-colors cursor-pointer">SOS Protocols</li>
            </ul>
          </div>
          <div className="space-y-4">
            <h4 className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Resources</h4>
            <ul className="text-sm text-slate-500 space-y-2">
              <li onClick={() => scrollToSection('stats')} className="hover:text-teal-400 transition-colors cursor-pointer">Analytics Engine</li>
              <li className="hover:text-teal-400 transition-colors cursor-pointer">Status Page</li>
              <li className="hover:text-teal-400 transition-colors cursor-pointer">Privacy Policy</li>
            </ul>
          </div>
          <div className="space-y-4 hidden lg:block">
            <h4 className="text-[10px] font-black text-white uppercase tracking-[0.2em]">Company</h4>
            <ul className="text-sm text-slate-500 space-y-2">
              <li className="hover:text-teal-400 transition-colors cursor-pointer">About Us</li>
              <li className="hover:text-teal-400 transition-colors cursor-pointer">Contact</li>
              <li className="hover:text-teal-400 transition-colors cursor-pointer">Security</li>
            </ul>
          </div>
        </div>

        <div className="w-full md:w-auto text-[10px] font-black text-slate-600 uppercase tracking-widest md:text-right mt-10 md:mt-0">
          <span>&copy; 2024 Smart Traffic Alert System</span>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
