
import React from 'react';

export const Home: React.FC<{ onStart: () => void }> = ({ onStart }) => {
  return (
    <div className="relative">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
        {/* Abstract Background Decoration */}
        <div className="absolute top-1/4 left-1/4 w-[600px] h-[600px] bg-amber-600/5 rounded-full blur-[140px] -z-10 animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-[500px] h-[500px] bg-indigo-600/5 rounded-full blur-[140px] -z-10 animate-pulse delay-700"></div>

        <div className="max-w-6xl space-y-10">
          <div className="flex justify-center animate-in fade-in slide-in-from-top-4 duration-1000">
            <span className="inline-flex items-center gap-2 py-2 px-6 rounded-full bg-zinc-900 border border-zinc-800 text-[10px] font-bold text-amber-500 uppercase tracking-[0.3em]">
              <span className="w-1.5 h-1.5 bg-amber-500 rounded-full animate-ping"></span>
              The Future of Haute Couture
            </span>
          </div>
          
          <h1 className="text-6xl md:text-[9rem] font-display text-white leading-[0.9] animate-in fade-in slide-in-from-bottom-6 duration-1000 tracking-tighter">
            Digital <span className="text-transparent bg-clip-text bg-gradient-to-b from-amber-100 to-amber-600">Elegance</span>.
          </h1>
          
          <p className="text-xl md:text-2xl text-zinc-400 max-w-3xl mx-auto leading-relaxed animate-in fade-in slide-in-from-bottom-8 duration-1000 delay-200 font-light">
            Beyond the fitting room. A bespoke AI experience that masters fabric drape, skin-accurate lighting, and architectural fit.
          </p>
          
          <div className="flex flex-col sm:flex-row gap-8 justify-center pt-8 animate-in fade-in slide-in-from-bottom-10 duration-1000 delay-300">
            <button 
              onClick={onStart}
              className="px-14 py-6 bg-amber-500 text-black font-black text-xl rounded-2xl hover:bg-amber-400 hover:scale-[1.02] active:scale-95 transition-all shadow-2xl shadow-amber-500/20 uppercase tracking-widest"
            >
              Start Experience — 15 BDT
            </button>
            <button className="px-14 py-6 bg-transparent text-white border border-zinc-700 font-bold text-xl rounded-2xl hover:bg-zinc-900/50 transition-all uppercase tracking-widest">
              View Collection
            </button>
          </div>
        </div>
      </section>

      {/* The Process Section */}
      <section className="bg-zinc-950 py-32 border-y border-zinc-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-sm font-black text-amber-500 uppercase tracking-[0.5em] mb-4">The Methodology</h2>
            <p className="text-5xl font-display text-white">Three Steps to Perfection.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
            <div className="relative group">
              <span className="text-[12rem] font-display text-zinc-900 absolute -top-24 -left-10 z-0 select-none group-hover:text-amber-500/10 transition-colors">01</span>
              <div className="relative z-10 space-y-4">
                <h3 className="text-2xl font-bold text-white uppercase tracking-wider">Identity Capture</h3>
                <p className="text-zinc-500 leading-relaxed font-light">Upload a high-resolution portrait. Our AI maps 128 anatomical markers to build your digital silhouette.</p>
              </div>
            </div>
            <div className="relative group">
              <span className="text-[12rem] font-display text-zinc-900 absolute -top-24 -left-10 z-0 select-none group-hover:text-amber-500/10 transition-colors">02</span>
              <div className="relative z-10 space-y-4">
                <h3 className="text-2xl font-bold text-white uppercase tracking-wider">Fabric Synthesis</h3>
                <p className="text-zinc-500 leading-relaxed font-light">Select any garment. We simulate every thread, fold, and shadow using boutique-grade physics engines.</p>
              </div>
            </div>
            <div className="relative group">
              <span className="text-[12rem] font-display text-zinc-900 absolute -top-24 -left-10 z-0 select-none group-hover:text-amber-500/10 transition-colors">03</span>
              <div className="relative z-10 space-y-4">
                <h3 className="text-2xl font-bold text-white uppercase tracking-wider">Couture Report</h3>
                <p className="text-zinc-500 leading-relaxed font-light">Receive a photorealistic mirror view and a master-class fit diagnosis for total shopping confidence.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* The Experience Section */}
      <section className="py-40 px-6 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
          <div className="space-y-8">
            <h2 className="text-5xl font-display text-white leading-tight">Mastering the Art of <br /> Digital Drapery.</h2>
            <p className="text-lg text-zinc-500 font-light leading-loose">
              Luxury isn't just about the fabric; it's about the fall. Dress Me uses proprietary neural networks to understand how weight, tension, and texture interact with the human form. Whether it's the crisp edge of a tailored suit or the fluid ripple of a silk gown, we render it with flawless studio accuracy.
            </p>
            <div className="space-y-4 pt-4">
              {[
                "Neural Mesh Processing (12.4M Parameters)",
                "Studio-Grade Ray Tracing Shadows",
                "Skin Micro-Texture Preservation",
                "Automated Architectural Fit Reports"
              ].map(feat => (
                <div key={feat} className="flex items-center gap-4 text-zinc-300">
                  <div className="w-5 h-[1px] bg-amber-500"></div>
                  <span className="text-xs font-bold uppercase tracking-widest">{feat}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="relative">
            <div className="aspect-[4/5] bg-zinc-900 rounded-[3rem] border border-zinc-800 overflow-hidden group">
               <img 
                 src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=800&q=80" 
                 alt="Luxury Fashion" 
                 className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000" 
               />
               <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent"></div>
               <div className="absolute bottom-10 left-10 right-10 p-8 bg-black/40 backdrop-blur-xl border border-white/10 rounded-2xl">
                  <p className="text-white font-display text-xl mb-2">"Flawless Integration"</p>
                  <p className="text-zinc-500 text-xs uppercase font-bold tracking-widest">— Paris Fashion Tech Weekly</p>
               </div>
            </div>
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="py-20 bg-zinc-950 border-t border-zinc-900">
        <div className="max-w-7xl mx-auto px-6 flex flex-wrap justify-between items-center opacity-30 gap-8 grayscale">
           <span className="text-2xl font-display text-white tracking-widest">VOGUE</span>
           <span className="text-2xl font-display text-white tracking-widest">GUCCI</span>
           <span className="text-2xl font-display text-white tracking-widest">PRADA</span>
           <span className="text-2xl font-display text-white tracking-widest">ELLE</span>
           <span className="text-2xl font-display text-white tracking-widest">ARMANI</span>
        </div>
      </section>
    </div>
  );
};
