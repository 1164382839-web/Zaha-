export interface AnalysisPreset {
  id: string;
  label: string;
  icon: string; // Material icon name
  prompt: string;
  description: string;
}

export interface GeneratedImage {
  id: string;
  originalImage: string; // Base64
  generatedImage: string; // Base64 or URL
  prompt: string;
  timestamp: number;
}

export enum AppState {
  IDLE = 'IDLE',
  PROCESSING = 'PROCESSING',
  ERROR = 'ERROR',
  SUCCESS = 'SUCCESS'
}
