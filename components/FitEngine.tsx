
import React, { useState, useEffect } from 'react';
import { ImageUpload } from './common/ImageUpload';
import { predictFit, generateTryOn } from '../services/geminiService';
import { FitAnalysisResult, User } from '../types';

interface FitEngineProps {
  user: User | null;
  balance: number;
  onDeduct: (amount: number, type: 'TRY_ON' | 'ANALYZE') => boolean;
  onAddBalance: () => void;
}

const DEFAULT_SIZE_CHART = `S: Chest 36", Waist 30"
M: Chest 38", Waist 32"
L: Chest 40", Waist 34"
XL: Chest 42", Waist 36"`;

type TryOnStage = 'Processing image' | 'Rendering textures' | 'Finalizing output' | null;
type AnalyzeStage = 'Analyzing body image' | 'Analyzing garment' | 'Calculating fit' | null;

export const FitEngine: React.FC<FitEngineProps> = ({ user, balance, onDeduct, onAddBalance }) => {
  const [bodyImage, setBodyImage] = useState<string | null>(null);
  const [garmentImage, setGarmentImage] = useState<string | null>(null);
  const [sizeChart, setSizeChart] = useState(DEFAULT_SIZE_CHART);
  
  // Basic Stats
  const [height, setHeight] = useState('175');
  const [weight, setWeight] = useState('70');
  const [bodyShape, setBodyShape] = useState('Athletic');
  
  // Granular Measurements
  const [bust, setBust] = useState('');
  const [waist, setWaist] = useState('');
  const [hip, setHip] = useState('');
  const [shoulder, setShoulder] = useState('');
  const [showAdvanced, setShowAdvanced] = useState(false);
  
  const [loading, setLoading] = useState(false);
  const [analyzeStage, setAnalyzeStage] = useState<AnalyzeStage>(null);
  
  const [tryOnLoading, setTryOnLoading] = useState(false);
  const [tryOnStage, setTryOnStage] = useState<TryOnStage>(null);

  const [result, setResult] = useState<FitAnalysisResult | null>(null);
  const [tryOnImage, setTryOnImage] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    if (!bodyImage || !garmentImage) {
      setError("Provide both photos first.");
      return;
    }
    if (!onDeduct(15, 'ANALYZE')) return;

    setLoading(true);
    setAnalyzeStage('Analyzing body image');
    setError(null);

    const stageTimer = setTimeout(() => setAnalyzeStage('Analyzing garment'), 2000);
    const stageTimer2 = setTimeout(() => setAnalyzeStage('Calculating fit'), 4500);

    try {
      const stats = { height, weight, bodyShape, bust, waist, hip, shoulder };
      const prediction = await predictFit(bodyImage, garmentImage, sizeChart, stats);
      setResult(prediction);
    } catch (err: any) {
      setError(err.message || "Fit analysis failed.");
    } finally {
      clearTimeout(stageTimer);
      clearTimeout(stageTimer2);
      setLoading(false);
      setAnalyzeStage(null);
    }
  };

  const handleTryOn = async () => {
    if (!bodyImage || !garmentImage) {
      setError("Provide both photos first.");
      return;
    }
    if (!onDeduct(15, 'TRY_ON')) return;

    setTryOnLoading(true);
    setTryOnStage('Processing image');
    setError(null);

    const stageTimer = setTimeout(() => setTryOnStage('Rendering textures'), 3000);
    const stageTimer2 = setTimeout(() => setTryOnStage('Finalizing output'), 7000);

    try {
      const imageUrl = await generateTryOn(bodyImage, garmentImage);
      setTryOnImage(imageUrl);
    } catch (err: any) {
      setError(err.message || "Try-on failed.");
    } finally {
      clearTimeout(stageTimer);
      clearTimeout(stageTimer2);
      setTryOnLoading(false);
      setTryOnStage(null);
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-6 py-12">
      <div className="flex flex-col lg:flex-row gap-12">
        {/* Input Panel */}
        <div className="lg:w-1/3 space-y-8">
          <div className="bg-zinc-900/50 p-8 rounded-[2rem] border border-zinc-800 shadow-xl backdrop-blur-sm">
            <h2 className="text-xl font-display text-white mb-8">Studio Workspace</h2>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <ImageUpload 
                label="The Person" 
                image={bodyImage} 
                onImageChange={(v) => { setBodyImage(v); setTryOnImage(null); }} 
              />
              <ImageUpload 
                label="The Garment" 
                image={garmentImage} 
                onImageChange={(v) => { setGarmentImage(v); setTryOnImage(null); }} 
              />
            </div>

            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Height (cm)</label>
                  <input 
                    type="number"
                    value={height}
                    onChange={e => setHeight(e.target.value)}
                    className="w-full bg-black/50 border border-zinc-800 rounded-xl px-4 py-2 text-sm text-zinc-300 outline-none focus:border-amber-500"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Weight (kg)</label>
                  <input 
                    type="number"
                    value={weight}
                    onChange={e => setWeight(e.target.value)}
                    className="w-full bg-black/50 border border-zinc-800 rounded-xl px-4 py-2 text-sm text-zinc-300 outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Body Shape</label>
                <select 
                  value={bodyShape}
                  onChange={e => setBodyShape(e.target.value)}
                  className="w-full bg-black/50 border border-zinc-800 rounded-xl px-4 py-2 text-sm text-zinc-300 outline-none focus:border-amber-500"
                >
                  <option value="Rectangle">Rectangle</option>
                  <option value="Pear">Pear</option>
                  <option value="Apple">Apple</option>
                  <option value="Hourglass">Hourglass</option>
                  <option value="Athletic">Athletic</option>
                  <option value="Inverted Triangle">Inverted Triangle</option>
                </select>
              </div>

              {/* Advanced Measurements Toggle */}
              <div className="space-y-4">
                <button 
                  onClick={() => setShowAdvanced(!showAdvanced)}
                  className="flex items-center gap-2 text-[10px] font-bold text-amber-500 uppercase tracking-widest hover:text-amber-400 transition-colors"
                >
                  {showAdvanced ? '− Hide Measurements' : '+ Precise Measurements (Optional)'}
                </button>
                
                {showAdvanced && (
                  <div className="grid grid-cols-2 gap-3 animate-in fade-in slide-in-from-top-2 duration-300">
                    <div className="space-y-1">
                      <label className="text-[9px] text-zinc-600 uppercase font-bold tracking-tighter">Bust/Chest (cm)</label>
                      <input 
                        type="number" 
                        value={bust} 
                        onChange={e => setBust(e.target.value)} 
                        className="w-full bg-black border border-zinc-800 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-amber-500/50" 
                        placeholder="e.g. 95"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] text-zinc-600 uppercase font-bold tracking-tighter">Waist (cm)</label>
                      <input 
                        type="number" 
                        value={waist} 
                        onChange={e => setWaist(e.target.value)} 
                        className="w-full bg-black border border-zinc-800 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-amber-500/50" 
                        placeholder="e.g. 80"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] text-zinc-600 uppercase font-bold tracking-tighter">Hips (cm)</label>
                      <input 
                        type="number" 
                        value={hip} 
                        onChange={e => setHip(e.target.value)} 
                        className="w-full bg-black border border-zinc-800 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-amber-500/50" 
                        placeholder="e.g. 100"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] text-zinc-600 uppercase font-bold tracking-tighter">Shoulder (cm)</label>
                      <input 
                        type="number" 
                        value={shoulder} 
                        onChange={e => setShoulder(e.target.value)} 
                        className="w-full bg-black border border-zinc-800 rounded-lg px-3 py-2 text-xs text-white outline-none focus:border-amber-500/50" 
                        placeholder="e.g. 45"
                      />
                    </div>
                  </div>
                )}
              </div>

              <div className="space-y-2">
                <label className="text-[10px] font-bold text-zinc-500 uppercase tracking-widest">Reference Chart</label>
                <textarea 
                  value={sizeChart}
                  onChange={e => setSizeChart(e.target.value)}
                  className="w-full bg-black/50 border border-zinc-800 rounded-xl px-4 py-3 text-sm font-mono text-zinc-300 outline-none focus:border-amber-500 h-28"
                />
              </div>

              <div className="flex flex-col gap-3">
                <button 
                  onClick={handleTryOn}
                  disabled={tryOnLoading || loading}
                  className="group relative w-full py-4 bg-amber-500 text-black font-black rounded-xl hover:bg-amber-400 disabled:bg-zinc-800 disabled:text-zinc-600 transition-all overflow-hidden"
                >
                  <span className="relative z-10 flex items-center justify-center gap-2">
                    {tryOnLoading ? (
                      <span className="flex items-center gap-2">
                        <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                        {tryOnStage}
                      </span>
                    ) : '✨ Try On — 15 BDT'}
                  </span>
                </button>
                <button 
                  onClick={handleAnalyze}
                  disabled={tryOnLoading || loading}
                  className="w-full py-4 bg-transparent border-2 border-zinc-800 text-white font-bold rounded-xl hover:bg-zinc-800 disabled:border-zinc-900 disabled:text-zinc-600 transition-all"
                >
                  {loading ? (
                    <span className="flex items-center justify-center gap-2">
                       <svg className="animate-spin h-4 w-4" viewBox="0 0 24 24"><circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none"></circle><path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path></svg>
                       {analyzeStage}
                    </span>
                  ) : 'Analyze Fit — 15 BDT'}
                </button>
              </div>
            </div>
          </div>

          <div className="p-6 bg-zinc-900 border border-zinc-800 rounded-3xl flex items-center justify-between">
            <div className="space-y-1">
              <p className="text-[10px] text-zinc-500 uppercase font-bold tracking-widest">Account Balance</p>
              <p className="text-2xl font-black text-white">{balance} Taka</p>
            </div>
            <button 
              onClick={onAddBalance}
              className="px-4 py-2 bg-white text-black text-xs font-bold rounded-full hover:bg-amber-500 transition-all"
            >
              Top Up
            </button>
          </div>
        </div>

        {/* Results Panel */}
        <div className="lg:w-2/3 space-y-10">
          {error && (
            <div className="p-4 bg-red-900/20 border border-red-500/50 text-red-400 rounded-2xl flex items-center gap-3">
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
              {error}
            </div>
          )}

          <section className="bg-zinc-900 rounded-[2.5rem] border border-zinc-800 overflow-hidden shadow-2xl relative min-h-[500px]">
             <div className="p-6 border-b border-zinc-800 flex justify-between items-center bg-black/40">
                <h2 className="text-sm font-black text-zinc-400 uppercase tracking-widest flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-amber-500 animate-pulse"></span>
                  AI Visualization Mirror
                </h2>
                {tryOnImage && (
                  <button className="text-[10px] font-bold text-amber-500 border border-amber-500/30 px-3 py-1 rounded-full uppercase">Download HQ</button>
                )}
             </div>

             <div className="relative aspect-[3/4] flex items-center justify-center bg-[#050505]">
                {tryOnImage ? (
                  <img src={tryOnImage} alt="Virtual Try-On" className="w-full h-full object-cover animate-in fade-in zoom-in-95 duration-700" />
                ) : tryOnLoading ? (
                  <div className="text-center space-y-6">
                    <div className="w-16 h-16 border-4 border-amber-500 border-t-transparent rounded-full animate-spin mx-auto"></div>
                    <div className="space-y-1">
                      <p className="text-amber-500 font-bold tracking-widest animate-pulse">GENERATING PREVIEW</p>
                      <p className="text-zinc-500 text-xs uppercase tracking-tighter">{tryOnStage}...</p>
                    </div>
                  </div>
                ) : (
                  <div className="text-center max-w-sm px-10">
                    <div className="w-20 h-20 bg-zinc-900 rounded-full flex items-center justify-center mx-auto mb-6">
                      <svg className="w-10 h-10 text-zinc-700" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" /></svg>
                    </div>
                    <h3 className="text-xl font-bold text-white mb-2">Mirror Inactive</h3>
                    <p className="text-zinc-600 text-sm">Upload your profile and select a garment to generate a 1:1 scale digital twin.</p>
                  </div>
                )}
             </div>
          </section>

          {loading && !result && (
            <div className="bg-zinc-900 p-12 rounded-[2rem] border border-zinc-800 flex flex-col items-center justify-center space-y-6">
               <div className="w-12 h-12 border-4 border-indigo-500 border-t-transparent rounded-full animate-spin"></div>
               <div className="text-center">
                 <p className="text-indigo-500 font-black text-lg uppercase tracking-widest animate-pulse">{analyzeStage}</p>
                 <p className="text-zinc-500 text-sm mt-1">Our AI is computing dimensional accuracy based on your stats.</p>
               </div>
            </div>
          )}

          {result && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-in fade-in slide-in-from-bottom-8 duration-500">
               <div className="bg-zinc-900 p-8 rounded-[2rem] border border-zinc-800">
                  <span className="text-[10px] font-bold text-amber-500 uppercase tracking-widest block mb-4">Fit Diagnosis</span>
                  <div className="flex items-baseline gap-2 mb-8">
                    <span className="text-6xl font-black text-white">{result.fit_score}</span>
                    <span className="text-xl text-zinc-600">/100</span>
                  </div>
                  <div className="space-y-4">
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-zinc-500">Recommended Size</span>
                      <span className="font-bold text-white bg-zinc-800 px-3 py-1 rounded-lg">{result.recommended_size}</span>
                    </div>
                    <div className="flex justify-between items-center text-sm">
                      <span className="text-zinc-500">Return Risk</span>
                      <span className={`font-bold ${result.return_risk === 'Low' ? 'text-emerald-500' : 'text-amber-500'}`}>{result.return_risk}</span>
                    </div>
                  </div>
               </div>

               <div className="bg-zinc-900 p-8 rounded-[2rem] border border-zinc-800 space-y-6">
                  <span className="text-[10px] font-bold text-indigo-500 uppercase tracking-widest block">Body Markers</span>
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 bg-black/40 rounded-2xl border border-zinc-800">
                      <p className="text-zinc-600 text-[10px] uppercase font-bold mb-1">Shape</p>
                      <p className="text-white text-sm font-bold">{result.body_shape}</p>
                    </div>
                    <div className="p-4 bg-black/40 rounded-2xl border border-zinc-800">
                      <p className="text-zinc-600 text-[10px] uppercase font-bold mb-1">Alignment</p>
                      <p className="text-white text-sm font-bold">{result.posture}</p>
                    </div>
                  </div>
                  <div className="pt-4 border-t border-zinc-800">
                    <p className="text-zinc-500 text-sm leading-relaxed italic">"{result.reasoning_summary}"</p>
                  </div>
               </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
