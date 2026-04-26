
import React from 'react';
import { AppMode, User } from '../types';

interface NavbarProps {
  activeMode: AppMode;
  setMode: (mode: AppMode) => void;
  user: User | null;
  onLogout: () => void;
  balance: number;
}

export const Navbar: React.FC<NavbarProps> = ({ activeMode, setMode, user, onLogout, balance }) => {
  return (
    <header className="fixed top-0 left-0 right-0 z-[100] backdrop-blur-xl bg-black/80 border-b border-zinc-900">
      <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between">
        <div 
          className="text-2xl font-display text-white cursor-pointer select-none"
          onClick={() => setMode(AppMode.HOME)}
        >
          Dress Me<span className="text-amber-500">.</span>
        </div>

        <nav className="hidden md:flex items-center gap-8">
          {[
            { id: AppMode.HOME, label: 'Home' },
            { id: AppMode.PRODUCT, label: 'The Product' },
            { id: AppMode.ABOUT, label: 'About Us' },
            { id: AppMode.CONTACT, label: 'Contact Us' },
          ].map((item) => (
            <button
              key={item.id}
              onClick={() => setMode(item.id)}
              className={`text-sm font-medium transition-all hover:text-white ${
                activeMode === item.id ? 'text-amber-500' : 'text-zinc-500'
              }`}
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="flex items-center gap-4">
          {user ? (
            <div className="flex items-center gap-6">
              <div 
                className="bg-zinc-900 border border-zinc-800 rounded-full px-4 py-1.5 flex items-center gap-2 cursor-pointer hover:border-amber-500/30 transition-all"
                onClick={() => setMode(AppMode.PROFILE)}
              >
                <span className="text-amber-500 text-xs font-bold">{balance} Taka</span>
              </div>
              <div className="flex items-center gap-4">
                <button 
                  onClick={() => setMode(AppMode.PROFILE)}
                  className="flex items-center gap-3 group"
                >
                  <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-amber-500 to-amber-700 flex items-center justify-center text-black font-bold text-xs group-hover:scale-110 transition-transform">
                    {user.email[0].toUpperCase()}
                  </div>
                  <span className="text-xs font-semibold text-zinc-400 group-hover:text-white transition-colors">{user.name || 'User'}</span>
                </button>
                <div className="w-[1px] h-4 bg-zinc-800"></div>
                <button 
                  onClick={onLogout}
                  className="text-xs font-semibold text-zinc-600 hover:text-red-400 transition-colors"
                >
                  Logout
                </button>
                {user.role === 'ADMIN' && (
                  <button 
                    onClick={() => setMode(AppMode.ADMIN)}
                    className="text-xs font-black text-amber-500 uppercase tracking-tighter"
                  >
                    Admin
                  </button>
                )}
              </div>
            </div>
          ) : (
            <div className="flex items-center gap-2">
              <button 
                onClick={() => setMode(AppMode.LOGIN)}
                className="text-sm font-medium text-white px-4 py-2 hover:text-amber-500 transition-colors"
              >
                Login
              </button>
              <button 
                onClick={() => setMode(AppMode.SIGNUP)}
                className="bg-white text-black text-sm font-bold px-5 py-2 rounded-full hover:bg-amber-500 transition-all"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
};
