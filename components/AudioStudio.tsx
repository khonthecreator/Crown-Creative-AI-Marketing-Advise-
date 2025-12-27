
import React, { useState } from 'react';
import { generateSpeech, decodeBase64, decodeAudioData } from '../services/geminiService';
import { GeneratedAsset } from '../types';

interface AudioStudioProps {
  onAssetCreated: (asset: GeneratedAsset) => void;
}

const AudioStudio: React.FC<AudioStudioProps> = ({ onAssetCreated }) => {
  const [text, setText] = useState('');
  const [loading, setLoading] = useState(false);
  const [voice, setVoice] = useState('Kore');
  const [audioUrl, setAudioUrl] = useState<string | null>(null);

  const voices = [
    { name: 'Kore', gender: 'Female', desc: 'Warm & Professional' },
    { name: 'Puck', gender: 'Male', desc: 'Energetic & Bright' },
    { name: 'Charon', gender: 'Male', desc: 'Deep & Authoritative' },
    { name: 'Fenrir', gender: 'Male', desc: 'Calm & Measured' },
    { name: 'Zephyr', gender: 'Female', desc: 'Smooth & Ethereal' },
  ];

  const handleSynthesize = async () => {
    if (!text.trim()) return;
    setLoading(true);
    try {
      const base64 = await generateSpeech(text, voice);
      
      // Playback immediately using AudioContext for high quality PCM
      const ctx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      const bytes = decodeBase64(base64);
      const buffer = await decodeAudioData(bytes, ctx, 24000, 1);
      
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start();

      // Store a placeholder URL for visual representation in dashboard
      setAudioUrl(`data:audio/mp3;base64,${base64}`); 
      
      onAssetCreated({
        id: Date.now().toString(),
        type: 'audio',
        url: '', // Asset stored in dashboard, though PCM is played via Web Audio
        prompt: text,
        timestamp: Date.now()
      });

    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="max-w-4xl mx-auto animate-in slide-in-from-bottom-4 duration-500">
      <div className="mb-10 text-center">
        <h2 className="text-3xl font-bold mb-2">Voice Studio</h2>
        <p className="text-zinc-400">High-fidelity text-to-speech with multi-speaker personality profiles.</p>
      </div>

      <div className="bg-zinc-900/50 border border-zinc-800 rounded-3xl p-8 space-y-8">
        <div className="space-y-4">
          <label className="text-sm font-semibold text-zinc-300 block">Text to Speak</label>
          <textarea
            value={text}
            onChange={(e) => setText(e.target.value)}
            placeholder="Welcome to the future of creative AI. How can I assist your vision today?"
            className="w-full h-32 bg-zinc-950 border border-zinc-800 rounded-2xl p-4 text-zinc-200 placeholder:text-zinc-600 focus:outline-none focus:ring-2 focus:ring-amber-500/50 transition-all resize-none"
          />
        </div>

        <div className="space-y-4">
          <label className="text-sm font-semibold text-zinc-300 block">Select Voice Profile</label>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-3">
            {voices.map((v) => (
              <button
                key={v.name}
                onClick={() => setVoice(v.name)}
                className={`flex flex-col p-3 rounded-2xl border transition-all text-left ${
                  voice === v.name
                    ? 'bg-amber-500/10 border-amber-500 text-amber-500'
                    : 'bg-zinc-950 border-zinc-800 text-zinc-400 hover:border-zinc-700'
                }`}
              >
                <span className="text-xs font-bold mb-1">{v.name}</span>
                <span className="text-[10px] opacity-60 leading-tight">{v.desc}</span>
              </button>
            ))}
          </div>
        </div>

        <button
          onClick={handleSynthesize}
          disabled={loading || !text}
          className={`w-full py-4 rounded-2xl font-bold flex items-center justify-center gap-2 transition-all ${
            loading || !text
              ? 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
              : 'bg-amber-500 text-zinc-900 hover:bg-amber-400'
          }`}
        >
          {loading ? 'Synthesizing Audio...' : 'Generate Voice Artifact'}
        </button>
      </div>

      <div className="mt-8 p-6 bg-zinc-900/30 border border-zinc-800/50 rounded-2xl flex items-center gap-6">
        <div className="w-12 h-12 rounded-full bg-amber-500/10 flex items-center justify-center text-amber-500">
          <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 20 20"><path d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zM9 14l5-4-5-4v8z" /></svg>
        </div>
        <div className="flex-1">
          <h4 className="text-sm font-bold text-white">Live Preview</h4>
          <p className="text-xs text-zinc-500">Generated audio uses 24kHz raw PCM for ultra-low latency playback.</p>
        </div>
        <div className="flex gap-2">
          <div className="w-1 bg-amber-500 h-4 rounded-full animate-[pulse_1s_infinite]" />
          <div className="w-1 bg-amber-500 h-6 rounded-full animate-[pulse_1.2s_infinite]" />
          <div className="w-1 bg-amber-500 h-3 rounded-full animate-[pulse_0.8s_infinite]" />
          <div className="w-1 bg-amber-500 h-5 rounded-full animate-[pulse_1.1s_infinite]" />
        </div>
      </div>
    </div>
  );
};

export default AudioStudio;
