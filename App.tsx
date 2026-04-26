
import React, { useState, useEffect } from 'react';
import { Navbar } from './components/Navbar';
import { Home } from './components/Home';
import { FitEngine } from './components/FitEngine';
import { Auth } from './components/Auth';
import { AdminDashboard } from './components/AdminDashboard';
import { Profile } from './components/Profile';
import { PaymentModal } from './components/PaymentModal';
import { AppMode, User, Transaction } from './types';

const App: React.FC = () => {
  const [mode, setMode] = useState<AppMode>(AppMode.HOME);
  const [user, setUser] = useState<User | null>(null);
  const [showPayment, setShowPayment] = useState(false);

  // Sync user with local storage
  useEffect(() => {
    const savedUser = localStorage.getItem('dress_me_user');
    if (savedUser) {
      setUser(JSON.parse(savedUser));
    }
  }, []);

  const updateUserData = (updatedUser: User) => {
    setUser(updatedUser);
    localStorage.setItem('dress_me_user', JSON.stringify(updatedUser));
  };

  const handleLogout = () => {
    setUser(null);
    localStorage.removeItem('dress_me_user');
    setMode(AppMode.HOME);
  };

  const deductCredits = (amount: number, type: 'TRY_ON' | 'ANALYZE'): boolean => {
    if (!user) {
      setMode(AppMode.LOGIN);
      return false;
    }
    if (user.balance >= amount) {
      const newTransaction: Transaction = {
        id: Math.random().toString(36).substr(2, 9).toUpperCase(),
        type,
        amount,
        date: new Date().toLocaleString(),
        status: 'SUCCESS'
      };
      updateUserData({
        ...user,
        balance: user.balance - amount,
        transactions: [newTransaction, ...user.transactions]
      });
      return true;
    }
    alert("Insufficient Balance. Please top up at least 15 Taka.");
    setShowPayment(true);
    return false;
  };

  const handleTopUp = (amount: number) => {
    if (!user) return;
    const newTransaction: Transaction = {
      id: `TXN-${Math.random().toString(36).substr(2, 6).toUpperCase()}`,
      type: 'TOPUP',
      amount,
      date: new Date().toLocaleString(),
      status: 'SUCCESS'
    };
    updateUserData({
      ...user,
      balance: user.balance + amount,
      transactions: [newTransaction, ...user.transactions]
    });
    setShowPayment(false);
  };

  const renderContent = () => {
    switch (mode) {
      case AppMode.HOME:
        return <Home onStart={() => setMode(AppMode.PRODUCT)} />;
      case AppMode.PRODUCT:
        return (
          <FitEngine 
            user={user} 
            balance={user?.balance || 0} 
            onDeduct={deductCredits} 
            onAddBalance={() => setShowPayment(true)} 
          />
        );
      case AppMode.LOGIN:
      case AppMode.SIGNUP:
        return <Auth mode={mode} setMode={setMode} onAuth={(u) => { setUser(u); setMode(AppMode.HOME); }} />;
      case AppMode.ADMIN:
        return user?.role === 'ADMIN' ? <AdminDashboard /> : <div className="p-20 text-center">Unauthorized Access</div>;
      case AppMode.PROFILE:
        return user ? <Profile user={user} onUpdate={updateUserData} /> : <Auth mode={AppMode.LOGIN} setMode={setMode} onAuth={(u) => { setUser(u); setMode(AppMode.HOME); }} />;
      case AppMode.ABOUT:
        return (
          <div className="max-w-4xl mx-auto py-20 px-6 text-center">
            <h1 className="text-5xl font-display mb-10 text-amber-500">About Dress Me</h1>
            <p className="text-xl text-zinc-400 leading-relaxed mb-8">
              We are pioneers in AI Fashion Technology, bridging the gap between physical fitting rooms and digital shopping.
              Our mission is to reduce returns and empower users with confidence in their style.
            </p>
          </div>
        );
      case AppMode.CONTACT:
        return (
          <div className="max-w-4xl mx-auto py-20 px-6">
            <h1 className="text-5xl font-display mb-10 text-center text-amber-500">Get In Touch</h1>
            <div className="bg-zinc-900 p-10 rounded-3xl border border-zinc-800">
              <form className="space-y-6">
                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-2">Full Name</label>
                  <input type="text" className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-3 focus:border-amber-500 outline-none text-white" />
                </div>
                <div>
                  <label className="block text-sm font-medium text-zinc-400 mb-2">Email Address</label>
                  <input type="email" className="w-full bg-black border border-zinc-700 rounded-xl px-4 py-3 focus:border-amber-500 outline-none text-white" />
                </div>
                <button className="w-full py-4 bg-amber-500 text-black font-bold rounded-xl hover:bg-amber-400 transition-all">Send Message</button>
              </form>
            </div>
          </div>
        );
      default:
        return <Home onStart={() => setMode(AppMode.PRODUCT)} />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col bg-black selection:bg-amber-500/30">
      <Navbar 
        activeMode={mode} 
        setMode={setMode} 
        user={user} 
        onLogout={handleLogout} 
        balance={user?.balance || 0}
      />
      
      <main className="flex-grow pt-16">
        {renderContent()}
      </main>

      {showPayment && (
        <PaymentModal onClose={() => setShowPayment(false)} onConfirm={handleTopUp} />
      )}

      <footer className="bg-black border-t border-zinc-900 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="text-2xl font-display text-white">Dress Me.</div>
          <p className="text-zinc-600 text-xs tracking-widest uppercase">&copy; 2025 Dress Me. All Rights Reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default App;
