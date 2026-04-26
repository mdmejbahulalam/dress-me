
import React, { useState } from 'react';

interface PaymentModalProps {
  onClose: () => void;
  onConfirm: (amount: number) => void;
}

export const PaymentModal: React.FC<PaymentModalProps> = ({ onClose, onConfirm }) => {
  const [step, setStep] = useState(1);
  const [amount, setAmount] = useState(100);
  const [pin, setPin] = useState('');

  return (
    <div className="fixed inset-0 z-[200] flex items-center justify-center p-6 bg-black/90 backdrop-blur-md">
      <div className="max-w-md w-full bg-[#E2136E] rounded-3xl overflow-hidden shadow-2xl animate-in zoom-in-95 duration-300">
        {/* Header */}
        <div className="bg-white p-4 flex justify-between items-center">
          <img src="https://www.logo.wine/a/logo/BKash/BKash-bKash-Logo.wine.svg" alt="bkash" className="h-10" />
          <button onClick={onClose} className="text-zinc-400 hover:text-black transition-colors">
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" /></svg>
          </button>
        </div>

        {/* Body */}
        <div className="p-8 space-y-8 text-white">
          {step === 1 ? (
            <>
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-2">Merchant Payment</h3>
                <p className="text-white/80 text-sm">Recipient: Dress Me HQ</p>
              </div>
              <div className="space-y-4">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold uppercase tracking-widest text-white/70">Top Up Amount (BDT)</label>
                  <input 
                    type="number" 
                    value={amount}
                    onChange={e => setAmount(Number(e.target.value))}
                    className="w-full bg-white/10 border border-white/20 rounded-xl px-5 py-4 text-3xl font-black text-white outline-none focus:bg-white/20"
                  />
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {[100, 500, 1000].map(val => (
                    <button 
                      key={val}
                      onClick={() => setAmount(val)}
                      className={`py-2 rounded-lg border border-white/20 text-xs font-bold transition-all ${
                        amount === val ? 'bg-white text-[#E2136E]' : 'hover:bg-white/10'
                      }`}
                    >
                      {val} BDT
                    </button>
                  ))}
                </div>
              </div>
              <button 
                onClick={() => setStep(2)}
                className="w-full py-4 bg-white text-[#E2136E] font-black rounded-xl text-lg hover:bg-zinc-100 transition-all shadow-xl"
              >
                Proceed to Payment
              </button>
            </>
          ) : (
            <>
              <div className="text-center">
                <p className="text-white/70 text-xs uppercase tracking-widest mb-1">Confirming Amount</p>
                <p className="text-4xl font-black text-white">{amount} BDT</p>
              </div>
              <div className="space-y-4 bg-black/10 p-6 rounded-2xl border border-white/10">
                <label className="text-xs font-bold text-white/70 block mb-2">Enter Bkash PIN</label>
                <input 
                  type="password" 
                  maxLength={5}
                  value={pin}
                  onChange={e => setPin(e.target.value)}
                  className="w-full bg-white text-black border-none rounded-xl px-5 py-4 text-center text-3xl font-bold tracking-[1em] outline-none"
                  placeholder="•••••"
                />
                <p className="text-[10px] text-white/50 text-center uppercase tracking-tighter">Your PIN is encrypted and never stored.</p>
              </div>
              <div className="flex gap-4">
                <button 
                  onClick={() => setStep(1)}
                  className="flex-1 py-4 border border-white/30 text-white font-bold rounded-xl hover:bg-white/10 transition-all"
                >
                  Back
                </button>
                <button 
                  disabled={pin.length < 5}
                  onClick={() => onConfirm(amount)}
                  className="flex-[2] py-4 bg-white text-[#E2136E] font-black rounded-xl hover:bg-zinc-100 transition-all shadow-xl disabled:opacity-50"
                >
                  Pay Now
                </button>
              </div>
            </>
          )}
        </div>

        {/* Footer */}
        <div className="bg-[#B00D56] py-3 text-center text-[10px] text-white/50 uppercase tracking-[0.2em] font-bold">
          SECURE BANKING PARTNER
        </div>
      </div>
    </div>
  );
};
