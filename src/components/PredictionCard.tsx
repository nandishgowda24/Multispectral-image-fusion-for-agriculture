import React, { useState } from 'react';
import { DomainForecast, PredictionHorizon } from '../utils/predictionEngine';
import { 
  TrendingUp, 
  TrendingDown, 
  Minus, 
  ChevronDown, 
  ChevronUp, 
  CheckCircle2, 
  AlertTriangle, 
  Info, 
  Clock, 
  ShieldCheck, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface PredictionCardProps {
  forecast: DomainForecast;
  activeHorizon: PredictionHorizon;
  scenario: 'actNow' | 'delayed';
  t: (key: string) => string;
}

export const PredictionCard: React.FC<PredictionCardProps> = ({
  forecast,
  activeHorizon,
  scenario,
  t
}) => {
  const [showTech, setShowTech] = useState(false);

  const isAct = scenario === 'actNow';
  const isPositive = forecast.riskLevel === 'positive';
  const isLow = forecast.riskLevel === 'low';
  const isMed = forecast.riskLevel === 'medium';
  const isHigh = forecast.riskLevel === 'high';

  // Card border and background accent styling
  const borderColor = isHigh
    ? 'border-rose-200 hover:border-rose-400'
    : isMed
    ? 'border-amber-200 hover:border-amber-400'
    : isPositive
    ? 'border-emerald-200 hover:border-emerald-400'
    : 'border-blue-200 hover:border-blue-400';

  const badgeBg = isHigh
    ? 'bg-rose-100 text-rose-800 border-rose-200'
    : isMed
    ? 'bg-amber-100 text-amber-800 border-amber-200'
    : isPositive
    ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
    : 'bg-blue-100 text-blue-800 border-blue-200';

  const dotColor = isHigh
    ? 'bg-rose-500'
    : isMed
    ? 'bg-amber-500'
    : isPositive
    ? 'bg-emerald-500'
    : 'bg-blue-500';

  const progressBg = isHigh
    ? 'bg-rose-500'
    : isMed
    ? 'bg-amber-500'
    : isPositive
    ? 'bg-emerald-500'
    : 'bg-blue-500';

  return (
    <div
      className={`bg-white rounded-3xl p-6 border-2 ${borderColor} shadow-farmer transition-all flex flex-col justify-between`}
    >
      <div>
        {/* Top Header: Icon, Category Title, and Confidence Badge */}
        <div className="flex items-start justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <span
              className={`w-12 h-12 rounded-2xl flex items-center justify-center text-2xl shadow-xs ${
                isHigh
                  ? 'bg-rose-100 text-rose-800'
                  : isMed
                  ? 'bg-amber-100 text-amber-800'
                  : isPositive
                  ? 'bg-emerald-100 text-emerald-800'
                  : 'bg-blue-100 text-blue-800'
              }`}
            >
              {forecast.icon}
            </span>
            <div>
              <h3 className="text-xs font-bold text-gray-500 uppercase tracking-wider">
                {t(forecast.titleKey)}
              </h3>
              <div className="flex items-center gap-2 mt-0.5">
                <span className={`px-2.5 py-0.5 rounded-full text-xs font-black border flex items-center gap-1.5 ${badgeBg}`}>
                  <span className={`w-1.5 h-1.5 rounded-full ${dotColor}`} />
                  {isPositive
                    ? 'Favorable Outlook'
                    : isHigh
                    ? t('riskHigh')
                    : isMed
                    ? t('riskMed')
                    : t('riskLow')}
                </span>
                <span className="text-[11px] font-semibold text-gray-600 bg-gray-100 px-2 py-0.5 rounded-md flex items-center gap-1">
                  <ShieldCheck className="w-3 h-3 text-agri-600" />
                  <span>{forecast.confidence}% Model Confidence</span>
                </span>
              </div>
            </div>
          </div>

          {/* Trend Indicator */}
          <div className="flex-shrink-0">
            {forecast.trend === 'improving' ? (
              <span className="inline-flex items-center gap-1 text-xs font-black text-emerald-700 bg-emerald-50 px-2.5 py-1 rounded-full border border-emerald-200">
                <TrendingUp className="w-3.5 h-3.5" />
                <span>Improving</span>
              </span>
            ) : forecast.trend === 'declining' ? (
              <span className="inline-flex items-center gap-1 text-xs font-black text-rose-700 bg-rose-50 px-2.5 py-1 rounded-full border border-rose-200">
                <TrendingDown className="w-3.5 h-3.5" />
                <span>Degrading</span>
              </span>
            ) : (
              <span className="inline-flex items-center gap-1 text-xs font-black text-blue-700 bg-blue-50 px-2.5 py-1 rounded-full border border-blue-200">
                <Minus className="w-3.5 h-3.5" />
                <span>Stable</span>
              </span>
            )}
          </div>
        </div>

        {/* Primary Metric & Value */}
        <div className="mb-4">
          <div className="flex items-baseline justify-between gap-2">
            <p className="text-2xl sm:text-3xl font-black text-gray-900 tracking-tight">
              {forecast.headlineMetric}
            </p>
          </div>
          <p className="text-xs font-semibold text-gray-600 mt-1 flex items-center gap-1.5">
            <Info className="w-3.5 h-3.5 text-gray-600 flex-shrink-0" />
            <span>{forecast.metricSubtext}</span>
          </p>

          {/* Progress Bar Visualizer */}
          <div className="mt-3">
            <div className="w-full bg-gray-100 rounded-full h-2.5 overflow-hidden">
              <div
                className={`h-2.5 rounded-full transition-all duration-700 ease-out ${progressBg}`}
                style={{ width: `${Math.min(100, Math.max(8, forecast.progressPercent))}%` }}
              />
            </div>
          </div>
        </div>

        {/* Farmer Plain Meaning Box (10-Second Farmer Rule) */}
        <div className="bg-gradient-to-br from-gray-50 to-emerald-50/40 rounded-2xl p-4 border border-gray-200/80 mb-4 space-y-2.5">
          <div className="flex items-center gap-1.5 text-xs font-black text-agri-900 uppercase tracking-wide">
            <span className="text-base">🌾</span>
            <span>Plain Farmer Meaning</span>
          </div>

          <p className="text-sm font-semibold text-gray-800 leading-snug">
            {forecast.farmerMeaning.summary}
          </p>

          <div className="grid grid-cols-1 gap-2 pt-2 border-t border-gray-200/60 text-xs">
            <div className="flex items-start gap-2 bg-white/80 p-2 rounded-xl border border-emerald-100">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-emerald-950">Benefit of prompt action: </span>
                <span className="text-gray-700 font-medium">{forecast.farmerMeaning.actionNowBenefit}</span>
              </div>
            </div>

            <div className="flex items-start gap-2 bg-white/80 p-2 rounded-xl border border-rose-100">
              <AlertTriangle className="w-4 h-4 text-rose-500 flex-shrink-0 mt-0.5" />
              <div>
                <span className="font-bold text-rose-950">Consequence if delayed: </span>
                <span className="text-gray-700 font-medium">{forecast.farmerMeaning.delayRisk}</span>
              </div>
            </div>
          </div>
        </div>

        {/* 3-Step Horizon Trajectory Strip */}
        <div className="mb-4">
          <div className="text-[11px] font-bold text-gray-500 uppercase tracking-wider mb-2 flex items-center justify-between">
            <span className="flex items-center gap-1">
              <Clock className="w-3 h-3" />
              <span>Projected Timeline Trajectory</span>
            </span>
            <span className="text-agri-700 font-extrabold lowercase">
              {activeHorizon === '3day' ? '● focusing on 3 days' : activeHorizon === '7day' ? '● focusing on 7 days' : '● focusing on 14 days'}
            </span>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {/* Day 3 */}
            <div
              className={`p-2.5 rounded-xl border text-center transition ${
                activeHorizon === '3day'
                  ? 'bg-blue-50/80 border-blue-400 ring-2 ring-blue-300'
                  : 'bg-gray-50/70 border-gray-200'
              }`}
            >
              <div className="text-[10px] font-bold text-gray-500 uppercase">3 Days</div>
              <div className="text-sm font-black text-gray-900 mt-0.5">
                {forecast.horizonSteps.day3.value}
              </div>
              <p className="text-[10px] text-gray-600 line-clamp-2 mt-1 leading-tight">
                {forecast.horizonSteps.day3.note}
              </p>
            </div>

            {/* Day 7 */}
            <div
              className={`p-2.5 rounded-xl border text-center transition ${
                activeHorizon === '7day'
                  ? 'bg-blue-50/80 border-blue-400 ring-2 ring-blue-300'
                  : 'bg-gray-50/70 border-gray-200'
              }`}
            >
              <div className="text-[10px] font-bold text-gray-500 uppercase">7 Days</div>
              <div className="text-sm font-black text-gray-900 mt-0.5">
                {forecast.horizonSteps.day7.value}
              </div>
              <p className="text-[10px] text-gray-600 line-clamp-2 mt-1 leading-tight">
                {forecast.horizonSteps.day7.note}
              </p>
            </div>

            {/* Day 14 */}
            <div
              className={`p-2.5 rounded-xl border text-center transition ${
                activeHorizon === '14day'
                  ? 'bg-blue-50/80 border-blue-400 ring-2 ring-blue-300'
                  : 'bg-gray-50/70 border-gray-200'
              }`}
            >
              <div className="text-[10px] font-bold text-gray-500 uppercase">14 Days</div>
              <div className="text-sm font-black text-gray-900 mt-0.5">
                {forecast.horizonSteps.day14.value}
              </div>
              <p className="text-[10px] text-gray-600 line-clamp-2 mt-1 leading-tight">
                {forecast.horizonSteps.day14.note}
              </p>
            </div>
          </div>
        </div>

        {/* Collapsible Technical Biophysical Metrics */}
        <div className="border-t border-gray-100 pt-3">
          <button
            type="button"
            onClick={() => setShowTech(!showTech)}
            className="w-full flex items-center justify-between text-xs font-bold text-gray-500 hover:text-agri-800 transition py-1"
          >
            <span className="flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 text-blue-600" />
              <span>Scientific Multispectral Telemetry</span>
            </span>
            {showTech ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
          </button>

          {showTech && (
            <div className="mt-2.5 bg-gray-50 rounded-xl p-3 space-y-2 border border-gray-200/80 animate-fadeIn">
              {forecast.techTelemetry.map((metric, idx) => (
                <div key={idx} className="flex items-baseline justify-between text-xs border-b border-gray-200/50 pb-1.5 last:border-0 last:pb-0">
                  <div>
                    <span className="font-bold text-gray-800">{metric.label}</span>
                    <p className="text-[10px] text-gray-500">{metric.desc}</p>
                  </div>
                  <span className="font-mono font-black text-agri-800 text-xs">{metric.value}</span>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Recommended Action Footer */}
      <div className="mt-4 pt-3 border-t border-gray-100 text-xs font-bold flex items-center justify-between text-gray-700 bg-gray-50/70 p-3 rounded-2xl">
        <div className="flex items-center gap-2">
          <span className="text-sm">🎯</span>
          <div>
            <span className="text-[10px] uppercase tracking-wider text-gray-500 font-extrabold block">Recommended Action</span>
            <span className="text-gray-900 font-semibold">{forecast.recommendedAction}</span>
          </div>
        </div>
      </div>
    </div>
  );
};
