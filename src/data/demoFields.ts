import { AnalysisResult, HistoryRecord, ProblemArea, RecommendationItem, UploadedImageFile } from '../types';

export const sampleTomatoBands: UploadedImageFile[] = [
  {
    id: 'tomato-wide',
    name: 'Tomato_Field_Overview.jpg',
    band: 'RGB',
    size: 194173,
    previewUrl: '/sample-field/tomato_field_wide.jpg',
    status: 'ready',
    timestamp: '27 Oct 2026'
  },
  {
    id: 'tomato-close1',
    name: 'Mulch_Bed_Plant_01.jpg',
    band: 'Green',
    size: 218915,
    previewUrl: '/sample-field/tomato_plant_close1.jpg',
    status: 'ready',
    timestamp: '27 Oct 2026'
  },
  {
    id: 'tomato-close2',
    name: 'Mulch_Bed_Plant_02.jpg',
    band: 'RedEdge',
    size: 247909,
    previewUrl: '/sample-field/tomato_plant_close2.jpg',
    status: 'ready',
    timestamp: '27 Oct 2026'
  },
  {
    id: 'tomato-spray',
    name: 'Furrow_Spraying_Row.jpg',
    band: 'NIR',
    size: 394849,
    previewUrl: '/sample-field/tomato_field_spraying.jpg',
    status: 'ready',
    timestamp: '27 Oct 2026'
  }
];

export const sampleBands: UploadedImageFile[] = sampleTomatoBands;


export const sampleProblems: ProblemArea[] = [
  {
    id: 'prob-1',
    titleKey: 'waterStressTitle',
    descKey: 'waterStressDesc',
    severity: 'medium',
    zone: 'North-East Sector (Zone A)',
    coordinates: { x: 74, y: 26, radius: 18 },
    techMetric: 'NDVI 0.38 (Deficit 22% vs baseline)',
    actionKey: 'recWaterTitle'
  },
  {
    id: 'prob-2',
    titleKey: 'cropStressTitle',
    descKey: 'cropStressDesc',
    severity: 'low',
    zone: 'Central Corridor (Zone B)',
    coordinates: { x: 48, y: 52, radius: 14 },
    techMetric: 'Chlorophyll Index 34.2 (Mild stagnation)',
    actionKey: 'recGrowthTitle'
  },
  {
    id: 'prob-3',
    titleKey: 'diseaseAreaTitle',
    descKey: 'diseaseAreaDesc',
    severity: 'high',
    zone: 'Western Perimeter (Zone C)',
    coordinates: { x: 22, y: 70, radius: 12 },
    techMetric: 'Spectral Anomaly: High Red Reflectance / NIR Drop',
    actionKey: 'recInspectTitle'
  }
];

export const sampleRecommendations: RecommendationItem[] = [
  {
    id: 'rec-1',
    priority: 'high',
    titleKey: 'recWaterTitle',
    descKey: 'recWaterDesc',
    actionTextKey: 'btnViewArea',
    iconType: 'water',
    targetProblemId: 'prob-1',
    expertConsultRequired: false
  },
  {
    id: 'rec-2',
    priority: 'high',
    titleKey: 'recInspectTitle',
    descKey: 'recInspectDesc',
    actionTextKey: 'btnViewArea',
    iconType: 'alert',
    targetProblemId: 'prob-3',
    expertConsultRequired: true
  },
  {
    id: 'rec-3',
    priority: 'medium',
    titleKey: 'recGrowthTitle',
    descKey: 'recGrowthDesc',
    actionTextKey: 'btnViewArea',
    iconType: 'crop',
    targetProblemId: 'prob-2',
    expertConsultRequired: false
  },
  {
    id: 'rec-4',
    priority: 'low',
    titleKey: 'recMonitorTitle',
    descKey: 'recMonitorDesc',
    actionTextKey: 'btnViewArea',
    iconType: 'calendar',
    expertConsultRequired: false
  }
];

export const sampleAnalysisResult: AnalysisResult = {
  id: 'analysis-2026-10-05-01',
  date: '05 Oct 2026',
  fieldName: 'Field 01 - North Plot',
  cropType: 'Wheat (Triticum aestivum)',
  acreage: 4.5,
  overallHealth: 'good',
  overallHealthLabelKey: 'healthStatusGood',
  healthPercent: 72,
  needsAttentionPercent: 20,
  possibleProblemPercent: 8,
  waterStress: 'medium',
  diseaseRisk: 'low',
  cropConditionOutlook: 'improving',
  problems: sampleProblems,
  techDetails: {
    meanNdvi: 0.74,
    nirReflectance: 0.68,
    redReflectance: 0.08,
    fusionAlgorithm: 'Deep Residual Wavelet Fusion (DRWF-v3)',
    resolution: '0.25 m / pixel (UAV Multispectral)',
    spectralBandsUsed: ['Green (560nm)', 'Red (668nm)', 'RedEdge (705nm)', 'NIR (840nm)'],
    sensorType: 'Multispectral 5-Band Agricultural Array'
  }
};

export const sampleHistory: HistoryRecord[] = [
  {
    id: 'hist-3',
    date: '05 Oct 2026',
    fieldName: 'Field 01 - North Plot',
    cropType: 'Wheat',
    healthStatus: 'good',
    healthPercent: 72,
    notes: 'Current scan. Good vegetative growth following recent irrigation.'
  },
  {
    id: 'hist-2',
    date: '22 Sep 2026',
    fieldName: 'Field 01 - North Plot',
    cropType: 'Wheat',
    healthStatus: 'moderate',
    healthPercent: 65,
    notes: 'Early tillering stage; observed mild water deficiency on east ridge.'
  },
  {
    id: 'hist-1',
    date: '10 Sep 2026',
    fieldName: 'Field 01 - North Plot',
    cropType: 'Wheat',
    healthStatus: 'moderate',
    healthPercent: 58,
    notes: 'Post-emergence check. Seedling establishment was steady.'
  }
];
