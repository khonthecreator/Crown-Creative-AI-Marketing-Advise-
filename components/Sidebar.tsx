
import React from 'react';
import { AppTab } from '../types';

interface SidebarProps {
  activeTab: AppTab;
  setActiveTab: (tab: AppTab) void;
  logo: React.ReactNode;
}

const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, logo }) => {
  const menuItems = [
    { id: 'dashboard', label: 'Overview', icon: 'M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6' },
    { id: 'consultant', label: 'Strategy Consultant', icon: 'M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-3 7h3m-3 4h3m-6-4h.01M9 16h.01' },
    { id: 'image', label: 'Visual Studio', icon: 'M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z' },
    { id: 'video', label: 'Motion Lab', icon: 'M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z' },
    { id: 'copy', label: 'Copy Deck', icon: 'M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z' },
    { id: 'voice', label: 'Voice Studio', icon: 'M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z' },
    { id: 'live', label: 'Live Muse', icon: 'M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z' }
  ];

  return (
    <aside className="w-64 bg-crown border-r border-crown-dark flex flex-col hidden md:flex shrink-0 shadow-2xl z-30">
      <div className="p-8 flex items-center justify-center border-b border-crown-light/20">
        <div className="flex flex-col items-center gap-4">
          {logo}
          <div className="text-center">
            <p className="text-[12px] font-black uppercase tracking-[0.4em] text-white">Crown</p>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-crown-light/70 -mt-1">Creative AI</p>
          </div>
        </div>
      </div>
      <div className="p-6 flex-1">
        <div className="space-y-1">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as AppTab)}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${
                activeTab === item.id
                  ? 'bg-white text-crown shadow-lg scale-[1.02]'
                  : 'text-white/60 hover:text-white hover:bg-white/10'
              }`}
            >
              <svg className="w-5 h-5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d={item.icon} />
              </svg>
              {item.label}
            </button>
          ))}
        </div>
      </div>
      <div className="p-6 border-t border-crown-light/20 bg-crown-dark/20">
        <div className="p-4 rounded-2xl bg-white/5 border border-white/10">
          <p className="text-[9px] text-white/40 font-black uppercase tracking-widest mb-3">Professional Tier</p>
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 rounded-xl bg-white flex items-center justify-center text-crown font-black text-xs">JD</div>
            <div className="overflow-hidden">
              <p className="text-[11px] font-black text-white uppercase truncate">Creative Director</p>
              <p className="text-[9px] text-white/50 font-bold">Crown Partner</p>
            </div>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;