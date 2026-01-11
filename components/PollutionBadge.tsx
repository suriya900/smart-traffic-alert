
import React from 'react';

interface Props {
  level: number; // 0 to 100
}

const PollutionBadge: React.FC<Props> = ({ level }) => {
  const getLabel = () => {
    if (level < 30) return { text: 'Low', color: 'text-green-400', bg: 'bg-green-500/10' };
    if (level < 60) return { text: 'Moderate', color: 'text-yellow-400', bg: 'bg-yellow-500/10' };
    return { text: 'High', color: 'text-red-400', bg: 'bg-red-500/10' };
  };

  const status = getLabel();

  return (
    <div className={`px-2 py-1 rounded-md border border-slate-700 flex items-center gap-2 ${status.bg}`}>
      <i className={`fas fa-leaf text-[10px] ${status.color}`}></i>
      <span className={`text-[10px] font-bold uppercase tracking-wider ${status.color}`}>
        Pollution: {status.text}
      </span>
    </div>
  );
};

export default PollutionBadge;
