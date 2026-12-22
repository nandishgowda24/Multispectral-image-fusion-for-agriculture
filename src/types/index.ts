export type Language = 'en' | 'kn' | 'hi';

export type NavigationPage = 
  | 'home'
  | 'upload'
  | 'fusion'
  | 'detection'
  | 'prediction'
  | 'simulation'
  | 'recommendation'
  | 'summary'
  | 'history'
  | 'settings'
  | 'help';

export type SpectralBand = 'RGB' | 'NIR' | 'Red' | 'Green' | 'RedEdge' | 'Thermal';

export interface UploadedImageFile {
  id: string;
  name: string;
  band: SpectralBand;
  size: number;
  previewUrl: string;
  status: 'ready' | 'validating' | 'error';
  timestamp: string;
}

export type HealthStatus = 'good' | 'moderate' | 'poor';
export type RiskLevel = 'low' | 'medium' | 'high';

export interface ProblemArea {
  id: string;
  titleKey: string;
  descKey: string;
  severity: RiskLevel;
  zone: string;
  coordinates: { x: number; y: number; radius: number };
  boundingBox?: { x: number; y: number; width: number; height: number };
  rowNumber?: number;
  confidence?: number;
  techMetric: string;
  actionKey: string;
}

export interface AnalysisResult {
  id: string;
  date: string;
  fieldName: string;
  cropType: string;
  acreage: number;
  overallHealth: HealthStatus;
  overallHealthLabelKey: string;
  healthPercent: number;
  needsAttentionPercent: number;
  possibleProblemPercent: number;
  waterStress: RiskLevel;
  diseaseRisk: RiskLevel;
  cropConditionOutlook: 'improving' | 'stable' | 'declining';
  problems: ProblemArea[];
  techDetails: {
    meanNdvi: number;
    nirReflectance: number;
    redReflectance: number;
    fusionAlgorithm: string;
    resolution: string;
    spectralBandsUsed: string[];
    sensorType: string;
  };
  userImageUrl?: string;
  fusedImageUrl?: string;
  healthOverlayUrl?: string;
  stressOverlayUrl?: string;
}

export interface SimulationParams {
  waterLevel: 'dry' | 'normal' | 'high';
  temperature: 'low' | 'normal' | 'high';
  fertilizer: 'low' | 'normal' | 'high';
  rainfall: 'low' | 'normal' | 'high';
}

export interface SimulationResult {
  simulatedHealth: HealthStatus;
  healthyPercent: number;
  stressedPercent: number;
  impactMessageKey: string;
  zoneImpact: string;
}

export interface RecommendationItem {
  id: string;
  priority: 'high' | 'medium' | 'low';
  titleKey: string;
  descKey: string;
  actionTextKey: string;
  iconType: 'water' | 'crop' | 'alert' | 'calendar';
  targetProblemId?: string;
  expertConsultRequired: boolean;
}

export interface HistoryRecord {
  id: string;
  date: string;
  fieldName: string;
  cropType: string;
  healthStatus: HealthStatus;
  healthPercent: number;
  notes: string;
}

export interface UserNotification {
  id: string;
  type: 'info' | 'warning' | 'success';
  titleKey: string;
  descKey: string;
  time: string;
  read: boolean;
}

export interface FarmerProfile {
  name: string;
  farmName: string;
  location: string;
  primaryCrop: string;
  acres: number;
  phone: string;
  voiceEnabled: boolean;
}
