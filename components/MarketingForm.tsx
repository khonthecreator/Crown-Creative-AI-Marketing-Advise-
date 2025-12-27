
import React, { useState } from 'react';
import { MarketingLead } from '../types';

interface MarketingFormProps {
  onSubmit: (lead: MarketingLead) => void;
  loading: boolean;
}

const MarketingForm: React.FC<MarketingFormProps> = ({ onSubmit, loading }) => {
  const [formData, setFormData] = useState<MarketingLead>({
    businessType: '',
    isDoingAds: '',
    monthlyBudget: '',
    contentCount: '',
    currentSales: '',
    targetSales: '',
    goal: '',
    challenges: '',
    platform: '',
    name: '',
    contact: ''
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit(formData);
  };

  const inputClass = "w-full bg-white border border-zinc-300 rounded-xl p-4 text-crown focus:outline-none focus:ring-2 focus:ring-crown/10 focus:border-crown transition-all placeholder:text-zinc-400 text-sm font-medium";
  const labelClass = "text-[10px] font-black text-crown uppercase tracking-[0.2em] mb-2.5 block";

  return (
    <form onSubmit={handleSubmit} className="bg-white border border-zinc-200 rounded-[3rem] p-10 md:p-14 shadow-xl relative overflow-hidden group">
      <div className="absolute top-0 right-0 w-96 h-96 bg-crown/5 blur-[120px] -mr-48 -mt-48 pointer-events-none"></div>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 mb-12">
        <div className="md:col-span-2">
          <label className={labelClass}>လုပ်ငန်းအမျိုးအစား</label>
          <input 
            required 
            placeholder="ဥပမာ - အဝတ်အထည် ရောင်းဝယ်ရေး" 
            className={inputClass}
            value={formData.businessType}
            onChange={e => setFormData({...formData, businessType: e.target.value})}
          />
        </div>

        <div className="md:col-span-2">
          <label className={labelClass}>လက်ရှိ Social Media Advertising လုပ်နေပါသလား?</label>
          <select 
            required
            className={inputClass}
            value={formData.isDoingAds}
            onChange={e => setFormData({...formData, isDoingAds: e.target.value})}
          >
            <option value="">ရွေးချယ်ပါ</option>
            <option value="Yes">Yes</option>
            <option value="No">No</option>
          </select>
        </div>

        {formData.isDoingAds === 'Yes' && (
          <div className="md:col-span-2 grid grid-cols-1 md:grid-cols-2 gap-10 animate-in slide-in-from-top-6 duration-500">
            <div>
              <label className={labelClass}>လစဉ် Marketing Budget (MMK)</label>
              <input 
                required={formData.isDoingAds === 'Yes'}
                placeholder="ဥပမာ - 1,500,000" 
                className={inputClass}
                value={formData.monthlyBudget}
                onChange={e => setFormData({...formData, monthlyBudget: e.target.value})}
              />
            </div>
            <div>
              <label className={labelClass}>လစဉ် Content အရေအတွက်</label>
              <input 
                required={formData.isDoingAds === 'Yes'}
                placeholder="ဥပမာ - ၁၅ ခု" 
                className={inputClass}
                value={formData.contentCount}
                onChange={e => setFormData({...formData, contentCount: e.target.value})}
              />
            </div>
          </div>
        )}

        <div>
          <label className={labelClass}>နေ့စဉ် လက်ရှိ ရောင်းအား (MMK)</label>
          <input 
            required 
            placeholder="ဥပမာ - 50,000" 
            className={inputClass}
            value={formData.currentSales}
            onChange={e => setFormData({...formData, currentSales: e.target.value})}
          />
        </div>
        <div>
          <label className={labelClass}>ရည်မှန်းထားသော နေ့စဉ် ရောင်းအား (MMK)</label>
          <input 
            required 
            placeholder="ဥပမာ - 200,000" 
            className={inputClass}
            value={formData.targetSales}
            onChange={e => setFormData({...formData, targetSales: e.target.value})}
          />
        </div>

        <div>
          <label className={labelClass}>အဓိက ရည်မှန်းချက်</label>
          <select 
            required
            className={inputClass}
            value={formData.goal}
            onChange={e => setFormData({...formData, goal: e.target.value})}
          >
            <option value="">ရွေးချယ်ပါ</option>
            <option value="Brand Awareness">Brand Awareness</option>
            <option value="Leads">Leads</option>
            <option value="Sales">Sales</option>
          </select>
        </div>

        <div>
          <label className={labelClass}>အသုံးပြုမည့် Platform</label>
          <select 
            required
            className={inputClass}
            value={formData.platform}
            onChange={e => setFormData({...formData, platform: e.target.value})}
          >
            <option value="">ရွေးချယ်ပါ</option>
            <option value="Facebook">Facebook</option>
            <option value="TikTok">TikTok</option>
            <option value="Facebook + TikTok">Facebook + TikTok</option>
          </select>
        </div>

        <div className="md:col-span-2">
          <label className={labelClass}>Social Media Advertising အခက်အခဲများ</label>
          <textarea 
            placeholder="ဥပမာ - Ads ရလဒ်မကောင်းခြင်း၊ Content အသစ်မရှိခြင်း" 
            className={`${inputClass} h-36 resize-none`}
            value={formData.challenges}
            onChange={e => setFormData({...formData, challenges: e.target.value})}
          />
        </div>

        <div>
          <label className={labelClass}>အမည်</label>
          <input 
            required 
            placeholder="သင့်အမည်" 
            className={inputClass}
            value={formData.name}
            onChange={e => setFormData({...formData, name: e.target.value})}
          />
        </div>
        <div>
          <label className={labelClass}>ဖုန်း / Messenger Link</label>
          <input 
            required 
            placeholder="ဆက်သွယ်ရန်" 
            className={inputClass}
            value={formData.contact}
            onChange={e => setFormData({...formData, contact: e.target.value})}
          />
        </div>
      </div>

      <button
        type="submit"
        disabled={loading}
        className={`w-full py-6 rounded-2xl font-black text-sm uppercase tracking-[0.3em] flex items-center justify-center gap-4 transition-all ${
          loading 
            ? 'bg-zinc-100 text-zinc-400 cursor-not-allowed border border-zinc-200' 
            : 'bg-crown text-white hover:bg-crown-light shadow-2xl hover:scale-[1.01] active:scale-[0.99]'
        }`}
      >
        {loading ? (
          <>
            <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            Generating Insight...
          </>
        ) : 'AI Marketing Advice ရယူမယ်'}
      </button>
      
      <p className="text-center text-[10px] text-zinc-400 mt-8 uppercase tracking-[0.3em] font-black">
        Enterprise Strategy Engine v3.1
      </p>
    </form>
  );
};

export default MarketingForm;