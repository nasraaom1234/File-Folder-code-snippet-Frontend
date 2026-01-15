import React from 'react';
import { Globe, Check } from 'lucide-react';

const options = [
  { label: 'English Only', value: 'English', desc: 'Technical English' },
  { label: 'Af-Soomaali Keliya', value: 'Somali', desc: 'Sharaxaad dhamaystiran' },
  { label: 'English + Somali', value: 'Both', desc: 'Combined insights' }
];

const AILanguageSelector = ({ current, onChange }) => {
  return (
    <div className="flex flex-col sm:flex-row items-center gap-3 bg-white/5 p-1.5 rounded-2xl border border-white/10 shadow-2xl overflow-hidden">
      {options.map((opt) => (
        <button
          key={opt.value}
          onClick={() => onChange(opt.value)}
          className={`relative flex items-center gap-3 px-5 py-2.5 rounded-xl transition-all duration-500 group overflow-hidden
                        ${current === opt.value
              ? 'bg-brand-primary text-white shadow-lg shadow-brand-primary/20 scale-100'
              : 'hover:bg-white/5 text-gray-400 hover:text-white scale-95 hover:scale-100'}
                    `}
        >
          {current === opt.value && (
            <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent animate-shimmer"></div>
          )}
          <div className={`p-1.5 rounded-lg transition-colors
                        ${current === opt.value ? 'bg-white/20' : 'bg-white/5 group-hover:bg-white/10'}
                    `}>
            {opt.value === 'English' ? <Globe size={14} /> :
              opt.value === 'Somali' ? <Globe size={14} className="text-emerald-400" /> :
                <Globe size={14} className="text-cyan-400" />}
          </div>
          <div className="text-left">
            <p className="text-[10px] font-black uppercase tracking-widest leading-none">{opt.label}</p>
            <p className={`text-[8px] font-bold mt-1 opacity-60 leading-none
                             ${current === opt.value ? 'text-white' : 'text-gray-500'}
                        `}>{opt.desc}</p>
          </div>
          {current === opt.value && <Check size={12} className="ml-1 animate-scale-in" />}
        </button>
      ))}
    </div>
  );
};

export default AILanguageSelector;