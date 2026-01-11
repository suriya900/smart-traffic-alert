
import React from 'react';

interface Props {
  className?: string;
}

const Logo: React.FC<Props> = ({ className = "w-10 h-10" }) => {
  return (
    <div className={`${className} flex items-center justify-center`}>
      <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
        {/* Background Circle */}
        <circle cx="50" cy="50" r="48" fill="white" />
        
        {/* Top Gradient Ribbon (V-shape) */}
        <path d="M40 30L50 40L60 30L65 35L50 50L35 35L40 30Z" fill="url(#ribbonGradient)" />
        
        {/* Text SMART TRAFFIC */}
        <text x="50" y="46" textAnchor="middle" fill="#003B46" style={{ font: 'bold 12px sans-serif', letterSpacing: '0.1em' }}>SMART</text>
        <text x="50" y="58" textAnchor="middle" fill="#003B46" style={{ font: 'bold 12px sans-serif', letterSpacing: '0.1em' }}>TRAFFIC</text>
        
        {/* Decorative Icons & Lines (Simplified from image) */}
        {/* Left Icon (Stick with Circle) */}
        <circle cx="25" cy="40" r="5" stroke="#003B46" strokeWidth="1.5" />
        <line x1="25" y1="45" x2="25" y2="70" stroke="#003B46" strokeWidth="1.5" />
        <rect x="20" y="50" width="10" height="4" rx="2" fill="#94C11F" />
        
        {/* Right Icon (Directional Arrow) */}
        <path d="M75 55L85 50L75 45V55Z" fill="#003B46" />
        <line x1="75" y1="40" x2="75" y2="70" stroke="#003B46" strokeWidth="1.5" />
        
        {/* Bottom Connection Symbol */}
        <rect x="40" y="65" width="20" height="10" rx="4" fill="#94C11F" />
        <line x1="45" y1="70" x2="55" y2="70" stroke="white" strokeWidth="1" strokeDasharray="2 1" />
        
        {/* Horizontal Flow Lines */}
        <line x1="15" y1="75" x2="85" y2="75" stroke="#003B46" strokeWidth="2" />
        <line x1="15" y1="78" x2="85" y2="78" stroke="#003B46" strokeWidth="1" />
        
        <defs>
          <linearGradient id="ribbonGradient" x1="35" y1="30" x2="65" y2="50" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#94C11F" />
            <stop offset="100%" stopColor="#00A0E3" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};

export default Logo;
