
import React, { useState, useEffect } from 'react';
import { AppTab, GeneratedAsset, MarketingLead, MarketingAdvice } from './types';
import { analyzeMarketingPlan } from './services/geminiService';
import Sidebar from './components/Sidebar';
import Dashboard from './components/Dashboard';
import ImageStudio from './components/ImageStudio';
import VideoStudio from './components/VideoStudio';
import WriterStudio from './components/WriterStudio';
import AudioStudio from './components/AudioStudio';
import LiveMuse from './components/LiveMuse';
import MarketingForm from './components/MarketingForm';
import AdviceDisplay from './components/AdviceDisplay';

const LogoIcon = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
    <path d="M50 15L68 40H85L75 60L50 90L25 60L15 40H32L50 15Z" fill="currentColor" stroke="currentColor" strokeWidth="2" strokeLinejoin="round"/>
    <path d="M50 45L58 55L50 65L42 55L50 45Z" fill="white" fillOpacity="0.8"/>
  </svg>
);

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<AppTab>('consultant');
  const [assets, setAssets] = useState<GeneratedAsset[]>([]);
  const [hasApiKey, setHasApiKey] = useState(false);
  const [loading, setLoading] = useState(false);
  const [advice, setAdvice] = useState<MarketingAdvice | null>(null);

  useEffect(() => {
    const checkApiKey = async () => {
      try {
        const selected = await window.aistudio.hasSelectedApiKey();
        setHasApiKey(selected);
      } catch (e) {
        setHasApiKey(true); 
      }
    };
    checkApiKey();
  }, []);

  const addAsset = (asset: GeneratedAsset) => {
    setAssets(prev => [asset, ...prev]);
  };

  const handleOpenApiKey = async () => {
    await window.aistudio.openSelectKey();
    setHasApiKey(true);
  };

  const handleConsultantSubmit = async (lead: MarketingLead) => {
    setLoading(true);
    setAdvice(null);
    try {
      const result = await analyzeMarketingPlan(lead);
      setAdvice(result);
      // Smooth scroll to results
      setTimeout(() => {
        document.getElementById('results')?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } catch (err) {
      console.error(err);
      alert("Consultant service currently unavailable.");
    } finally {
      setLoading(false);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard assets={assets} onNavigate={setActiveTab} />;
      case 'consultant':
        return (
          <div className="space-y-12 max-w-5xl mx-auto">
            <div className="text-center mb-12 animate-in fade-in duration-700">
               <h2 className="text-4xl font-black mb-4 text-crown uppercase tracking-tight">AI Marketing Consultant</h2>
               <p className="text-zinc-500 font-medium">Get an expert growth strategy tailored for the Myanmar market.</p>
            </div>
            <MarketingForm onSubmit={handleConsultantSubmit} loading={loading} />
            {advice && <div id="results" className="mt-12"><AdviceDisplay advice={advice} /></div>}
          </div>
        );
      case 'image':
        return <ImageStudio onAssetCreated={addAsset} />;
      case 'video':
        return <VideoStudio onAssetCreated={addAsset} onOpenKey={handleOpenApiKey} hasKey={hasApiKey} />;
      case 'copy':
        return <WriterStudio />;
      case 'voice':
        return <AudioStudio onAssetCreated={addAsset} />;
      case 'live':
        return <LiveMuse />;
      default:
        return <Dashboard assets={assets} onNavigate={setActiveTab} />;
    }
  };

  return (
    <div className="flex min-h-screen bg-brand-bg text-brand-text selection:bg-crown/10">
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} logo={<LogoIcon className="w-10 h-10 text-white" />} />
      <main className="flex-1 overflow-y-auto h-screen relative scroll-smooth">
        <header className="sticky top-0 z-20 backdrop-blur-md bg-white/70 border-b border-zinc-200 px-8 py-4 flex justify-between items-center shadow-sm">
          <h1 className="text-xl font-bold tracking-tight text-crown flex items-center gap-2">
             <span className="tracking-[0.2em] uppercase text-sm font-black">Crown Creative</span>
          </h1>
          <div className="flex items-center gap-4">
            {!hasApiKey && activeTab === 'video' && (
              <button 
                onClick={handleOpenApiKey}
                className="text-xs px-4 py-2 bg-crown text-white rounded-lg font-black uppercase tracking-widest hover:bg-crown-light transition-all shadow-lg"
              >
                Activate Motion Engine
              </button>
            )}
            <div className="text-[10px] font-black uppercase tracking-widest text-zinc-400 bg-white border border-zinc-200 px-4 py-1.5 rounded-full shadow-sm">
              Enterprise Suite v3.1
            </div>
          </div>
        </header>
        <div className="p-8 max-w-7xl mx-auto">
          {renderContent()}
        </div>
      </main>
    </div>
  );
};

export default App;