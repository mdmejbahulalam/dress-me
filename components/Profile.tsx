
import React, { useState } from 'react';
import { User } from '../types';

interface ProfileProps {
  user: User;
  onUpdate: (user: User) => void;
}

export const Profile: React.FC<ProfileProps> = ({ user, onUpdate }) => {
  const [name, setName] = useState(user.name || '');

  const handleSave = () => {
    onUpdate({ ...user, name });
    alert("Profile Updated Successfully");
  };

  return (
    <div className="max-w-5xl mx-auto py-12 px-6">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Left Side: Account Info */}
        <div className="lg:w-1/3 space-y-8">
          <div className="bg-zinc-900/50 p-8 rounded-[2.5rem] border border-zinc-800 backdrop-blur-sm">
            <div className="flex flex-col items-center mb-8">
              <div className="w-24 h-24 rounded-full bg-gradient-to-tr from-amber-500 to-amber-700 flex items-center justify-center text-black font-black text-3xl mb-4">
                {user.email[0].toUpperCase()}
              </div>
              <h2 className="text-xl font-display text-white">{user.name || 'Digital Persona'}</h2>
              <p className="text-zinc-500 text-xs font-mono mt-1">{user.email}</p>
            </div>

            <div className="space-y-6">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-zinc-600 uppercase tracking-widest">Display Name</label>
                <input 
                  type="text" 
                  value={name}
                  onChange={e => setName(e.target.value)}
                  className="w-full bg-black border border-zinc-800 rounded-xl px-4 py-3 text-white outline-none focus:border-amber-500 transition-all"
                  placeholder="Enter your name"
                />
              </div>
              <button 
                onClick={handleSave}
                className="w-full py-3 bg-amber-500 text-black font-black rounded-xl hover:bg-amber-400 transition-all uppercase text-sm tracking-widest"
              >
                Save Profile
              </button>
            </div>
          </div>

          <div className="bg-zinc-900 border border-zinc-800 rounded-[2rem] p-8 text-center">
            <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-2">Available Balance</p>
            <p className="text-4xl font-black text-white">{user.balance} <span className="text-amber-500 text-lg">BDT</span></p>
          </div>
        </div>

        {/* Right Side: Transactions */}
        <div className="lg:w-2/3">
          <section className="bg-zinc-900 rounded-[2.5rem] border border-zinc-800 overflow-hidden shadow-2xl">
            <div className="p-8 border-b border-zinc-800">
              <h3 className="text-xl font-display text-white">Transaction Registry</h3>
              <p className="text-zinc-500 text-sm font-light mt-1">A detailed log of your digital fashion investments.</p>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-black/40 text-zinc-600 text-[10px] uppercase tracking-widest font-bold">
                  <tr>
                    <th className="px-8 py-4">ID</th>
                    <th className="px-8 py-4">Service</th>
                    <th className="px-8 py-4">Amount</th>
                    <th className="px-8 py-4">Status</th>
                    <th className="px-8 py-4">Date</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-zinc-800/50">
                  {user.transactions.length > 0 ? (
                    user.transactions.map((tx) => (
                      <tr key={tx.id} className="text-xs text-zinc-300 hover:bg-white/[0.02] transition-colors">
                        <td className="px-8 py-5 font-mono text-[10px] text-zinc-500">{tx.id}</td>
                        <td className="px-8 py-5">
                          <span className={`px-2 py-1 rounded-md font-bold ${
                            tx.type === 'TOPUP' ? 'text-amber-500' : 'text-zinc-300'
                          }`}>
                            {tx.type === 'TOPUP' ? 'Balance Topup' : tx.type === 'TRY_ON' ? 'Virtual Try-On' : 'Fit Analysis'}
                          </span>
                        </td>
                        <td className="px-8 py-5 font-black text-white">
                          {tx.type === 'TOPUP' ? '+' : '-'}{tx.amount} BDT
                        </td>
                        <td className="px-8 py-5">
                          <span className="text-emerald-500 font-bold tracking-tighter">SUCCESS</span>
                        </td>
                        <td className="px-8 py-5 text-zinc-500 whitespace-nowrap">{tx.date}</td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={5} className="px-8 py-20 text-center text-zinc-600 italic">
                        No transactions found in your registry.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};
