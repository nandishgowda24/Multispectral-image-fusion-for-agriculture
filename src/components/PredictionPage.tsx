import React, { useState } from 'react';
import { AnalysisResult, NavigationPage, Language } from '../types';
import { PredictionCard } from './PredictionCard';
import { VoiceGuide } from './VoiceGuide';
import { 
  generatePrecisionForecast, 
  PredictionHorizon, 
  ScenarioType 
} from '../utils/predictionEngine';
import { 
  Sparkles, 
  ArrowRight, 
  Clock, 
  ShieldAlert, 
  CheckCircle2, 
  AlertTriangle, 
  MapPin, 
  TrendingUp, 
  TrendingDown, 
  Layers, 
  Calendar,
  HelpCircle,
  Crosshair,
  Droplets
} from 'lucide-react';

interface PredictionPageProps {
  analysisResult?: AnalysisResult;
  onNavigate: (page: NavigationPage) => void;
  language?: Language;
  t: (key: string) => string;
}

export const PredictionPage: React.FC<PredictionPageProps> = ({
  analysisResult,
  onNavigate,
  language = 'en',
  t
}) => {
  const [activeHorizon, setActiveHorizon] = useState<PredictionHorizon>('7day');
  const [scenario, setScenario] = useState<ScenarioType>('actNow');
  const [activeHotspotTab, setActiveHotspotTab] = useState<number>(0);

  // Generate dynamic, precise agronomic forecast report
  const forecastReport = generatePrecisionForecast(analysisResult, activeHorizon, scenario);
  const { overallConditionSummary, domains, hotspotForecasts, modelConfidence, voiceSpeech } = forecastReport;

  const isAct = scenario === 'actNow';
  const speechText = voiceSpeech[language] || voiceSpeech.en;

  return (
    <div className="max-w-5xl mx-auto space-y-8 pb-16">
      {/* 1. Header with Farmer Voice Assist */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-gray-200/80 pb-6">
        <div>
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-blue-100 text-blue-900 rounded-full text-xs font-bold shadow-xs mb-2">
            <Sparkles className="w-3.5 h-3.5 text-blue-700" />
            <span>{t('predictBadge')} · Precision Agronomy</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
            {t('predictHeading')}
          </h2>
          <p className="text-base sm:text-lg text-gray-600 mt-1 max-w-2xl">
            {t('predictSubtitle')}
          </p>
        </div>

        {/* Voice Readout for Farmer in current language */}
        <div className="flex-shrink-0">
          <VoiceGuide
            textToSpeak={speechText}
            language={language}
            t={t}
          />
        </div>
      </div>

      {/* 2. Honest AI Notice & Telemetry Confidence Bar */}
      <div className="bg-gradient-to-r from-amber-50/90 via-orange-50/40 to-blue-50/70 border-2 border-amber-200/90 rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-sm">
        <div className="flex items-start gap-3.5">
          <span className="text-2xl p-2 bg-amber-100/80 rounded-2xl flex-shrink-0">⚠️</span>
          <div>
            <div className="flex items-center gap-2">
              <h4 className="font-extrabold text-amber-950 text-sm">Honest AI Agronomic Disclaimer</h4>
              <span className="text-[11px] font-black bg-blue-100 text-blue-900 px-2 py-0.5 rounded-full border border-blue-200">
                {modelConfidence}% Model Accuracy
              </span>
            </div>
            <p className="text-xs sm:text-sm text-amber-900/90 font-medium mt-0.5 leading-relaxed">
              {t('predictDisclaimer')} Scientific estimations are based on multispectral canopy reflectance, thermal deficit curves, and crop phonological models.
            </p>
          </div>
        </div>

        <button
          type="button"
          onClick={() => onNavigate('detection')}
          className="self-start sm:self-center px-4 py-2 bg-white hover:bg-amber-100/70 border border-amber-300 rounded-xl text-xs font-bold text-amber-900 transition flex items-center gap-1.5 flex-shrink-0 shadow-xs"
        >
          <Crosshair className="w-3.5 h-3.5 text-amber-700" />
          <span>Verify Detection Points</span>
        </button>
      </div>

      {/* 3. Interactive Forecast Timeline Horizon Selector */}
      <div className="bg-white rounded-3xl p-4 sm:p-6 border-2 border-gray-200 shadow-farmer space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            <h3 className="text-sm font-black text-gray-900 uppercase tracking-wider flex items-center gap-2">
              <Calendar className="w-4 h-4 text-agri-600" />
              <span>Select Prediction Timeline Horizon</span>
            </h3>
            <p className="text-xs text-gray-500 font-medium mt-0.5">
              Choose the future projection window to see specific biophysical changes
            </p>
          </div>

          {/* Timeline Pills */}
          <div className="inline-flex p-1.5 bg-gray-100 rounded-2xl border border-gray-200 self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setActiveHorizon('3day')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 ${
                activeHorizon === '3day'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <span>⚡ 3-Day Immediate</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveHorizon('7day')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 ${
                activeHorizon === '7day'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <span>🌿 7-Day Development</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveHorizon('14day')}
              className={`px-4 py-2 rounded-xl text-xs font-extrabold transition flex items-center gap-1.5 ${
                activeHorizon === '14day'
                  ? 'bg-blue-600 text-white shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              <span>🌾 14-Day Yield Outlook</span>
            </button>
          </div>
        </div>

        {/* Horizon Description Strip */}
        <div className="bg-blue-50/70 border border-blue-200/80 rounded-2xl p-3 text-xs text-blue-900 flex items-center gap-2.5 font-medium">
          <Clock className="w-4 h-4 text-blue-600 flex-shrink-0" />
          <span>
            {activeHorizon === '3day' && (
              <strong>3-Day Window: Critical soil moisture depletion, root heat mitigation, and stomatal wilting protection.</strong>
            )}
            {activeHorizon === '7day' && (
              <strong>7-Day Window: New vegetative shoot expansion, chlorophyll restoration, and pathogen containment timeline.</strong>
            )}
            {activeHorizon === '14day' && (
              <strong>14-Day Window: Flowering cluster vigor, fruit-setting retention, and final commercial harvest yield projections.</strong>
            )}
          </span>
        </div>
      </div>

      {/* 4. Interactive Action Decision Scenario Switcher ("What If" Simulator) */}
      <div className="bg-gradient-to-br from-white to-gray-50/80 rounded-3xl p-5 sm:p-6 border-2 border-agri-200 shadow-farmer space-y-5">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xl">⚖️</span>
              <h3 className="text-base font-black text-gray-900">
                Action Decision Scenario: What Happens If You Act vs Wait?
              </h3>
            </div>
            <p className="text-xs text-gray-600 font-medium mt-0.5">
              Compare the projected crop outcome based on whether you take prompt action or delay field intervention
            </p>
          </div>

          {/* Toggle Switch */}
          <div className="inline-flex p-1.5 bg-gray-200/80 rounded-2xl self-start sm:self-auto">
            <button
              type="button"
              onClick={() => setScenario('actNow')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition flex items-center gap-2 ${
                isAct
                  ? 'bg-emerald-600 text-white shadow-md'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              <CheckCircle2 className="w-3.5 h-3.5" />
              <span>Act Today (Recommended)</span>
            </button>
            <button
              type="button"
              onClick={() => setScenario('delayed')}
              className={`px-4 py-2 rounded-xl text-xs font-black transition flex items-center gap-2 ${
                !isAct
                  ? 'bg-rose-600 text-white shadow-md'
                  : 'text-gray-700 hover:text-gray-900'
              }`}
            >
              <AlertTriangle className="w-3.5 h-3.5" />
              <span>Delay Action (5+ Days)</span>
            </button>
          </div>
        </div>

        {/* High-Impact Scenario Outcome Dashboard */}
        <div
          className={`rounded-2xl p-5 border-2 transition-all ${
            isAct
              ? 'bg-emerald-50/70 border-emerald-300 text-emerald-950'
              : 'bg-rose-50/70 border-rose-300 text-rose-950'
          }`}
        >
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1.5 flex-1">
              <div className="flex items-center gap-2">
                <span
                  className={`px-3 py-0.5 rounded-full text-xs font-black uppercase tracking-wider ${
                    isAct ? 'bg-emerald-200 text-emerald-900' : 'bg-rose-200 text-rose-900'
                  }`}
                >
                  {overallConditionSummary.badgeText}
                </span>
                <span className="text-xs font-bold opacity-80">
                  {activeHorizon === '3day' ? '3-Day Forecast' : activeHorizon === '7day' ? '7-Day Forecast' : '14-Day Forecast'}
                </span>
              </div>
              <h4 className="text-xl font-black">{overallConditionSummary.headline}</h4>
              <p className="text-xs sm:text-sm font-medium leading-relaxed opacity-90 max-w-3xl">
                {overallConditionSummary.explanation}
              </p>
            </div>

            {/* 3 Metric Pills */}
            <div className="grid grid-cols-3 gap-3 flex-shrink-0">
              <div className="bg-white/90 p-3 rounded-2xl text-center shadow-xs border border-gray-200/60 min-w-[90px]">
                <div className="text-[10px] font-bold text-gray-500 uppercase">Yield Saved</div>
                <div className={`text-base font-black ${isAct ? 'text-emerald-700' : 'text-rose-700'}`}>
                  {overallConditionSummary.yieldImpactPercent}%
                </div>
                <div className="text-[9px] font-semibold text-gray-500">Commercial Pot.</div>
              </div>

              <div className="bg-white/90 p-3 rounded-2xl text-center shadow-xs border border-gray-200/60 min-w-[90px]">
                <div className="text-[10px] font-bold text-gray-500 uppercase">Canopy Vigor</div>
                <div className={`text-base font-black ${isAct ? 'text-emerald-700' : 'text-amber-700'}`}>
                  {overallConditionSummary.canopyVigorPercent}%
                </div>
                <div className="text-[9px] font-semibold text-gray-500">Healthy Foliage</div>
              </div>

              <div className="bg-white/90 p-3 rounded-2xl text-center shadow-xs border border-gray-200/60 min-w-[90px]">
                <div className="text-[10px] font-bold text-gray-500 uppercase">Root Moisture</div>
                <div className={`text-base font-black ${isAct ? 'text-blue-700' : 'text-rose-700'}`}>
                  {overallConditionSummary.moistureRetentionPercent}%
                </div>
                <div className="text-[9px] font-semibold text-gray-500">Optimal Range</div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 5. The 4 Domain Precision Prediction Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-lg font-black text-gray-900 flex items-center gap-2">
            <span>🔬 Key Agronomic Domain Forecasts</span>
            <span className="text-xs font-bold text-gray-500 font-normal">
              (Grounded in multispectral canopy indices)
            </span>
          </h3>
          <span className="text-xs font-bold text-agri-700">
            {isAct ? 'Showing Recovery Trajectory' : 'Showing Delayed Risk Trajectory'}
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {domains.map((domain) => (
            <PredictionCard
              key={domain.id}
              forecast={domain}
              activeHorizon={activeHorizon}
              scenario={scenario}
              t={t}
            />
          ))}
        </div>
      </div>

      {/* 6. Hotspot-by-Hotspot Spatial Evolution Section (Connecting to Detection) */}
      {hotspotForecasts.length > 0 && (
        <div className="bg-white rounded-3xl p-6 border-2 border-gray-200 shadow-farmer space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-gray-100 pb-4">
            <div>
              <div className="inline-flex items-center gap-1.5 text-xs font-black text-agri-800 uppercase tracking-wider">
                <MapPin className="w-3.5 h-3.5 text-agri-600" />
                <span>Localized Attention Spot Trajectory</span>
              </div>
              <h3 className="text-xl font-black text-gray-900 mt-0.5">
                Targeted Bed-Row Forecasts for Detected Problem Coordinates
              </h3>
              <p className="text-xs text-gray-500 font-medium mt-0.5">
                Exact physical projection for each high-stress reticle identified during your field scan
              </p>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('detection')}
              className="self-start sm:self-auto px-4 py-2 rounded-xl bg-gray-100 hover:bg-gray-200 text-gray-800 text-xs font-extrabold flex items-center gap-1.5 transition"
            >
              <Crosshair className="w-3.5 h-3.5 text-gray-600" />
              <span>View Coordinates on Map</span>
            </button>
          </div>

          {/* Hotspot Row Selector Tabs */}
          <div className="flex flex-wrap gap-2">
            {hotspotForecasts.map((hs, idx) => (
              <button
                key={hs.id}
                type="button"
                onClick={() => setActiveHotspotTab(idx)}
                className={`px-4 py-2.5 rounded-2xl text-xs font-black transition flex items-center gap-2 border ${
                  activeHotspotTab === idx
                    ? 'bg-agri-700 text-white border-agri-800 shadow-sm'
                    : 'bg-gray-50 text-gray-700 border-gray-200 hover:bg-gray-100'
                }`}
              >
                <span>Spot #{idx + 1}:</span>
                <span className="font-extrabold">{hs.rowLabel}</span>
                <span className={`w-2 h-2 rounded-full ${hs.status === 'recovering' ? 'bg-emerald-400' : 'bg-rose-400'}`} />
              </button>
            ))}
          </div>

          {/* Selected Hotspot Detailed Evolution Card */}
          {hotspotForecasts[activeHotspotTab] && (
            <div className="bg-gradient-to-br from-gray-50 to-blue-50/30 rounded-2xl p-5 border border-gray-200 space-y-4 animate-fadeIn">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-base font-black text-gray-900">
                      {hotspotForecasts[activeHotspotTab].conditionTitle}
                    </span>
                    <span className="text-xs font-mono font-bold bg-white px-2 py-0.5 rounded-md border border-gray-200 text-gray-700">
                      {hotspotForecasts[activeHotspotTab].coordinates.x.toFixed(1)}% E, {hotspotForecasts[activeHotspotTab].coordinates.y.toFixed(1)}% S
                    </span>
                  </div>
                  <p className="text-xs text-gray-600 font-semibold mt-0.5">
                    Zone: {hotspotForecasts[activeHotspotTab].zone}
                  </p>
                </div>

                <span
                  className={`self-start sm:self-auto px-3 py-1 rounded-full text-xs font-black uppercase tracking-wider ${
                    isAct ? 'bg-emerald-100 text-emerald-800 border border-emerald-300' : 'bg-rose-100 text-rose-800 border border-rose-300'
                  }`}
                >
                  {isAct ? 'Status: Predicted Recovery' : 'Status: High Risk of Spread'}
                </span>
              </div>

              {/* Farmer Meaning Callout for this specific spot */}
              <div className="bg-white rounded-xl p-3.5 border border-agri-200 text-xs flex items-start gap-3">
                <span className="text-xl flex-shrink-0">🌾</span>
                <div>
                  <span className="font-black text-agri-950 block">What this spot means to your crop:</span>
                  <p className="text-gray-700 font-medium mt-0.5 leading-relaxed">
                    {hotspotForecasts[activeHotspotTab].farmerMeaning}
                  </p>
                </div>
              </div>

              {/* 3 Horizon Timeline for this specific spot */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
                <div className="bg-white p-3 rounded-xl border border-gray-200 shadow-2xs">
                  <span className="text-[10px] font-bold text-gray-500 uppercase block">Day 1 to 3</span>
                  <p className="font-semibold text-gray-800 mt-1 leading-snug">
                    {hotspotForecasts[activeHotspotTab].day3Forecast}
                  </p>
                </div>

                <div className="bg-white p-3 rounded-xl border border-gray-200 shadow-2xs">
                  <span className="text-[10px] font-bold text-gray-500 uppercase block">Day 4 to 7</span>
                  <p className="font-semibold text-gray-800 mt-1 leading-snug">
                    {hotspotForecasts[activeHotspotTab].day7Forecast}
                  </p>
                </div>

                <div className="bg-white p-3 rounded-xl border border-gray-200 shadow-2xs">
                  <span className="text-[10px] font-bold text-gray-500 uppercase block">Day 8 to 14</span>
                  <p className="font-semibold text-gray-800 mt-1 leading-snug">
                    {hotspotForecasts[activeHotspotTab].day14Forecast}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      )}

      {/* 7. Action Checklist for Tomorrow Morning */}
      <div className="bg-emerald-900 text-white rounded-3xl p-6 shadow-farmer-lg space-y-4">
        <div className="flex items-center gap-3">
          <span className="p-2.5 bg-emerald-800 rounded-2xl text-xl">🌅</span>
          <div>
            <h3 className="text-lg font-black tracking-tight">Tomorrow Morning Action Checklist</h3>
            <p className="text-xs text-emerald-200 font-medium">
              3 simple steps to lock in the +95% harvest preservation forecast
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
          <div className="bg-emerald-800/80 p-3.5 rounded-2xl border border-emerald-700/80 space-y-1">
            <span className="text-emerald-300 font-black text-sm">Step 1 (6:30 AM)</span>
            <p className="font-semibold text-white leading-snug">
              Turn on drip irrigation to Bed Row 1 for 2.5 hours before ground heats up.
            </p>
          </div>

          <div className="bg-emerald-800/80 p-3.5 rounded-2xl border border-emerald-700/80 space-y-1">
            <span className="text-emerald-300 font-black text-sm">Step 2 (8:00 AM)</span>
            <p className="font-semibold text-white leading-snug">
              Walk to the Western fence (Bed Row 3) and check leaves for yellow spots.
            </p>
          </div>

          <div className="bg-emerald-800/80 p-3.5 rounded-2xl border border-emerald-700/80 space-y-1">
            <span className="text-emerald-300 font-black text-sm">Step 3 (Day 5)</span>
            <p className="font-semibold text-white leading-snug">
              Take a fresh photo with Kisan Drishti to confirm healthy leaf growth.
            </p>
          </div>
        </div>
      </div>

      {/* 8. Bottom Navigation Controls */}
      <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-200">
        <button
          type="button"
          onClick={() => onNavigate('detection')}
          className="text-sm font-bold text-gray-500 hover:text-gray-900 transition flex items-center gap-2"
        >
          <span>← Back to Detection Map</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('simulation')}
          className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-agri-600 hover:bg-agri-700 text-white font-extrabold text-base shadow-farmer-lg transition flex items-center justify-center gap-3"
        >
          <span>Try Field Simulation</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
