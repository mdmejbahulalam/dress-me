
import React, { useState } from 'react';

export const AdminDashboard: React.FC = () => {
  const [activeTab, setActiveTab] = useState('Overview');

  const stats = [
    { label: 'Total Revenue', value: '45,230 BDT', change: '+12%', color: 'text-amber-500' },
    { label: 'Total Generations', value: '3,015', change: '+5.4%', color: 'text-white' },
    { label: 'Active Users', value: '842', change: '+18%', color: 'text-white' },
    { label: 'Failed Ops', value: '12', change: '-2%', color: 'text-red-500' },
  ];

  const transactions = [
    { user: 'rahim@example.com', type: 'Try-On', amount: '15 BDT', status: 'Success', date: '2 mins ago' },
    { user: 'karim@test.com', type: 'Analyze', amount: '15 BDT', status: 'Success', date: '10 mins ago' },
    { user: 'anonymous_9', type: 'Try-On', amount: '15 BDT', status: 'Failed', date: '1 hour ago' },
  ];

  return (
    <div className="max-w-7xl mx-auto px-6 py-12 flex gap-10">
      {/* Sidebar */}
      <aside className="w-64 space-y-2">
        {['Overview', 'User Management', 'Transactions', 'API Settings', 'Support Tickets'].map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={`w-full text-left px-6 py-3 rounded-xl text-sm font-bold transition-all ${
              activeTab === tab ? 'bg-amber-500 text-black' : 'text-zinc-500 hover:text-white hover:bg-zinc-900'
            }`}
          >
            {tab}
          </button>
        ))}
      </aside>

      {/* Main Content */}
      <div className="flex-grow space-y-10">
        <header className="flex justify-between items-center">
          <h1 className="text-4xl font-display text-white">Admin Hub</h1>
          <div className="bg-zinc-900 px-4 py-2 rounded-xl text-zinc-500 text-xs font-mono">
            System Status: <span className="text-emerald-500 font-bold">ONLINE</span>
          </div>
        </header>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map(stat => (
            <div key={stat.label} className="bg-zinc-900 p-6 rounded-3xl border border-zinc-800">
              <p className="text-zinc-600 text-xs font-bold uppercase mb-2 tracking-widest">{stat.label}</p>
              <p className={`text-2xl font-black ${stat.color}`}>{stat.value}</p>
              <p className="text-[10px] text-zinc-500 mt-2">{stat.change} vs last month</p>
            </div>
          ))}
        </div>

        <section className="bg-zinc-900 rounded-[2.5rem] border border-zinc-800 overflow-hidden">
          <div className="px-8 py-6 border-b border-zinc-800 flex justify-between items-center">
            <h2 className="text-lg font-bold text-white">Recent Activity</h2>
            <button className="text-amber-500 text-xs font-bold">View All Log</button>
          </div>
          <table className="w-full text-left">
            <thead className="bg-black/20 text-zinc-500 text-[10px] uppercase tracking-widest font-bold">
              <tr>
                <th className="px-8 py-4">User Email</th>
                <th className="px-8 py-4">Action</th>
                <th className="px-8 py-4">Revenue</th>
                <th className="px-8 py-4">Status</th>
                <th className="px-8 py-4">Time</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-zinc-800">
              {transactions.map((tx, i) => (
                <tr key={i} className="text-sm text-zinc-300 hover:bg-white/[0.02] transition-colors">
                  <td className="px-8 py-6 font-medium">{tx.user}</td>
                  <td className="px-8 py-6">{tx.type}</td>
                  <td className="px-8 py-6 text-white font-bold">{tx.amount}</td>
                  <td className="px-8 py-6">
                    <span className={`px-2 py-1 rounded-md text-[10px] font-bold uppercase ${
                      tx.status === 'Success' ? 'bg-emerald-500/10 text-emerald-500' : 'bg-red-500/10 text-red-500'
                    }`}>
                      {tx.status}
                    </span>
                  </td>
                  <td className="px-8 py-6 text-zinc-500">{tx.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </section>
      </div>
    </div>
  );
};
