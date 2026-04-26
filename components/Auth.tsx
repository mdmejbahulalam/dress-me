
import React, { useState } from 'react';
import { AppMode, User } from '../types';

interface AuthProps {
  mode: AppMode;
  setMode: (mode: AppMode) => void;
  onAuth: (user: User) => void;
}

export const Auth: React.FC<AuthProps> = ({ mode, setMode, onAuth }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Simulate auth
    const user: User = {
      id: Math.random().toString(36).substr(2, 9),
      email,
      name: name || email.split('@')[0],
      role: email === 'admin@dressme.com' ? 'ADMIN' : 'USER',
      balance: 150,
      transactions: [{
        id: 'INIT-TXN-001',
        type: 'TOPUP',
        amount: 150,
        date: new Date().toLocaleString(),
        status: 'SUCCESS'
      }]
    };
    
    localStorage.setItem('dress_me_user', JSON.stringify(user));
    onAuth(user);
  };

  return (
    <div className="max-w-md mx-auto py-20 px-6">
      <div className="bg-zinc-900 p-10 rounded-[2.5rem] border border-zinc-800 shadow-2xl">
        <h2 className="text-3xl font-display mb-2 text-white">
          {mode === AppMode.LOGIN ? 'Welcome Back' : 'Create Account'}
        </h2>
        <p className="text-zinc-500 mb-8 text-sm">
          {mode === AppMode.LOGIN ? 'Please enter your credentials' : 'Join the elite fashion digital community'}
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          {mode === AppMode.SIGNUP && (
            <div className="space-y-1">
              <label className="text-xs font-bold text-zinc-500 uppercase">Full Name</label>
              <input 
                required
                type="text" 
                value={name}
                onChange={e => setName(e.target.value)}
                className="w-full bg-black border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:border-amber-500 outline-none transition-all"
                placeholder="John Doe"
              />
            </div>
          )}
          <div className="space-y-1">
            <label className="text-xs font-bold text-zinc-500 uppercase">Email</label>
            <input 
              required
              type="email" 
              value={email}
              onChange={e => setEmail(e.target.value)}
              className="w-full bg-black border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:border-amber-500 outline-none transition-all"
              placeholder="you@example.com"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-bold text-zinc-500 uppercase">Password</label>
            <input 
              required
              type="password" 
              value={password}
              onChange={e => setPassword(e.target.value)}
              className="w-full bg-black border border-zinc-800 rounded-2xl px-5 py-4 text-white focus:border-amber-500 outline-none transition-all"
              placeholder="••••••••"
            />
          </div>
          
          <button className="w-full py-5 bg-amber-500 text-black font-black rounded-2xl hover:bg-amber-400 transition-all shadow-lg shadow-amber-500/10">
            {mode === AppMode.LOGIN ? 'Login' : 'Sign Up'}
          </button>
        </form>

        <div className="mt-8 text-center">
          <button 
            onClick={() => setMode(mode === AppMode.LOGIN ? AppMode.SIGNUP : AppMode.LOGIN)}
            className="text-sm text-zinc-500 hover:text-white transition-colors"
          >
            {mode === AppMode.LOGIN ? "Don't have an account? Sign Up" : "Already have an account? Login"}
          </button>
        </div>
      </div>
    </div>
  );
};
