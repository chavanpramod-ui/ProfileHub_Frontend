import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, Search, PlusSquare, Bell, User, LogOut } from 'lucide-react';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const currentUsername = localStorage.getItem('username');

  // --- CRITICAL: LOGOUT LOGIC ---
  const handleLogout = () => {
    // 1. Clear all saved user data from the phone
    localStorage.removeItem('token');
    localStorage.removeItem('userId');
    localStorage.removeItem('username');
    
    // 2. Send them back to the login screen
    navigate('/login');
  };

  // Define the main navigation buttons
  const navItems = [
    { path: '/', icon: Home, label: 'Home' },
    { path: '/search', icon: Search, label: 'Search' },
    { path: '/create-post', icon: PlusSquare, label: 'Post' },
    { path: '/notifications', icon: Bell, label: 'Alerts' },
    { path: `/${currentUsername}`, icon: User, label: 'Profile' },
  ];

  return (
    <div className="bg-[#111318]/95 backdrop-blur-xl border-t border-[#d4af37]/25 px-4 py-2.5 flex items-center justify-between shadow-[0_-10px_40px_rgba(0,0,0,0.6)] pb-safe text-slate-100">
      
      {/* Map through the standard navigation items */}
      {navItems.map((item) => {
        const Icon = item.icon;
        // Check if this button matches the page we are currently on
        const isActive = location.pathname === item.path;
        
        return (
          <button
            key={item.label}
            onClick={() => navigate(item.path)}
            className={`flex flex-col items-center p-2 rounded-xl transition-all ${
              isActive ? 'text-[#f3e5ab] bg-gradient-to-tr from-[#d4af37]/20 to-[#aa7c11]/20 font-bold scale-105 border border-[#d4af37]/40' : 'text-slate-300 hover:text-[#f3e5ab] hover:bg-[#1f222b]/60'
            }`}
          >
            <Icon size={22} strokeWidth={isActive ? 2.5 : 2} />
          </button>
        );
      })}
      
      {/* --- MOBILE LOGOUT BUTTON --- */}
      <div className="w-[1px] h-6 bg-[#d4af37]/20 mx-1"></div> {/* Separator Line */}
      
      <button
        onClick={handleLogout}
        className="flex flex-col items-center p-2 text-[#f59e0b] hover:text-[#fcd34d] hover:bg-amber-500/15 rounded-xl transition-all"
        title="Logout"
      >
        <LogOut size={22} strokeWidth={2.5} />
      </button>

    </div>
  );
};

export default Navbar;