
import React, { useState } from 'react';
import { generateImage } from '../services/geminiService';
import { GeneratedAsset } from '../types';

interface ImageStudioProps {
  onAssetCreated: (asset: GeneratedAsset) => void;
}

const ImageStudio: React.FC<ImageStudioProps> = ({ onAssetCreated }) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [aspectRatio, setAspectRatio] = useState<"1:1" | "3:4" | "4:3" | "9:16" | "16:9">("1:1");
  const [error, setError] = useState<string | null>(null);

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    setLoading(true);
    setError(null);
    try {
      const url = await generateImage(prompt, aspectRatio);
      onAssetCreated({
        id: Date.now().toString(),
        type: 'image',
        url,
        prompt,
        timestamp: Date.now()
      });
    } catch (err: any) {
      setError(err.message || 'Failed to generate image');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold mb-2">Visual Studio</h2>
        <p className="text-zinc-400">Transform your imagination into high-fidelity imagery with Gemini 2.5.</p>
      </div>

      <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 space-y-8">
        <div className="space-y-4">
          <label className="text-sm font-semibold text-zinc-300 block">Dream it. Describe it.</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="A surreal landscape of floating islands with neon waterfalls, cinematic lighting, 8k resolution..."
            className="w-full h-32 bg-zinc-950 border border-zinc-800 rounded-2xl p-4 text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all resize-none"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <label className="text-sm font-semibold text-zinc-300 block mb-4">Aspect Ratio</label>
            <div className="flex flex-wrap gap-3">
              {(["1:1", "4:3", "3:4", "16:9", "9:16"] as const).map((ratio) => (
                <button
                  key={ratio}
                  onClick={() => setAspectRatio(ratio)}
                  className={`px-4 py-2 rounded-xl text-xs font-bold border transition-all ${
                    aspectRatio === ratio
                      ? 'bg-amber-500 border-amber-500 text-zinc-900'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                  }`}
                >
                  {ratio}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-end">
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt}
              className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
                loading || !prompt
                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                  : 'bg-amber-500 text-zinc-900 hover:bg-amber-400 shadow-[0_0_20px_rgba(245,158,11,0.2)]'
              }`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Synthesizing...
                </>
              ) : 'Generate Visual'}
            </button>
          </div>
        </div>

        {error && (
          <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-500 rounded-xl text-sm font-medium">
            {error}
          </div>
        )}
      </div>

      <div className="mt-12 text-center text-xs text-zinc-600 uppercase tracking-[0.2em]">
        Powered by Gemini 2.5 Flash Image Model
      </div>
    </div>
  );
};

export default ImageStudio;
