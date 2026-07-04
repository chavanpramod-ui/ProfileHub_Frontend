import React from 'react';
import logo from '../assets/logo.png';

const BrandLogo = ({ label = true, className = '' }) => {
  const isDark = className.includes('text-white') || className.includes('gold');
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className={`flex items-center justify-center rounded-2xl p-2.5 shadow-lg border transition-all ${
        isDark 
          ? 'bg-gradient-to-tr from-[#d4af37] via-[#f3e5ab] to-[#aa7c11] shadow-amber-500/30 border-[#fef08a]/50' 
          : 'bg-gradient-to-tr from-blue-600 to-indigo-500 shadow-blue-500/25 border-white/20'
      }`}>
        <img src={logo} alt="Profile Hub logo" className="h-10 w-10 object-contain drop-shadow-[0_2px_4px_rgba(0,0,0,0.3)]" />
      </div>
      {label && (
        <div>
          <p className={`text-xl font-black tracking-tight leading-none ${
            isDark ? 'text-transparent bg-clip-text bg-gradient-to-r from-slate-100 via-slate-200 to-slate-400' : 'text-slate-950'
          }`}>Profile Hub</p>
          <p className={`text-[10px] font-bold uppercase tracking-[0.24em] mt-1 ${
            isDark ? 'text-[#e5c158]' : 'text-slate-500'
          }`}>Your professional platform</p>
        </div>
      )}
    </div>
  );
};

export default BrandLogo;
