
export type AppTab = 'dashboard' | 'consultant' | 'image' | 'video' | 'copy' | 'voice' | 'live';

export interface MarketingLead {
  businessType: string;
  isDoingAds: string;
  monthlyBudget: string;
  contentCount: string;
  currentSales: string;
  targetSales: string;
  goal: string;
  challenges: string;
  platform: string;
  name: string;
  contact: string;
}

export interface MarketingAdvice {
  summary: string;
  swot: {
    strengths: string[];
    weaknesses: string[];
    opportunities: string[];
    threats: string[];
  };
  strategy: string;
  roadmap: string[];
}

export interface GeneratedAsset {
  id: string;
  type: 'image' | 'video' | 'audio';
  url: string;
  prompt: string;
  timestamp: number;
}

export interface ChatMessage {
  role: 'user' | 'model';
  text: string;
}

export interface TranscriptionItem {
  role: 'user' | 'model';
  text: string;
}

/**
 * AIStudio interface and window declaration updated to match environment constraints.
 * Restored 'readonly' modifier to ensure compatibility with existing environment declarations of 'aistudio'.
 */
declare global {
  interface AIStudio {
    hasSelectedApiKey: () => Promise<boolean>;
    openSelectKey: () => Promise<void>;
  }

  interface Window {
    // Restored 'readonly' to resolve the error: All declarations of 'aistudio' must have identical modifiers.
    readonly aistudio: AIStudio;
  }
}