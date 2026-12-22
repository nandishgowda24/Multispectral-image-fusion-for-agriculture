import { AnalysisResult, SimulationParams, SimulationResult, Language } from '../types';

export interface SimulatedHotspot {
  id: string;
  label: string;
  x: number;
  y: number;
  baseRadius: number;
  simulatedRadius: number;
  status: 'recovered' | 'warning' | 'severe';
  color: string;
  description: string;
}

export interface DetailedSimulationResult extends SimulationResult {
  deltaPercent: number;
  soilMoisturePercent: number;
  rootZoneTempC: number;
  projectedYieldRetention: number;
  economicImpact: string;
  actionAdvice: string;
  impactTitle: string;
  impactExplanation: string;
  simulatedHotspots: SimulatedHotspot[];
  speech: Record<Language, string>;
}

export type PresetScenarioKey = 'drought' | 'monsoon' | 'optimal' | 'cold' | 'custom';

export interface PresetScenario {
  id: PresetScenarioKey;
  labelKey: string;
  label: string;
  icon: string;
  params: SimulationParams;
  badge: string;
  description: string;
}

export const PRESET_SCENARIOS: PresetScenario[] = [
  {
    id: 'optimal',
    labelKey: 'presetOptimal',
    label: 'Optimal Drip & Fertigation',
    icon: '💧',
    params: { waterLevel: 'normal', temperature: 'normal', fertilizer: 'high', rainfall: 'normal' },
    badge: 'Best Yield Trajectory',
    description: 'Scheduled early drip cycles with balanced NPK nutrients under plastic mulch beds.'
  },
  {
    id: 'drought',
    labelKey: 'presetDrought',
    label: 'Drought & Heatwave',
    icon: '☀️',
    params: { waterLevel: 'dry', temperature: 'high', fertilizer: 'low', rainfall: 'low' },
    badge: 'Critical Stress Risk',
    description: 'Extended dry spell with ambient temperatures exceeding 36°C and zero irrigation.'
  },
  {
    id: 'monsoon',
    labelKey: 'presetMonsoon',
    label: 'Heavy Rain / Waterlogging',
    icon: '🌧️',
    params: { waterLevel: 'high', temperature: 'normal', fertilizer: 'low', rainfall: 'high' },
    badge: 'Drainage Risk',
    description: 'Torrential rainfall causing water pooling in furrow walkways and root zone saturation.'
  },
  {
    id: 'cold',
    labelKey: 'presetCold',
    label: 'Cold Shock & High Humidity',
    icon: '❄️',
    params: { waterLevel: 'high', temperature: 'low', fertilizer: 'normal', rainfall: 'normal' },
    badge: 'Foliar Fungus Risk',
    description: 'Unseasonably cool temperatures with persistent canopy dampness.'
  }
];

/**
 * Advanced agronomic calculation simulating crop physiological responses
 * to soil moisture, temperature, nutrient availability, and precipitation.
 */
