// client/src/components/Sidebar.jsx
import React from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { Home, User, Bell, Search, MessageSquare, LogOut, PlusSquare } from 'lucide-react';
import BrandLogo from './BrandLogo';

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const loggedInUsername = localStorage.getItem('username');

  // Check if the current route matches the button
  const isActive = (path) => location.pathname === path;

  const handleProfileClick = () => {
    if (loggedInUsername) {
      navigate(`/${loggedInUsername}`);
    } else {
      navigate('/login');
    }
  };

  const handleLogout = () => {
    localStorage.clear(); // Clears token, username, and userId
    navigate('/login');
  };

  // List of navigation items
  const navItems = [
    { name: 'Home', icon: Home, path: '/', action: () => navigate('/') },
    { name: 'Create Post', icon: PlusSquare, path: '/create-post', action: () => navigate('/create-post') },
    
    // CRITICAL FIX: Updated path to '/search' and action to navigate!
    { name: 'Search', icon: Search, path: '/search', action: () => navigate('/search') }, 
    
    { name: 'Messages', icon: MessageSquare, path: '/inbox', action: () => navigate('/inbox') },
    { name: 'Notifications', icon: Bell, path: '/notifications', action: () => navigate('/notifications') },
    { name: 'Profile', icon: User, path: `/${loggedInUsername}`, action: handleProfileClick },
  ];

  return (
    <aside className="hidden md:flex fixed top-0 left-0 h-screen w-72 bg-gradient-to-b from-[#111318] via-[#16181f] to-[#0d0f12] border-r border-[#d4af37]/25 shadow-[0_0_60px_rgba(0,0,0,0.7)] flex-col z-50 text-slate-100">
      
      {/* Brand Header */}
      <div className="p-6 border-b border-[#d4af37]/20 bg-[#16181f]/60 backdrop-blur-md">
        <BrandLogo className="gold text-white" />
      </div>

      {/* Main Navigation Links */}
      <div className="flex-1 py-6 px-5 space-y-2.5 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          
          return (
            <button
              key={item.name}
              onClick={item.action}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-200 group ${
                active 
                  ? 'bg-gradient-to-r from-[#d4af37] via-[#f3e5ab] to-[#c59b27] text-slate-950 font-extrabold shadow-[0_4px_25px_-4px_rgba(212,175,55,0.4)] border border-[#fef08a]/50' 
                  : 'text-slate-300 hover:text-[#f3e5ab] hover:bg-gradient-to-r hover:from-[#1f222b] hover:to-transparent border border-transparent hover:border-[#d4af37]/30'
              }`}
            >
              <Icon size={22} className={`transition-transform duration-200 group-hover:scale-110 ${active ? 'text-slate-950' : 'text-[#c5a059] group-hover:text-[#f3e5ab]'}`} />
              <span className="text-base font-semibold tracking-wide">{item.name}</span>
            </button>
          );
        })}
      </div>

      {/* Logout Button at the Bottom */}
      <div className="p-5 border-t border-[#d4af37]/20 bg-[#0d0f12]/60">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-4 px-4 py-3.5 text-[#f59e0b] hover:bg-amber-500/15 hover:text-[#fcd34d] border border-transparent hover:border-amber-500/30 rounded-2xl transition-all font-bold group"
        >
          <LogOut size={22} className="transition-transform duration-200 group-hover:-translate-x-1" />
          <span className="text-base tracking-wide">Logout</span>
        </button>
      </div>
      
    </aside>
  );
};

export default Sidebar;