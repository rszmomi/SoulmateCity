export enum ElementType {
  Wood = 'Wood',
  Fire = 'Fire',
  Earth = 'Earth',
  Metal = 'Metal',
  Water = 'Water',
}

export interface UserInput {
  birthDate: string; // YYYY-MM-DD
  birthTime: string; // HH:mm
}

export interface QuizAnswers {
  preferredSeason: string;
  energyLevel: string;
  colorPreference: string;
  environment: string;
}

export interface ElementScore {
  element: ElementType;
  score: number; // 0-100
}

export interface CityAnalysis {
  cityName: string;
  tier: string;
  matchScore: number; // 0-100
  keywords: string[];
  summary: string;
  
  // New fields for image
  landmarkName: string; // English name for image generation
  landmarkNameCN: string; // Chinese name for display
  imageUrl?: string; // Base64 or URL of the generated image

  // Element scores for the city itself (what it provides)
  cityElements: ElementScore[];
  
  // Detailed Analysis
  careerAnalysis: string;
  loveAnalysis: string;
  wealthAnalysis: string;
  fortuneAnalysis: string;
}

export interface BaziResult {
  dayMaster: string; // The user's element
  favorableElements: string[]; // Elements that help the user
  userElementProfile: ElementScore[]; // The user's needs/composition
  cities: CityAnalysis[];
}

export const ELEMENT_COLORS: Record<ElementType, string> = {
  [ElementType.Wood]: '#22c55e', // green-500
  [ElementType.Fire]: '#ef4444', // red-500
  [ElementType.Earth]: '#eab308', // yellow-500
  [ElementType.Metal]: '#64748b', // slate-500
  [ElementType.Water]: '#3b82f6', // blue-500
};