
import React from 'react';

interface AdviceDisplayProps {
  advice: any; 
}

const AdviceDisplay: React.FC<AdviceDisplayProps> = ({ advice }) => {
  return (
    <div className="animate-in fade-in slide-in-from-bottom-12 duration-1000 space-y-12 pb-24">
      <div className="flex items-center gap-5 mb-10">
        <div className="w-2 h-12 bg-crown rounded-full" />
        <div>
          <h3 className="text-4xl font-black text-crown uppercase tracking-tight">Strategy Blueprint</h3>
          <p className="text-zinc-500 text-xs mt-1 uppercase tracking-[0.2em] font-black">Exclusive Partner Analysis</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
        <div className="lg:col-span-2 space-y-10">
          {/* 1. Current Situation */}
          <section className="p-10 rounded-[2.5rem] bg-white border border-zinc-200 shadow-sm transition-all hover:shadow-xl group">
            <h4 className="text-[11px] font-black text-crown uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
              <span className="w-6 h-px bg-crown/30"></span> 01. Context Summary
            </h4>
            <div className="text-xl text-zinc-700 leading-relaxed whitespace-pre-line font-medium text-balance">
              {advice.summary}
            </div>
          </section>

          {/* 2. Budget Suggestion */}
          <section className="p-10 rounded-[2.5rem] bg-white border border-zinc-200 shadow-sm transition-all hover:shadow-xl group">
            <h4 className="text-[11px] font-black text-crown uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
               <span className="w-6 h-px bg-crown/30"></span> 02. Investment Model (MMK)
            </h4>
            <div className="text-zinc-600 leading-relaxed whitespace-pre-line text-lg font-medium">
              {advice.budgetSuggestion}
            </div>
          </section>

          {/* 3. Content Recommendation */}
          <section className="p-10 rounded-[2.5rem] bg-white border border-zinc-200 shadow-sm transition-all hover:shadow-xl group">
            <h4 className="text-[11px] font-black text-crown uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
               <span className="w-6 h-px bg-crown/30"></span> 03. Creative Direction
            </h4>
            <div className="text-zinc-600 leading-relaxed whitespace-pre-line font-medium">
              {advice.contentRecommendation}
            </div>
          </section>

          {/* 4. Platform Strategy */}
          <section className="p-10 rounded-[2.5rem] bg-white border border-zinc-200 shadow-sm transition-all hover:shadow-xl group">
            <h4 className="text-[11px] font-black text-crown uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
               <span className="w-6 h-px bg-crown/30"></span> 04. Tactical Deployment
            </h4>
            <div className="text-zinc-600 leading-relaxed whitespace-pre-line font-medium">
              {advice.platformStrategy}
            </div>
          </section>

          {/* 5. Expected Result Timeline */}
          <section className="p-10 rounded-[2.5rem] bg-white border border-zinc-200 shadow-sm transition-all hover:shadow-xl group">
            <h4 className="text-[11px] font-black text-crown uppercase tracking-[0.3em] mb-6 flex items-center gap-3">
               <span className="w-6 h-px bg-crown/30"></span> 05. Growth Roadmap
            </h4>
            <div className="text-zinc-600 leading-relaxed whitespace-pre-line font-medium">
              {advice.resultTimeline}
            </div>
          </section>
        </div>

        <div className="space-y-8">
          <div className="p-10 rounded-[3rem] bg-white border border-zinc-200 shadow-sm sticky top-28">
            <h4 className="text-[12px] font-black text-crown uppercase tracking-[0.3em] mb-8 border-b border-zinc-100 pb-5">Core SWOT Analysis</h4>
            
            <div className="space-y-8">
              <section>
                <h5 className="text-[10px] font-black text-emerald-600 mb-3 uppercase tracking-widest">Strengths</h5>
                <ul className="list-disc list-inside text-[13px] text-zinc-500 space-y-2 leading-relaxed">
                  {advice.swot?.strengths?.map((s: string, i: number) => <li key={i}>{s}</li>)}
                </ul>
              </section>
              <section>
                <h5 className="text-[10px] font-black text-rose-600 mb-3 uppercase tracking-widest">Weaknesses</h5>
                <ul className="list-disc list-inside text-[13px] text-zinc-500 space-y-2 leading-relaxed">
                  {advice.swot?.weaknesses?.map((s: string, i: number) => <li key={i}>{s}</li>)}
                </ul>
              </section>
              <section>
                <h5 className="text-[10px] font-black text-blue-600 mb-3 uppercase tracking-widest">Opportunities</h5>
                <ul className="list-disc list-inside text-[13px] text-zinc-500 space-y-2 leading-relaxed">
                  {advice.swot?.opportunities?.map((s: string, i: number) => <li key={i}>{s}</li>)}
                </ul>
              </section>
              <section>
                <h5 className="text-[10px] font-black text-crown mb-3 uppercase tracking-widest">Threats</h5>
                <ul className="list-disc list-inside text-[13px] text-zinc-500 space-y-2 leading-relaxed">
                  {advice.swot?.threats?.map((s: string, i: number) => <li key={i}>{s}</li>)}
                </ul>
              </section>
            </div>

            {/* 6. CTA */}
            <div className="mt-12 pt-10 border-t border-zinc-100 text-center">
              <p className="text-[10px] text-zinc-400 mb-8 italic font-bold">
                * Branded Strategy Report — Generated for Partner.
              </p>
              <h4 className="text-xl font-black text-crown mb-6 uppercase tracking-tight">Ready for Scale?</h4>
              <a 
                href="https://m.me/crowncreative" 
                target="_blank"
                rel="noopener noreferrer"
                className="block w-full py-5 bg-crown text-white rounded-2xl font-black hover:bg-crown-light transition-all shadow-2xl uppercase text-[11px] tracking-[0.2em] hover:scale-[1.02] active:scale-[0.98]"
              >
                Talk to an Expert
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdviceDisplay;