
import React from 'react';
import { GeneratedAsset, AppTab } from '../types';

interface DashboardProps {
  assets: GeneratedAsset[];
  onNavigate: (tab: AppTab) void;
}

const Dashboard: React.FC<DashboardProps> = ({ assets, onNavigate }) => {
  const quickActions = [
    { title: 'Market Strategy', tab: 'consultant' as AppTab, desc: 'AI-driven ROI analytics', color: 'from-crown to-crown-light' },
    { title: 'Visual Studio', tab: 'image' as AppTab, desc: 'Premium branded imagery', color: 'from-zinc-100 to-zinc-200' },
    { title: 'Motion Lab', tab: 'video' as AppTab, desc: 'Veo 3.1 cinematic ads', color: 'from-crown-dark to-crown' },
    { title: 'Live Muse', tab: 'live' as AppTab, desc: 'Real-time creative consultant', color: 'from-white to-zinc-100' },
  ];

  return (
    <div className="space-y-12 animate-in fade-in duration-700">
      <section>
        <div className="mb-10">
          <h2 className="text-4xl font-black text-crown mb-2 uppercase tracking-tight">Welcome, Partner.</h2>
          <p className="text-zinc-500 font-medium">Elevate your brand presence with the world's most advanced creative engine.</p>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {quickActions.map((action) => (
            <button
              key={action.title}
              onClick={() => onNavigate(action.tab)}
              className="group relative overflow-hidden p-8 rounded-[2rem] bg-white border border-zinc-200 hover:border-crown transition-all text-left shadow-sm hover:shadow-xl hover:-translate-y-1"
            >
              <div className={`absolute -top-12 -right-12 w-32 h-32 bg-gradient-to-br ${action.color} opacity-10 blur-3xl group-hover:opacity-30 transition-opacity`} />
              <h3 className="text-xl font-black text-crown mb-2 uppercase tracking-tight group-hover:text-crown-light transition-colors">{action.title}</h3>
              <p className="text-sm text-zinc-400 font-medium leading-relaxed">{action.desc}</p>
              <div className="mt-6 flex items-center text-[10px] font-black uppercase tracking-widest text-crown opacity-0 group-hover:opacity-100 transition-all translate-x-[-10px] group-hover:translate-x-0">
                Launch Workspace <span className="ml-2">→</span>
              </div>
            </button>
          ))}
        </div>
      </section>

      <section>
        <div className="flex items-center justify-between mb-8">
          <h2 className="text-xl font-black text-crown uppercase tracking-widest">Recent Artifacts</h2>
          <button className="text-xs font-black uppercase tracking-widest text-crown hover:underline">Full Archive</button>
        </div>
        {assets.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-24 rounded-[3rem] border-2 border-dashed border-zinc-200 text-zinc-400 bg-white/50 backdrop-blur-sm">
            <svg className="w-16 h-16 mb-6 opacity-20" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M5 8h14M5 8a2 2 0 110-4h14a2 2 0 110 4M5 8v10a2 2 0 002 2h10a2 2 0 002-2V8m-9 4h4" />
            </svg>
            <p className="font-bold uppercase tracking-widest text-xs">Your creative vault is awaiting its first entry.</p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-6">
            {assets.map((asset) => (
              <div key={asset.id} className="group relative aspect-square rounded-3xl overflow-hidden bg-white border border-zinc-200 shadow-sm hover:shadow-xl transition-all">
                {asset.type === 'image' && <img src={asset.url} alt={asset.prompt} className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110" />}
                {asset.type === 'video' && <video src={asset.url} className="w-full h-full object-cover" controls />}
                {asset.type === 'audio' && (
                  <div className="w-full h-full flex flex-col items-center justify-center p-6 bg-zinc-50">
                    <svg className="w-12 h-12 text-crown mb-4" fill="currentColor" viewBox="0 0 20 20"><path d="M9.383 3.076A1 1 0 0110 4v12a1 1 0 01-1.707.707L4.586 13H2a1 1 0 01-1-1V8a1 1 0 011-1h2.586l3.707-3.707a1 1 0 011.09-.217z" /></svg>
                    <p className="text-[10px] text-crown font-black uppercase text-center truncate w-full">{asset.prompt}</p>
                  </div>
                )}
                <div className="absolute inset-0 bg-crown/90 opacity-0 group-hover:opacity-100 transition-opacity flex flex-col items-center justify-center p-6 text-center">
                  <p className="text-[11px] font-bold text-white uppercase tracking-tight line-clamp-4">{asset.prompt}</p>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
};

export default Dashboard;