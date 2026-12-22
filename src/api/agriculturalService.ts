import { AnalysisResult, HistoryRecord, RecommendationItem, SimulationParams, SimulationResult, UploadedImageFile } from '../types';
import { sampleAnalysisResult, sampleBands, sampleHistory, sampleRecommendations } from '../data/demoFields';

// Configuration for real backend if deployed
export const API_BASE_URL = (import.meta as any).env?.VITE_API_URL || '/api';
export const USE_MOCK_API = true; // Toggle when connecting to live backend

const delay = (ms: number) => new Promise(resolve => setTimeout(resolve, ms));

export interface FusionProgressCallback {
  (stepIndex: number, stepName: string): void;
}

/**
 * Upload multispectral images
 * POST /api/upload
 */
export async function uploadImages(files: File[]): Promise<UploadedImageFile[]> {
  if (!USE_MOCK_API) {
    const formData = new FormData();
    files.forEach(f => formData.append('files', f));
    const res = await fetch(`${API_BASE_URL}/upload`, { method: 'POST', body: formData });
    return res.json();
  }

  await delay(600);
  return files.map((file, idx) => {
    let band: 'NIR' | 'Red' | 'Green' | 'RedEdge' | 'RGB' = 'NIR';
    const lower = file.name.toLowerCase();
    if (lower.includes('nir')) band = 'NIR';
    else if (lower.includes('rededge') || lower.includes('edge')) band = 'RedEdge';
    else if (lower.includes('red')) band = 'Red';
    else if (lower.includes('green')) band = 'Green';
    else if (lower.includes('rgb')) band = 'RGB';
    else {
      const bands: ('NIR' | 'Red' | 'Green' | 'RedEdge')[] = ['NIR', 'Red', 'Green', 'RedEdge'];
      band = bands[idx % bands.length];
    }

    return {
      id: `upload-${Date.now()}-${idx}`,
      name: file.name,
      band,
      size: file.size,
      previewUrl: URL.createObjectURL(file),
      status: 'ready',
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };
  });
}

/**
 * Fuse multispectral images with step progress
 * POST /api/fusion
 */
export async function fuseImages(
  images: UploadedImageFile[],
  onProgress?: FusionProgressCallback
): Promise<{ success: boolean; fusedId: string }> {
  const steps = [
    'Images received',
    'Image quality checked',
    'Combining field information',
    'Preparing analysis',
    'Generating results'
  ];

  if (!USE_MOCK_API) {
    const res = await fetch(`${API_BASE_URL}/fusion`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ imageIds: images.map(i => i.id) })
    });
    return res.json();
  }

  for (let i = 0; i < steps.length; i++) {
    if (onProgress) onProgress(i, steps[i]);
    await delay(700); // Friendly step visual pacing
  }

  return {
    success: true,
    fusedId: `fused-${Date.now()}`
  };
}

/**
 * Detect crop condition & problem zones
 * POST /api/detection
 */
export async function detectCropCondition(fusedId: string): Promise<AnalysisResult> {
  if (!USE_MOCK_API) {
    const res = await fetch(`${API_BASE_URL}/detection`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fusedId })
    });
    return res.json();
  }

  await delay(500);
  return {
    ...sampleAnalysisResult,
    id: `analysis-${Date.now()}`,
    date: new Date().toLocaleDateString('en-GB', { day: '2-digit', month: 'short', year: 'numeric' })
  };
}

/**
 * Predict future crop risk
 * POST /api/prediction
 */
export async function predictCropRisk(analysisId: string): Promise<{
  healthOutlook: string;
  waterStressRisk: 'low' | 'medium' | 'high';
  diseaseRisk: 'low' | 'medium' | 'high';
  expectedCondition: 'improving' | 'stable' | 'declining';
}> {
  if (!USE_MOCK_API) {
    const res = await fetch(`${API_BASE_URL}/prediction`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ analysisId })
    });
    return res.json();
  }

  await delay(400);
  return {
    healthOutlook: 'Likely to remain healthy',
    waterStressRisk: 'medium',
    diseaseRisk: 'low',
    expectedCondition: 'improving'
  };
}

/**
 * Run dynamic simulation for different weather/water conditions
 * POST /api/simulation
 */
export async function runSimulation(params: SimulationParams): Promise<SimulationResult> {
  if (!USE_MOCK_API) {
    const res = await fetch(`${API_BASE_URL}/simulation`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(params)
    });
    return res.json();
  }

  await delay(450);

  // Dynamic simulation logic based on inputs
  let healthyPercent = 72;
  let stressedPercent = 28;
  let simulatedHealth: 'good' | 'moderate' | 'poor' = 'good';
  let impactMessageKey = 'simMsgNormal';
  let zoneImpact = 'North-East quadrant';

  if (params.waterLevel === 'dry' && params.temperature === 'high') {
    healthyPercent = 48;
    stressedPercent = 52;
    simulatedHealth = 'poor';
    impactMessageKey = 'simMsgDryHot';
    zoneImpact = 'North-East & Central quadrants';
  } else if (params.rainfall === 'high' && params.fertilizer === 'normal') {
    healthyPercent = 88;
    stressedPercent = 12;
    simulatedHealth = 'good';
    impactMessageKey = 'simMsgGoodRain';
    zoneImpact = 'Entire field vegetative cover';
  } else if (params.waterLevel === 'high' && params.rainfall === 'high') {
    healthyPercent = 58;
    stressedPercent = 42;
    simulatedHealth = 'moderate';
    impactMessageKey = 'simMsgExcessWater';
    zoneImpact = 'Low-lying western perimeter';
  } else if (params.waterLevel === 'dry' || params.rainfall === 'low') {
    healthyPercent = 60;
    stressedPercent = 40;
    simulatedHealth = 'moderate';
    impactMessageKey = 'simMsgDryHot';
    zoneImpact = 'Elevated eastern terrace';
  }

  return {
    simulatedHealth,
    healthyPercent,
    stressedPercent,
    impactMessageKey,
    zoneImpact
  };
}

/**
 * Generate actionable agricultural recommendations
 * POST /api/recommendation
 */
export async function generateRecommendations(analysisId: string): Promise<RecommendationItem[]> {
  if (!USE_MOCK_API) {
    const res = await fetch(`${API_BASE_URL}/recommendation`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ analysisId })
    });
    return res.json();
  }

  await delay(400);
  return sampleRecommendations;
}

/**
 * Get past field scan history
 * GET /api/history
 */
export async function getAnalysisHistory(): Promise<HistoryRecord[]> {
  if (!USE_MOCK_API) {
    const res = await fetch(`${API_BASE_URL}/history`);
    return res.json();
  }

  await delay(300);
  return sampleHistory;
}
