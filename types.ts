export interface BrandColor {
  hex: string;
  name: string;
  usage: string;
}

export interface BrandFont {
  name: string;
  type: 'Serif' | 'Sans Serif' | 'Display' | 'Monospace' | 'Script';
  usage: string;
}

export interface BrandVoice {
  tone: string[];
  keywords: string[];
  missionStatement: string;
  audience: string;
}

// --- New Strategic Types ---

export interface SWOT {
  strengths: string[];
  weaknesses: string[];
  opportunities: string[];
  threats: string[];
}

export interface CompetitorDeepDive {
  name: string;
  swot: SWOT;
}

export interface CompetitorAnalysis {
  local: string[];
  national: string[];
  global: string[];
  deepDive: CompetitorDeepDive[]; // New detailed SWOT section
}

export interface MarketPositioning {
  primary: string;
  secondary: string;
  tertiary: string;
}

export interface CustomerSegment {
  name: string;
  percentage: string;
  description: string;
  painPoints: string[];
}

export interface BrandStory {
  visionaryLeap: string;
  missionStatement: string; // Distinct from the short one in voice
  archetype: string;
  personalityTraits: string[];
}

export interface BrandProfile {
  businessOverview: {
    coreIdentity: string;
    revenueEstimate: string; // New Financial Field
    positioning: MarketPositioning;
    competitors: CompetitorAnalysis;
    competitiveAdvantages: string[];
  };
  customerDemographics: {
    segments: CustomerSegment[];
  };
  products: {
    topRevenue: string[];
    emergingGrowth: string[];
  };
  valueProposition: {
    primaryValueDrivers: string[];
    emotionalBenefits: string[];
  };
  story: BrandStory;
}

export interface BrandKit {
  name: string;
  url: string;
  summary: string;
  colors: BrandColor[];
  fonts: BrandFont[];
  voice: BrandVoice;
  profile: BrandProfile; // New detailed profile
}

export enum AgentState {
  IDLE = 'IDLE',
  CRAWLING = 'CRAWLING',
  EXTRACTING = 'EXTRACTING',
  VECTORIZING = 'VECTORIZING',
  COMPLETE = 'COMPLETE',
  ERROR = 'ERROR'
}

export interface LogEntry {
  timestamp: string;
  level: 'INFO' | 'WARN' | 'SUCCESS' | 'ERROR';
  message: string;
}

// --- Manual Ingestion Types ---

export interface UploadedFile {
  mimeType: string;
  data: string; // base64 without prefix
  name?: string;
}

export interface ManualInputData {
  name: string;
  products: string;
  customers: string;
  location: string;
  visuals: UploadedFile[];
  documents: UploadedFile[];
}