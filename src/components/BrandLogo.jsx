import React from 'react';
import logo from '../assets/logo.png';

const BrandLogo = ({ label = true, className = '' }) => {
  const isDark = className.includes('text-white');
  return (
    <div className={`flex items-center gap-3 ${className}`}>
      <div className="flex items-center justify-center rounded-2xl bg-gradient-to-tr from-blue-600 to-indigo-500 p-2.5 shadow-lg shadow-blue-500/25 border border-white/20">
        <img src={logo} alt="Profile Hub logo" className="h-10 w-10 object-contain brightness-110" />
      </div>
      {label && (
        <div>
          <p className={`text-xl font-black tracking-tight leading-none ${isDark ? 'text-white' : 'text-slate-950'}`}>Profile Hub</p>
          <p className={`text-[10px] font-bold uppercase tracking-[0.24em] mt-1 ${isDark ? 'text-sky-300' : 'text-slate-500'}`}>Your professional platform</p>
        </div>
      )}
    </div>
  );
};

export default BrandLogo;
