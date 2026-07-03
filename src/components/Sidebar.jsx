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
    <aside className="hidden md:flex fixed top-0 left-0 h-screen w-72 bg-gradient-to-b from-slate-900 via-[#0a1120] to-slate-950 border-r border-slate-800/80 shadow-[0_0_50px_rgba(0,0,0,0.6)] flex-col z-50 text-slate-100">
      
      {/* Brand Header */}
      <div className="p-6 border-b border-slate-800/80 bg-slate-900/50 backdrop-blur-md">
        <BrandLogo className="text-white" />
      </div>

      {/* Main Navigation Links */}
      <div className="flex-1 py-6 px-5 space-y-2 overflow-y-auto">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = isActive(item.path);
          
          return (
            <button
              key={item.name}
              onClick={item.action}
              className={`w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl transition-all duration-200 group ${
                active 
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white font-bold shadow-lg shadow-blue-600/30 border border-blue-400/30' 
                  : 'text-slate-200 hover:bg-slate-800/60 hover:text-white border border-transparent'
              }`}
            >
              <Icon size={22} className={`transition-transform duration-200 group-hover:scale-110 ${active ? 'text-white' : 'text-sky-400 group-hover:text-sky-300'}`} />
              <span className="text-base font-semibold tracking-wide">{item.name}</span>
            </button>
          );
        })}
      </div>

      {/* Logout Button at the Bottom */}
      <div className="p-5 border-t border-slate-800/80 bg-slate-950/40">
        <button 
          onClick={handleLogout}
          className="w-full flex items-center gap-4 px-4 py-3.5 text-rose-400 hover:bg-rose-500/15 hover:text-rose-300 border border-transparent hover:border-rose-500/30 rounded-2xl transition-all font-bold group"
        >
          <LogOut size={22} className="transition-transform duration-200 group-hover:-translate-x-1" />
          <span className="text-base tracking-wide">Logout</span>
        </button>
      </div>
      
    </aside>
  );
};

export default Sidebar;