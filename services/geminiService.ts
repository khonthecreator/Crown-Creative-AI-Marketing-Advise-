
import { GoogleGenAI, Type, Modality } from "@google/genai";
import { MarketingLead } from "../types";

export const createAiClient = () => {
  return new GoogleGenAI({ apiKey: process.env.API_KEY });
};

export const analyzeMarketingPlan = async (lead: MarketingLead) => {
  const ai = createAiClient();
  const prompt = `
    You are the Lead Social Media Marketing Advisor for Crown Creative, specializing in the Myanmar market. 
    Your tone must be professional, simple, and business-friendly. 
    Language: Myanmar (Burmese).

    Rules:
    - Do NOT mention the business name in your response.
    - Use MMK currency exclusively.
    - Minimum suggested budget must be at least 1,500,000 MMK.
    - Platform priority: Facebook first, TikTok second.
    - Focus on realistic growth projections for 3, 6, and 12 months.
    - If the user is NOT running ads (isDoingAds === 'No'), you MUST start the response by asking 2 critical clarification questions to understand their readiness before providing the strategy.
    - End the response with a call-to-action (CTA) to Crown Creative for a free professional consultation.
    - Include a disclaimer: "This is AI-generated advice, not a final strategy."

    User Business Context:
    - Business Type: ${lead.businessType}
    - Running Ads: ${lead.isDoingAds}
    - Monthly Budget: ${lead.monthlyBudget} MMK
    - Content Volume: ${lead.contentCount}
    - Current Sales: ${lead.currentSales} MMK/day
    - Target Sales: ${lead.targetSales} MMK/day
    - Goal: ${lead.goal}
    - Challenges: ${lead.challenges}
    - Preferred Platforms: ${lead.platform}

    Provide the response in JSON format strictly adhering to these keys:
    {
      "summary": "Current situation summary in Myanmar. If ads='No', include the 2 clarification questions here.",
      "budgetSuggestion": "Suggested budget breakdown (Min 1,500,000 MMK)",
      "contentRecommendation": "Content type and frequency advice",
      "platformStrategy": "Detailed strategy for Facebook and TikTok",
      "resultTimeline": "Realistic growth milestones (3, 6, 12 months)",
      "swot": {
        "strengths": ["string"],
        "weaknesses": ["string"],
        "opportunities": ["string"],
        "threats": ["string"]
      },
      "cta": "Crown Creative free consulting CTA text with disclaimer"
    }
  `;

  const response = await ai.models.generateContent({
    model: 'gemini-3-flash-preview',
    contents: prompt,
    config: {
      responseMimeType: "application/json",
      responseSchema: {
        type: Type.OBJECT,
        properties: {
          summary: { type: Type.STRING },
          budgetSuggestion: { type: Type.STRING },
          contentRecommendation: { type: Type.STRING },
          platformStrategy: { type: Type.STRING },
          resultTimeline: { type: Type.STRING },
          swot: {
            type: Type.OBJECT,
            properties: {
              strengths: { type: Type.ARRAY, items: { type: Type.STRING } },
              weaknesses: { type: Type.ARRAY, items: { type: Type.STRING } },
              opportunities: { type: Type.ARRAY, items: { type: Type.STRING } },
              threats: { type: Type.ARRAY, items: { type: Type.STRING } }
            }
          },
          cta: { type: Type.STRING }
        }
      }
    }
  });

  return JSON.parse(response.text || '{}');
};

export const generateImage = async (prompt: string, aspectRatio: "1:1" | "3:4" | "4:3" | "9:16" | "16:9") => {
  const ai = createAiClient();
  const response = await ai.models.generateContent({
    model: 'gemini-2.5-flash-image',
    contents: { parts: [{ text: prompt }] },
    config: { imageConfig: { aspectRatio } }
  });
  for (const part of response.candidates?.[0]?.content?.parts || []) {
    if (part.inlineData) {
      return `data:${part.inlineData.mimeType};base64,${part.inlineData.data}`;
    }
  }
  throw new Error("No image data found");
};

export const startVideoGeneration = async (prompt: string, aspectRatio: '16:9' | '9:16') => {
  const ai = createAiClient();
  return await ai.models.generateVideos({
    model: 'veo-3.1-fast-generate-preview',
    prompt: prompt,
    config: { numberOfVideos: 1, resolution: '720p', aspectRatio }
  });
};

export const pollVideoOperation = async (operation: any) => {
  const ai = createAiClient();
  return await ai.operations.getVideosOperation({ operation });
};

export const createTextChat = (systemInstruction: string) => {
  const ai = createAiClient();
  return ai.chats.create({
    model: 'gemini-3-flash-preview',
    config: { systemInstruction }
  });
};

export const generateSpeech = async (text: string, voiceName: string) => {
  const ai = createAiClient();
  const response = await ai.models.generateContent({
    model: "gemini-2.5-flash-preview-tts",
    contents: [{ parts: [{ text }] }],
    config: {
      responseModalities: [Modality.AUDIO],
      speechConfig: { voiceConfig: { prebuiltVoiceConfig: { voiceName } } }
    }
  });
  return response.candidates?.[0]?.content?.parts?.[0]?.inlineData?.data || '';
};

export function decodeBase64(base64: string) {
  const binaryString = atob(base64);
  const bytes = new Uint8Array(binaryString.length);
  for (let i = 0; i < binaryString.length; i++) bytes[i] = binaryString.charCodeAt(i);
  return bytes;
}

export function encodeUint8Array(bytes: Uint8Array) {
  let binary = '';
  for (let i = 0; i < bytes.byteLength; i++) binary += String.fromCharCode(bytes[i]);
  return btoa(binary);
}

export async function decodeAudioData(data: Uint8Array, ctx: AudioContext, sampleRate: number, numChannels: number): Promise<AudioBuffer> {
  const dataInt16 = new Int16Array(data.buffer);
  const frameCount = dataInt16.length / numChannels;
  const buffer = ctx.createBuffer(numChannels, frameCount, sampleRate);
  for (let channel = 0; channel < numChannels; channel++) {
    const channelData = buffer.getChannelData(channel);
    for (let i = 0; i < frameCount; i++) channelData[i] = dataInt16[i * numChannels + channel] / 32768.0;
  }
  return buffer;
}