export function calculateSimulation(
  params: SimulationParams,
  analysis?: AnalysisResult
): DetailedSimulationResult {
  const baseHealth = analysis?.healthPercent ?? 74;
  const cropType = analysis?.cropType || 'Tomato / Vegetable Crop';
  const problems = analysis?.problems || [];

  // Environmental scoring
  let waterScore = 0; // -2 (severely dry) to +1 (optimal) to -1 (waterlogged)
  if (params.waterLevel === 'dry') waterScore -= 2.2;
  else if (params.waterLevel === 'normal') waterScore += 1.2;
  else if (params.waterLevel === 'high') waterScore -= 0.6; // excess moisture

  let rainScore = 0;
  if (params.rainfall === 'low') rainScore -= 1.4;
  else if (params.rainfall === 'normal') rainScore += 0.8;
  else if (params.rainfall === 'high') rainScore -= 0.5;

  let tempScore = 0;
  if (params.temperature === 'high') tempScore -= 1.8;
  else if (params.temperature === 'normal') tempScore += 1.0;
  else if (params.temperature === 'low') tempScore -= 0.8;

  let fertScore = 0;
  if (params.fertilizer === 'high') fertScore += 1.6;
  else if (params.fertilizer === 'normal') fertScore += 0.8;
  else if (params.fertilizer === 'low') fertScore -= 1.2;

  // Salt burn penalty if high fertilizer + dry soil
  if (params.fertilizer === 'high' && (params.waterLevel === 'dry' || params.rainfall === 'low')) {
    fertScore -= 2.4; // Fertilizer salt toxicity in dry root zone
  }

  // Aggregate biophysical delta
  const netDelta = (waterScore * 8) + (rainScore * 5) + (tempScore * 6) + (fertScore * 5);
  const rawHealthy = Math.round(baseHealth + netDelta);
  const healthyPercent = Math.min(96, Math.max(22, rawHealthy));
  const stressedPercent = 100 - healthyPercent;
  const deltaPercent = healthyPercent - baseHealth;

  // Determine health category
  const simulatedHealth = healthyPercent >= 72 ? 'good' : healthyPercent >= 48 ? 'moderate' : 'poor';

  // Biophysical telemetry
  let soilMoisturePercent = 75;
  let rootZoneTempC = 25;
  let projectedYieldRetention = 94;

  if (params.waterLevel === 'dry' && params.temperature === 'high') {
    soilMoisturePercent = 18;
    rootZoneTempC = 37.5;
    projectedYieldRetention = 62;
  } else if (params.waterLevel === 'dry' || params.rainfall === 'low') {
    soilMoisturePercent = 32;
    rootZoneTempC = 31.0;
    projectedYieldRetention = 76;
  } else if (params.waterLevel === 'high' && params.rainfall === 'high') {
    soilMoisturePercent = 94;
    rootZoneTempC = 21.0;
    projectedYieldRetention = 74;
  } else if (params.fertilizer === 'high' && params.waterLevel === 'normal') {
    soilMoisturePercent = 80;
    rootZoneTempC = 24.5;
    projectedYieldRetention = 98;
  } else {
    soilMoisturePercent = 68;
    rootZoneTempC = 26.0;
    projectedYieldRetention = 90;
  }

  // Dynamic impact title & message
  let impactTitle = '';
  let impactExplanation = '';
  let impactMessageKey = 'simMsgNormal';
  let zoneImpact = 'Bed Row 1 (North Mulch) & Central Bed Row 2';
  let economicImpact = '';
  let actionAdvice = '';

  if (params.waterLevel === 'dry' && params.temperature === 'high') {
    impactTitle = 'Critical Drought & Mulch Heat Stress Alert';
    impactExplanation = `Extreme daytime heat combined with dry laterals triggers severe root desiccation beneath plastic mulch. Canopy vigor collapses by ${Math.abs(deltaPercent)}%, inducing irreversible blossom abortion.`;
    impactMessageKey = 'simMsgDryHot';
    zoneImpact = 'Bed Row 1 (North Mulch) & Southern Furrows';
    economicImpact = 'High Risk: Estimated ₹18,000–₹24,000 / acre crop loss if unwatered';
    actionAdvice = 'Immediately run a 3-hour drip cycle before 7:00 AM; mulch soil must not exceed 30°C.';
  } else if (params.waterLevel === 'high' && params.rainfall === 'high') {
    impactTitle = 'Waterlogging & Root Asphyxiation Alert';
    impactExplanation = `Excess rainwater saturating furrow walkways deprives root feeder hairs of oxygen. Mild chlorosis and collar rot risk spreads to ${stressedPercent}% of low-lying bed rows.`;
    impactMessageKey = 'simMsgExcessWater';
    zoneImpact = 'Furrow Walkways between Bed Row 2 & Row 3';
    economicImpact = 'Moderate Risk: Potential 15–20% loss due to fungal collar rot';
    actionAdvice = 'Dig temporary drainage cuts at bed furrow exits to drain standing water within 12 hours.';
  } else if (deltaPercent >= 6) {
    impactTitle = 'Optimal Vegetative Expansion & High Fruit Setting';
    impactExplanation = `Adequate moisture and steady fertigation accelerate leaf canopy expansion by +${deltaPercent}%. Foliar shade protects maturing fruit clusters and boosts Grade-A crate harvest.`;
    impactMessageKey = 'simMsgGoodRain';
    zoneImpact = 'Full plot vegetative canopy';
    economicImpact = 'Maximum Yield: Locks in +₹15,000 / acre premium harvest value';
    actionAdvice = 'Maintain current drip cycle interval and inspect emitters for uniform flow.';
  } else {
    impactTitle = 'Stable Vegetative Equilibrium';
    impactExplanation = `Under normal field parameters, crop health remains stable at ${healthyPercent}%. Regular transpiration keeps root temperatures within the safe 24–27°C growth zone.`;
    impactMessageKey = 'simMsgNormal';
    zoneImpact = 'Central Corridor & Eastern Bed Row 1';
    economicImpact = 'Baseline harvest maintained (~90% potential retention)';
    actionAdvice = 'Continue routine crop scouting and weekly emitter flushing.';
  }

  // Generate dynamic simulated hotspots showing physical spatial redistribution
  const p1 = problems[0] || { coordinates: { x: 74.2, y: 26.5, radius: 16 } };
  const p2 = problems[1] || { coordinates: { x: 48.6, y: 53.4, radius: 14 } };
  const p3 = problems[2] || { coordinates: { x: 23.8, y: 72.1, radius: 18 } };

  let expansionFactor = 1.0;
  if (simulatedHealth === 'poor') expansionFactor = 2.4;
  else if (simulatedHealth === 'moderate') expansionFactor = 1.5;
  else expansionFactor = 0.45; // shrinks dramatically under optimal conditions

  const simulatedHotspots: SimulatedHotspot[] = [
    {
      id: 'sim-hs-1',
      label: 'Bed Row 1 (North Mulch)',
      x: p1.coordinates.x,
      y: p1.coordinates.y,
      baseRadius: p1.coordinates.radius || 16,
      simulatedRadius: Math.round((p1.coordinates.radius || 16) * expansionFactor),
      status: simulatedHealth === 'good' ? 'recovered' : simulatedHealth === 'moderate' ? 'warning' : 'severe',
      color: simulatedHealth === 'good' ? '#22c55e' : simulatedHealth === 'moderate' ? '#f59e0b' : '#ef4444',
      description: simulatedHealth === 'good' 
        ? 'Drip pressure restored; root turgor fully recovered' 
        : 'Subterranean moisture depleted; heat building under mulch'
    },
    {
      id: 'sim-hs-2',
      label: 'Bed Row 2 (Center Drip)',
      x: p2.coordinates.x,
      y: p2.coordinates.y,
      baseRadius: p2.coordinates.radius || 14,
      simulatedRadius: Math.round((p2.coordinates.radius || 14) * (expansionFactor * 0.9)),
      status: simulatedHealth === 'good' ? 'recovered' : 'warning',
      color: simulatedHealth === 'good' ? '#22c55e' : '#f59e0b',
      description: simulatedHealth === 'good'
        ? 'Canopy closes over bed gap; weed competition suppressed'
        : 'Weed growth accelerates along furrow walkways'
    },
    {
      id: 'sim-hs-3',
      label: 'Bed Row 3 (South Furrow)',
      x: p3.coordinates.x,
      y: p3.coordinates.y,
      baseRadius: p3.coordinates.radius || 18,
      simulatedRadius: Math.round((p3.coordinates.radius || 18) * expansionFactor),
      status: simulatedHealth === 'good' ? 'recovered' : 'severe',
      color: simulatedHealth === 'good' ? '#22c55e' : '#ef4444',
      description: params.rainfall === 'high' || params.waterLevel === 'high'
        ? 'High moisture increases collar rot and foliar blight incubation'
        : simulatedHealth === 'good'
        ? 'Chlorotic foliage stabilized and renewed with fresh shoots'
        : 'Foliar wilting and severe leaf curl progressing downwind'
    }
  ];

  // Multilingual voice speech
  const speechEn = `Simulation result for ${cropType}. Under these simulated conditions, overall healthy canopy is projected at ${healthyPercent} percent, which is a change of ${deltaPercent >= 0 ? '+' : ''}${deltaPercent} percent from your baseline. Root zone moisture reaches ${soilMoisturePercent} percent. ${impactExplanation} Recommendation: ${actionAdvice}`;

  const speechKn = `ನಿಮ್ಮ ${cropType} ಹೊಲದ ಪರಿಸ್ಥಿತಿ ಪರೀಕ್ಷೆಯ ಫಲಿತಾಂಶ. ಈ ವಾತಾವರಣದಲ್ಲಿ ಆರೋಗ್ಯಕರ ಬೆಳೆಯ ಪ್ರಮಾಣ ಶೇಕಡಾ ${healthyPercent} ಕ್ಕೆ ಬದಲಾಗುತ್ತದೆ (${deltaPercent >= 0 ? '+' : ''}${deltaPercent}% ವ್ಯತ್ಯಾಸ). ಮಣ್ಣಿನ ತೇವಾಂಶ ಶೇಕಡಾ ${soilMoisturePercent} ಇರುತ್ತದೆ. ಮುಖ್ಯ ಸಲಹೆ: ${actionAdvice}`;

  const speechHi = `आपकी ${cropType} फसल के सिमुलेशन परीक्षण का परिणाम। इन परिस्थितियों में स्वस्थ फसल का स्तर ${healthyPercent} प्रतिशत रहने का अनुमान है (${deltaPercent >= 0 ? '+' : ''}${deltaPercent}% का बदलाव)। मिट्टी में नमी ${soilMoisturePercent} प्रतिशत रहेगी। मुख्य सलाह: ${actionAdvice}`;

  return {
    simulatedHealth,
    healthyPercent,
    stressedPercent,
    impactMessageKey,
    zoneImpact,
    deltaPercent,
    soilMoisturePercent,
    rootZoneTempC,
    projectedYieldRetention,
    economicImpact,
    actionAdvice,
    impactTitle,
    impactExplanation,
    simulatedHotspots,
    speech: {
      en: speechEn,
      kn: speechKn,
      hi: speechHi
    }
  };
}
