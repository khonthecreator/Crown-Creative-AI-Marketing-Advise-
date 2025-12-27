
import React, { useState, useRef, useCallback } from 'react';
import { createAiClient, decodeBase64, encodeUint8Array, decodeAudioData } from '../services/geminiService';
import { LiveServerMessage, Modality } from '@google/genai';
import { TranscriptionItem } from '../types';

const LiveMuse: React.FC = () => {
  const [isActive, setIsActive] = useState(false);
  const [transcriptions, setTranscriptions] = useState<TranscriptionItem[]>([]);
  const sessionRef = useRef<any>(null);
  const audioContextRef = useRef<AudioContext | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const nextStartTimeRef = useRef<number>(0);
  const sourcesRef = useRef<Set<AudioBufferSourceNode>>(new Set());

  const currentInputTrans = useRef('');
  const currentOutputTrans = useRef('');

  const stopSession = useCallback(() => {
    if (sessionRef.current) {
      sessionRef.current.close?.();
      sessionRef.current = null;
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach(track => track.stop());
      streamRef.current = null;
    }
    if (audioContextRef.current) {
      audioContextRef.current.close();
      audioContextRef.current = null;
    }
    setIsActive(false);
  }, []);

  const startSession = async () => {
    try {
      const ai = createAiClient();
      const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
      streamRef.current = stream;

      const inputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 16000 });
      const outputCtx = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      audioContextRef.current = outputCtx;

      const sessionPromise = ai.live.connect({
        model: 'gemini-2.5-flash-native-audio-preview-09-2025',
        config: {
          responseModalities: [Modality.AUDIO],
          speechConfig: {
            voiceConfig: { prebuiltVoiceConfig: { voiceName: 'Zephyr' } }
          },
          systemInstruction: "You are the Crown Creative Muse. Brainstorm with the user on creative projects, giving expert advice on art, design, film, and writing.",
          inputAudioTranscription: {},
          outputAudioTranscription: {}
        },
        callbacks: {
          onopen: () => {
            setIsActive(true);
            const source = inputCtx.createMediaStreamSource(stream);
            const processor = inputCtx.createScriptProcessor(4096, 1, 1);
            
            processor.onaudioprocess = (e) => {
              const input = e.inputBuffer.getChannelData(0);
              const l = input.length;
              const int16 = new Int16Array(l);
              for (let i = 0; i < l; i++) int16[i] = input[i] * 32768;
              const b64 = encodeUint8Array(new Uint8Array(int16.buffer));
              
              sessionPromise.then(s => {
                s.sendRealtimeInput({ media: { data: b64, mimeType: 'audio/pcm;rate=16000' } });
              });
            };

            source.connect(processor);
            processor.connect(inputCtx.destination);
          },
          onmessage: async (msg: LiveServerMessage) => {
            // Handle Transcriptions
            if (msg.serverContent?.inputTranscription) {
              currentInputTrans.current += msg.serverContent.inputTranscription.text;
            }
            if (msg.serverContent?.outputTranscription) {
              currentOutputTrans.current += msg.serverContent.outputTranscription.text;
            }
            if (msg.serverContent?.turnComplete) {
              const i = currentInputTrans.current;
              const o = currentOutputTrans.current;
              setTranscriptions(prev => [...prev, { role: 'user', text: i }, { role: 'model', text: o }]);
              currentInputTrans.current = '';
              currentOutputTrans.current = '';
            }

            // Handle Audio
            const audioB64 = msg.serverContent?.modelTurn?.parts?.[0]?.inlineData?.data;
            if (audioB64) {
              const bytes = decodeBase64(audioB64);
              const buffer = await decodeAudioData(bytes, outputCtx, 24000, 1);
              
              nextStartTimeRef.current = Math.max(nextStartTimeRef.current, outputCtx.currentTime);
              const source = outputCtx.createBufferSource();
              source.buffer = buffer;
              source.connect(outputCtx.destination);
              source.start(nextStartTimeRef.current);
              nextStartTimeRef.current += buffer.duration;
              sourcesRef.current.add(source);
              source.onended = () => sourcesRef.current.delete(source);
            }

            if (msg.serverContent?.interrupted) {
              sourcesRef.current.forEach(s => {
                try { s.stop(); } catch (e) {}
              });
              sourcesRef.current.clear();
              nextStartTimeRef.current = 0;
            }
          },
          onerror: (e) => {
            console.error("Live Muse Error:", e);
            stopSession();
          },
          onclose: () => {
            stopSession();
          }
        }
      });

      sessionRef.current = await sessionPromise;
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="max-w-4xl mx-auto flex flex-col items-center animate-in fade-in duration-500">
      <div className="mb-12 text-center">
        <h2 className="text-3xl font-bold mb-2">Live Muse</h2>
        <p className="text-zinc-400">Real-time voice brainstorming for high-stakes creative projects.</p>
      </div>

      <div className="relative w-72 h-72 mb-12 flex items-center justify-center">
        <div className={`absolute inset-0 rounded-full bg-amber-500/20 blur-3xl transition-opacity duration-1000 ${isActive ? 'opacity-40' : 'opacity-0'}`} />
        <div className={`w-48 h-48 rounded-full border-4 border-amber-500/30 flex items-center justify-center transition-all duration-500 ${isActive ? 'scale-110' : 'scale-100'}`}>
          <div className={`w-40 h-40 rounded-full border-2 border-amber-500 flex items-center justify-center relative overflow-hidden`}>
            {isActive ? (
              <div className="flex gap-1.5 items-end">
                {[1, 2, 3, 4, 5, 6, 7].map(i => (
                  <div key={i} className="w-1.5 bg-amber-500 rounded-full" style={{ height: `${Math.random() * 40 + 10}px`, transition: 'height 0.1s ease' }} />
                ))}
              </div>
            ) : (
              <svg className="w-16 h-16 text-amber-500" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M19 11a7 7 0 01-7 7m0 0a7 7 0 01-7-7m7 7v4m0 0H8m4 0h4m-4-8a3 3 0 01-3-3V5a3 3 0 116 0v6a3 3 0 01-3 3z" /></svg>
            )}
          </div>
        </div>
      </div>

      <div className="space-y-4 w-full max-w-lg mb-12">
        {isActive ? (
          <button
            onClick={stopSession}
            className="w-full py-5 bg-rose-500 text-white rounded-2xl font-bold hover:bg-rose-400 transition-all shadow-[0_0_30px_rgba(244,63,94,0.3)]"
          >
            End Brainstorming
          </button>
        ) : (
          <button
            onClick={startSession}
            className="w-full py-5 bg-amber-500 text-zinc-950 rounded-2xl font-bold hover:bg-amber-400 transition-all shadow-[0_0_30px_rgba(245,158,11,0.3)]"
          >
            Start Live Consultation
          </button>
        )}
        <p className="text-center text-xs text-zinc-500">Live API uses Gemini 2.5 Flash Native Audio for &lt; 1s latency.</p>
      </div>

      <div className="w-full bg-zinc-900/50 border border-zinc-800 rounded-3xl p-6 h-64 overflow-y-auto">
        <p className="text-xs font-bold text-zinc-500 uppercase tracking-widest mb-4">Transcription Logs</p>
        <div className="space-y-4">
          {transcriptions.length === 0 && <p className="text-zinc-600 text-sm italic">Logs will appear here during session...</p>}
          {transcriptions.map((t, idx) => (
            <div key={idx} className={`flex gap-3 text-sm ${t.role === 'user' ? 'text-zinc-400' : 'text-amber-500'}`}>
              <span className="font-bold shrink-0">{t.role === 'user' ? 'You:' : 'Muse:'}</span>
              <span>{t.text}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default LiveMuse;
