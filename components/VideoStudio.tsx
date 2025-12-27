
import React, { useState } from 'react';
import { startVideoGeneration, pollVideoOperation } from '../services/geminiService';
import { GeneratedAsset } from '../types';

interface VideoStudioProps {
  onAssetCreated: (asset: GeneratedAsset) => void;
  onOpenKey: () => void;
  hasKey: boolean;
}

const VideoStudio: React.FC<VideoStudioProps> = ({ onAssetCreated, onOpenKey, hasKey }) => {
  const [prompt, setPrompt] = useState('');
  const [loading, setLoading] = useState(false);
  const [progress, setProgress] = useState('');
  const [aspectRatio, setAspectRatio] = useState<'16:9' | '9:16'>('16:9');

  const handleGenerate = async () => {
    if (!prompt.trim()) return;
    if (!hasKey) {
      onOpenKey();
      return;
    }

    setLoading(true);
    setProgress('Initializing Veo engine...');
    try {
      let operation = await startVideoGeneration(prompt, aspectRatio);
      
      while (!operation.done) {
        setProgress('Rendering cinematic frames (this may take 1-3 minutes)...');
        await new Promise(r => setTimeout(r, 10000));
        operation = await pollVideoOperation(operation);
      }

      const downloadLink = operation.response?.generatedVideos?.[0]?.video?.uri;
      if (downloadLink) {
        const fetchRes = await fetch(`${downloadLink}&key=${process.env.API_KEY}`);
        const blob = await fetchRes.blob();
        const url = URL.createObjectURL(blob);
        
        onAssetCreated({
          id: Date.now().toString(),
          type: 'video',
          url,
          prompt,
          timestamp: Date.now()
        });
      }
    } catch (err: any) {
      console.error(err);
      // Mandatory handling for requested entity errors to prompt for API key re-selection
      if (err.message?.includes("Requested entity was not found")) {
        onOpenKey();
      }
      setProgress('Error generating video. Ensure billing is enabled.');
    } finally {
      setLoading(false);
      setProgress('');
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold mb-2">Motion Lab</h2>
        <p className="text-zinc-400">Cinematic video generation with the cutting-edge Veo 3.1 model.</p>
      </div>

      <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 space-y-8">
        {!hasKey && (
          <div className="p-4 bg-amber-500/10 border border-amber-500/20 text-amber-500 rounded-2xl flex items-center justify-between">
            <p className="text-sm font-medium">Veo requires an enterprise API key with billing enabled.</p>
            <button onClick={onOpenKey} className="text-xs bg-amber-500 text-zinc-900 px-4 py-2 rounded-xl font-bold">Connect Now</button>
          </div>
        )}

        <div className="space-y-4">
          <label className="text-sm font-semibold text-zinc-300 block">Video Prompt</label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            disabled={loading}
            placeholder="A drone shot sweeping over a cyberpunk city at night, rain reflecting neon signs, high speed motion blur..."
            className="w-full h-32 bg-zinc-950 border border-zinc-800 rounded-2xl p-4 text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all resize-none"
          />
        </div>

        <div className="flex flex-col md:flex-row gap-8">
          <div className="flex-1">
            <label className="text-sm font-semibold text-zinc-300 block mb-4">Format</label>
            <div className="flex gap-3">
              {(["16:9", "9:16"] as const).map((ratio) => (
                <button
                  key={ratio}
                  onClick={() => setAspectRatio(ratio)}
                  className={`px-6 py-2.5 rounded-xl text-xs font-bold border transition-all ${
                    aspectRatio === ratio
                      ? 'bg-amber-500 border-amber-500 text-zinc-900'
                      : 'bg-zinc-950 border-zinc-800 text-zinc-400'
                  }`}
                >
                  {ratio === '16:9' ? 'Landscape (16:9)' : 'Portrait (9:16)'}
                </button>
              ))}
            </div>
          </div>
          <div className="flex items-end">
            <button
              onClick={handleGenerate}
              disabled={loading || !prompt}
              className={`w-full md:w-64 py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
                loading || !prompt
                  ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                  : 'bg-amber-500 text-zinc-900 hover:bg-amber-400'
              }`}
            >
              {loading ? (
                <>
                  <svg className="animate-spin h-5 w-5" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" fill="none" />
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                  </svg>
                  Rendering...
                </>
              ) : 'Produce Motion'}
            </button>
          </div>
        </div>

        {progress && (
          <div className="flex flex-col items-center gap-3 animate-pulse">
            <div className="w-full bg-zinc-800 h-1.5 rounded-full overflow-hidden">
              <div className="bg-amber-500 h-full w-2/3 animate-[progress_30s_ease-in-out_infinite]" />
            </div>
            <p className="text-xs text-zinc-500 font-medium">{progress}</p>
          </div>
        )}
      </div>

      <div className="mt-8 grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="p-4 rounded-2xl bg-zinc-900/30 border border-zinc-800/50 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
          </div>
          <span className="text-xs text-zinc-400">Turbo Rendering Enabled</span>
        </div>
        <div className="p-4 rounded-2xl bg-zinc-900/30 border border-zinc-800/50 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" /></svg>
          </div>
          <span className="text-xs text-zinc-400">Secure Vault Storage</span>
        </div>
        <div className="p-4 rounded-2xl bg-zinc-900/30 border border-zinc-800/50 flex items-center gap-3">
          <div className="p-2 rounded-lg bg-amber-500/10 text-amber-500">
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
          </div>
          <span className="text-xs text-zinc-400">Direct MP4 Export</span>
        </div>
      </div>
    </div>
  );
};

export default VideoStudio;