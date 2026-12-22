import React, { useState, useEffect } from 'react';
import { AnalysisResult, NavigationPage, SimulationParams, Language } from '../types';
import { SimulationControls } from './SimulationControls';
import { VoiceGuide } from './VoiceGuide';
import { 
  calculateSimulation, 
  PRESET_SCENARIOS, 
  PresetScenarioKey, 
  DetailedSimulationResult 
} from '../utils/simulationEngine';
import { 
  Sliders, 
  ArrowRight, 
  Sparkles, 
  CheckCircle2, 
  AlertTriangle, 
  TrendingUp, 
  TrendingDown, 
  Eye, 
  Layers, 
  ShieldAlert, 
  Droplets, 
  Sun, 
  Thermometer, 
  IndianRupee,
  RefreshCw
} from 'lucide-react';

interface SimulationPageProps {
  userImageUrl?: string;
  analysisResult?: AnalysisResult;
  onNavigate: (page: NavigationPage) => void;
  language?: Language;
  t: (key: string) => string;
}

export const SimulationPage: React.FC<SimulationPageProps> = ({
  userImageUrl,
  analysisResult,
  onNavigate,
  language = 'en',
  t
}) => {
  const [params, setParams] = useState<SimulationParams>({
    waterLevel: 'normal',
    temperature: 'normal',
    fertilizer: 'normal',
    rainfall: 'normal',
  });

  const [activePreset, setActivePreset] = useState<PresetScenarioKey>('custom');
  const [loading, setLoading] = useState(false);
  const [simulationProgress, setSimulationProgress] = useState(0);
  const [simulationPhaseText, setSimulationPhaseText] = useState('');
  const [viewMode, setViewMode] = useState<'simulated' | 'original'>('simulated');
  const [showGrid, setShowGrid] = useState(false);
  const [hasRun, setHasRun] = useState(true);

  // Compute detailed simulation result
  const [result, setResult] = useState<DetailedSimulationResult>(() =>
    calculateSimulation(params, analysisResult)
  );

  const baseHealth = analysisResult?.healthPercent ?? 74;

  // Run the multi-phase simulation animation
  const executeSimulation = (targetParams = params) => {
    setLoading(true);
    setSimulationProgress(15);
    setSimulationPhaseText('Phase 1/3: Calculating soil moisture & evapotranspiration...');

    setTimeout(() => {
      setSimulationProgress(55);
      setSimulationPhaseText('Phase 2/3: Simulating foliar stomatal conductance & VARI index...');
    }, 280);

    setTimeout(() => {
      setSimulationProgress(90);
      setSimulationPhaseText('Phase 3/3: Projecting spatial stress redistribution across bed rows...');
    }, 550);

    setTimeout(() => {
      const calculated = calculateSimulation(targetParams, analysisResult);
      setResult(calculated);
      setLoading(false);
      setSimulationProgress(100);
      setHasRun(true);
    }, 850);
  };

  const handleParamChange = (key: keyof SimulationParams, value: any) => {
    const next = { ...params, [key]: value };
    setParams(next);
    setActivePreset('custom');
    executeSimulation(next);
  };

  const handleApplyPreset = (presetKey: PresetScenarioKey) => {
    const found = PRESET_SCENARIOS.find(p => p.id === presetKey);
    if (!found) return;

    setActivePreset(presetKey);
    setParams(found.params);
    executeSimulation(found.params);
  };

  const handleReset = () => {
    const normalParams: SimulationParams = {
      waterLevel: 'normal',
      temperature: 'normal',
      fertilizer: 'normal',
      rainfall: 'normal'
    };
    setParams(normalParams);
    setActivePreset('custom');
    executeSimulation(normalParams);
  };

  const displayImage = userImageUrl || analysisResult?.userImageUrl || '/sample-field/tomato_field_wide.jpg';
  const speechText = result.speech[language] || result.speech.en;

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      {/* 1. Header with Voice Guidance */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200 pb-5">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-amber-100 text-amber-900 rounded-full text-xs font-bold shadow-xs mb-2">
            <Sliders className="w-3.5 h-3.5 text-amber-700" />
            <span>Interactive Crop Biophysical Simulator</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            {t('simHeading')}
          </h2>
          <p className="text-base sm:text-lg text-gray-600 mt-1 max-w-2xl">
            {t('simSubtitle')}
          </p>
        </div>

        {/* Audio Guide */}
        <div className="flex-shrink-0">
          <VoiceGuide
            textToSpeak={speechText}
            language={language}
            t={t}
          />
        </div>
      </div>

      {/* 2. Simulation Controls Component */}
      <SimulationControls
        params={params}
        onChange={handleParamChange}
        onApplyPreset={handleApplyPreset}
        onRunSimulation={() => executeSimulation()}
        onReset={handleReset}
        isLoading={loading}
        activePreset={activePreset}
        t={t}
      />

      {/* 3. Multi-Step Simulation Execution Progress Bar */}
      {loading && (
        <div className="bg-gradient-to-r from-emerald-50 via-blue-50 to-emerald-50 border-2 border-emerald-300 rounded-3xl p-5 shadow-sm space-y-3 animate-fadeIn">
          <div className="flex items-center justify-between text-xs font-bold text-gray-800">
            <span className="flex items-center gap-2 text-agri-800">
              <RefreshCw className="w-4 h-4 animate-spin text-agri-600" />
              <span>{simulationPhaseText}</span>
            </span>
            <span className="font-mono text-agri-700 font-extrabold">{simulationProgress}%</span>
          </div>

          <div className="w-full bg-gray-200 rounded-full h-2.5 overflow-hidden">
            <div
              className="bg-emerald-600 h-2.5 rounded-full transition-all duration-300 ease-out"
              style={{ width: `${simulationProgress}%` }}
            />
          </div>
        </div>
      )}

      {/* 4. Active Scenario Completion & Impact Banner */}
      {!loading && hasRun && (
        <div
          className={`rounded-3xl p-5 border-2 shadow-sm transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-4 ${
            result.simulatedHealth === 'good'
              ? 'bg-emerald-50/80 border-emerald-300 text-emerald-950'
              : result.simulatedHealth === 'moderate'
              ? 'bg-amber-50/80 border-amber-300 text-amber-950'
              : 'bg-rose-50/80 border-rose-300 text-rose-950'
          }`}
        >
          <div className="flex items-start gap-3.5">
            <span className="text-2xl p-2.5 bg-white/80 rounded-2xl shadow-xs flex-shrink-0">
              {result.simulatedHealth === 'good' ? '🟢' : result.simulatedHealth === 'moderate' ? '🟡' : '🔴'}
            </span>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="text-xs font-black uppercase tracking-wider px-2.5 py-0.5 rounded-full bg-white/90 border border-gray-200">
                  {result.simulatedHealth === 'good' ? t('healthStatusGood') : result.simulatedHealth === 'moderate' ? t('healthStatusModerate') : t('healthStatusPoor')}
                </span>
                <span className="text-xs font-extrabold flex items-center gap-1">
                  {result.deltaPercent >= 0 ? (
                    <span className="text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-md font-black flex items-center gap-1">
                      <TrendingUp className="w-3.5 h-3.5" />
                      +{result.deltaPercent}% Foliar Expansion
                    </span>
                  ) : (
                    <span className="text-rose-700 bg-rose-100 px-2 py-0.5 rounded-md font-black flex items-center gap-1">
                      <TrendingDown className="w-3.5 h-3.5" />
                      {result.deltaPercent}% Stress Penalty
                    </span>
                  )}
                </span>
              </div>
              <h3 className="text-lg font-black mt-1">{result.impactTitle}</h3>
              <p className="text-xs sm:text-sm font-medium mt-0.5 leading-relaxed opacity-90 max-w-2xl">
                {result.impactExplanation}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 bg-white/90 px-4 py-3 rounded-2xl border border-gray-200/80 self-start sm:self-center shadow-xs flex-shrink-0">
            <div>
              <span className="text-[10px] text-gray-500 font-bold block uppercase">Simulated Health</span>
              <span className={`text-2xl font-black ${result.simulatedHealth === 'good' ? 'text-emerald-700' : result.simulatedHealth === 'moderate' ? 'text-amber-700' : 'text-rose-700'}`}>
                {result.healthyPercent}%
              </span>
              <span className="text-[10px] font-semibold text-gray-400 block">Baseline: {baseHealth}%</span>
            </div>
          </div>
        </div>
      )}

      {/* 5. Simulated Visual Field Canvas / Map */}
      <div className="bg-white rounded-3xl p-6 sm:p-7 border-2 border-agri-200 shadow-farmer space-y-4">
        {/* Canvas Toolbar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-3.5">
          <div className="flex items-center gap-2">
            <span className="text-base font-black text-gray-900">
              Interactive Field Response Visualizer
            </span>
            <span className="text-xs font-bold text-gray-500 font-normal">
              (Live simulated canopy reflectance)
            </span>
          </div>

          <div className="flex items-center gap-2 self-start sm:self-auto">
            {/* Before vs After Mode Switch */}
            <div className="inline-flex p-1 bg-gray-100 rounded-xl border border-gray-200 text-xs font-bold">
              <button
                type="button"
                onClick={() => setViewMode('original')}
                className={`px-3 py-1 rounded-lg transition ${
                  viewMode === 'original'
                    ? 'bg-white text-gray-900 shadow-xs font-black'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                Original Scan
              </button>
              <button
                type="button"
                onClick={() => setViewMode('simulated')}
                className={`px-3 py-1 rounded-lg transition ${
                  viewMode === 'simulated'
                    ? 'bg-agri-600 text-white shadow-xs font-black'
                    : 'text-gray-500 hover:text-gray-900'
                }`}
              >
                Simulated Result
              </button>
            </div>

            {/* Grid Toggle */}
            <button
              type="button"
              onClick={() => setShowGrid(!showGrid)}
              className={`px-3 py-1.5 rounded-xl border text-xs font-extrabold transition ${
                showGrid ? 'bg-agri-100 border-agri-300 text-agri-900' : 'bg-gray-50 border-gray-200 text-gray-600'
              }`}
            >
              📐 Grid
            </button>
          </div>
        </div>

        {/* Visual Map Area */}
        <div className="w-full aspect-[2/1] rounded-2xl overflow-hidden relative border-2 border-gray-300 bg-emerald-950 shadow-inner select-none">
          {/* User's Field Image with Dynamic Environmental Filter */}
          <img
            src={displayImage}
            alt="Simulated field plot"
            className="w-full h-full object-cover absolute inset-0 transition-all duration-700 ease-in-out"
            style={{
              filter:
                viewMode === 'original'
                  ? 'none'
                  : result.simulatedHealth === 'good'
                  ? 'saturate(1.35) contrast(1.1) brightness(1.02)'
                  : result.simulatedHealth === 'moderate'
                  ? 'sepia(0.3) saturate(1.15) brightness(0.96)'
                  : 'sepia(0.65) hue-rotate(-25deg) saturate(1.4) brightness(0.88)'
            }}
          />

          {/* Condition Environmental Tint Layer */}
          {viewMode === 'simulated' && (
            <div
              className="absolute inset-0 transition-colors duration-700 pointer-events-none"
              style={{
                backgroundColor:
                  result.simulatedHealth === 'good'
                    ? 'rgba(34, 197, 94, 0.16)'
                    : result.simulatedHealth === 'moderate'
                    ? 'rgba(234, 179, 8, 0.22)'
                    : 'rgba(239, 68, 68, 0.32)'
              }}
            />
          )}

          {/* SVG Tactical Overlay: Dynamic Hotspots, Centroids, and Labels */}
          <svg className="w-full h-full absolute inset-0 pointer-events-none" viewBox="0 0 1000 500" preserveAspectRatio="none">
            {/* Optional 10% Coordinate Grid */}
            {showGrid && (
              <g stroke="rgba(255, 255, 255, 0.25)" strokeWidth="1" strokeDasharray="4 4">
                {[100, 200, 300, 400, 500, 600, 700, 800, 900].map(x => (
                  <line key={`x-${x}`} x1={x} y1={0} x2={x} y2={500} />
                ))}
                {[100, 200, 300, 400].map(y => (
                  <line key={`y-${y}`} x1={0} y1={y} x2={1000} y2={y} />
                ))}
              </g>
            )}

            {/* Simulated Hotspots reflecting the actual environmental conditions */}
            {viewMode === 'simulated' &&
              result.simulatedHotspots.map(hs => {
                const pixelX = (hs.x / 100) * 1000;
                const pixelY = (hs.y / 100) * 500;
                const r = hs.simulatedRadius * 3.5;

                return (
                  <g key={hs.id}>
                    {/* Pulsing Sonar Ring */}
                    <circle
                      cx={pixelX}
                      cy={pixelY}
                      r={r * 1.3}
                      fill={hs.color}
                      opacity="0.25"
                      className="animate-ping origin-center"
                      style={{ animationDuration: '3s' }}
                    />

                    {/* Stress Core Circle */}
                    <circle
                      cx={pixelX}
                      cy={pixelY}
                      r={r}
                      fill={hs.color}
                      opacity={hs.status === 'recovered' ? '0.45' : '0.75'}
                      stroke="#ffffff"
                      strokeWidth="2"
                    />

                    {/* Hotspot Target Crosshair */}
                    <line x1={pixelX - 10} y1={pixelY} x2={pixelX + 10} y2={pixelY} stroke="#ffffff" strokeWidth="2" />
                    <line x1={pixelX} y1={pixelY - 10} x2={pixelX} y2={pixelY + 10} stroke="#ffffff" strokeWidth="2" />

                    {/* Floating Label Box */}
                    <rect
                      x={pixelX - 70}
                      y={pixelY - 34}
                      width="140"
                      height="24"
                      rx="6"
                      fill="rgba(0, 0, 0, 0.75)"
                      stroke={hs.color}
                      strokeWidth="1.5"
                    />
                    <text
                      x={pixelX}
                      y={pixelY - 18}
                      fill="#ffffff"
                      fontSize="11"
                      fontWeight="bold"
                      textAnchor="middle"
                    >
                      {hs.label}
                    </text>
                  </g>
                );
              })}

            {/* Bottom-left telemetry watermark */}
            <rect x="20" y="440" width="380" height="40" rx="10" fill="rgba(0,0,0,0.75)" />
            <text x="35" y="465" fill="#ffffff" fontSize="13" fontWeight="bold">
              {viewMode === 'simulated' ? `Simulated Scenario: ${result.impactTitle}` : 'Original Captured Field Image'}
            </text>
          </svg>
        </div>

        {/* Hotspot Evolution Summary Chips */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 pt-2">
          {result.simulatedHotspots.map(hs => (
            <div key={hs.id} className="bg-gray-50 p-2.5 rounded-xl border border-gray-200 text-xs flex items-center justify-between">
              <div>
                <span className="font-extrabold text-gray-900 block">{hs.label}</span>
                <span className="text-[11px] text-gray-500 font-medium">{hs.description}</span>
              </div>
              <span
                className="w-3 h-3 rounded-full flex-shrink-0"
                style={{ backgroundColor: hs.color }}
                title={hs.status}
              />
            </div>
          ))}
        </div>
      </div>

      {/* 6. Quantitative Agronomic Telemetry Grid (4 Domains) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
        {/* Metric 1: Healthy Canopy Coverage */}
        <div className="bg-white p-4 rounded-3xl border-2 border-emerald-100 shadow-farmer space-y-1">
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">Canopy Coverage</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-gray-900">{result.healthyPercent}%</span>
            <span className={`text-xs font-black ${result.deltaPercent >= 0 ? 'text-emerald-600' : 'text-rose-600'}`}>
              {result.deltaPercent >= 0 ? `+${result.deltaPercent}%` : `${result.deltaPercent}%`}
            </span>
          </div>
          <p className="text-[11px] text-gray-500 font-semibold">Active green biomass</p>
        </div>

        {/* Metric 2: Root Zone Moisture */}
        <div className="bg-white p-4 rounded-3xl border-2 border-blue-100 shadow-farmer space-y-1">
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">Root Moisture</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-blue-900">{result.soilMoisturePercent}%</span>
            <span className="text-xs font-bold text-gray-400">capacity</span>
          </div>
          <p className="text-[11px] text-gray-500 font-semibold">Under plastic mulch</p>
        </div>

        {/* Metric 3: Root Zone Temperature */}
        <div className="bg-white p-4 rounded-3xl border-2 border-amber-100 shadow-farmer space-y-1">
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">Root Temperature</span>
          <div className="flex items-baseline gap-2">
            <span className={`text-2xl font-black ${result.rootZoneTempC > 32 ? 'text-rose-700' : 'text-amber-800'}`}>
              {result.rootZoneTempC}°C
            </span>
            <span className="text-xs font-bold text-gray-400">subterranean</span>
          </div>
          <p className="text-[11px] text-gray-500 font-semibold">Max safe threshold: 30°C</p>
        </div>

        {/* Metric 4: Yield Retention Potential */}
        <div className="bg-white p-4 rounded-3xl border-2 border-purple-100 shadow-farmer space-y-1">
          <span className="text-[11px] font-bold text-gray-400 uppercase tracking-wider block">Yield Potential</span>
          <div className="flex items-baseline gap-2">
            <span className="text-2xl font-black text-purple-900">{result.projectedYieldRetention}%</span>
            <span className="text-xs font-bold text-emerald-600">retention</span>
          </div>
          <p className="text-[11px] text-gray-500 font-semibold">Grade-A marketable crop</p>
        </div>
      </div>

      {/* 7. Action Guidance & Economic Value Protection */}
      <div className="bg-gradient-to-br from-gray-900 to-emerald-950 text-white rounded-3xl p-6 sm:p-7 shadow-farmer-lg space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-white/10 pb-4">
          <div className="flex items-center gap-2.5">
            <span className="text-2xl p-2 bg-emerald-800/80 rounded-2xl">🌾</span>
            <div>
              <h4 className="text-base font-black tracking-tight">Farmer Action Guidance for this Simulated Weather</h4>
              <p className="text-xs text-emerald-300 font-medium">Real-world agricultural adjustments if this forecast materializes</p>
            </div>
          </div>

          <span className="px-3 py-1 bg-white/10 text-emerald-200 border border-white/20 rounded-xl text-xs font-extrabold self-start sm:self-auto">
            {result.economicImpact}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs">
          <div className="bg-white/10 p-4 rounded-2xl border border-white/10 space-y-1.5">
            <span className="font-extrabold text-emerald-400 uppercase tracking-wider block">Recommended Field Adjustment</span>
            <p className="text-white font-medium text-sm leading-relaxed">
              {result.actionAdvice}
            </p>
          </div>

          <div className="bg-white/10 p-4 rounded-2xl border border-white/10 space-y-1.5">
            <span className="font-extrabold text-blue-400 uppercase tracking-wider block">Bed-Row Zone of Primary Impact</span>
            <p className="text-white font-medium text-sm leading-relaxed">
              {result.zoneImpact}. Inspect emitters and furrow drainage exits in this section.
            </p>
          </div>
        </div>
      </div>

      {/* 8. Navigation Controls */}
      <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-200">
        <button
          type="button"
          onClick={() => onNavigate('prediction')}
          className="text-sm font-bold text-gray-500 hover:text-gray-900 transition flex items-center gap-2"
        >
          <span>← Back to Prediction</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('recommendation')}
          className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-agri-600 hover:bg-agri-700 text-white font-extrabold text-base shadow-farmer-lg transition flex items-center justify-center gap-3"
        >
          <span>Get Recommended Advice</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
