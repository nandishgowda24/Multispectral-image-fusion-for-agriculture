import React from 'react';
import { ProblemArea } from '../types';
import { MapPin, Crosshair, Sparkles } from 'lucide-react';

interface RiskCardProps {
  problem: ProblemArea;
  isHighlighted?: boolean;
  onFocusArea: (id: string) => void;
  t: (key: string) => string;
}

export const RiskCard: React.FC<RiskCardProps> = ({
  problem,
  isHighlighted = false,
  onFocusArea,
  t
}) => {
  const isHigh = problem.severity === 'high';
  const isMed = problem.severity === 'medium';

  return (
    <div
      className={`bg-white rounded-3xl p-6 border-2 transition-all flex flex-col justify-between shadow-farmer ${
        isHighlighted
          ? 'border-emerald-600 ring-4 ring-emerald-200 shadow-farmer-lg scale-[1.02]'
          : 'border-gray-100 hover:border-gray-300'
      }`}
    >
      <div>
        <div className="flex items-center justify-between mb-3">
          <span className="p-2.5 rounded-2xl bg-gray-50 text-xl shadow-xs">
            {problem.id === 'prob-1' ? '💧' : problem.id === 'prob-2' ? '🌱' : '⚠️'}
          </span>
          <div className="flex items-center gap-1.5">
            <span className="px-2 py-0.5 rounded-md bg-gray-100 text-gray-700 text-[10px] font-mono font-bold">
              {problem.coordinates.x.toFixed(1)}% E, {problem.coordinates.y.toFixed(1)}% S
            </span>
            <span
              className={`px-2.5 py-1 rounded-full text-xs font-black ${
                isHigh
                  ? 'bg-rose-100 text-rose-800'
                  : isMed
                  ? 'bg-amber-100 text-amber-800'
                  : 'bg-emerald-100 text-emerald-800'
              }`}
            >
              {isHigh ? t('severityHigh') : isMed ? t('severityMed') : t('severityLow')}
            </span>
          </div>
        </div>

        <h4 className="text-lg font-black text-gray-900">{t(problem.titleKey)}</h4>
        <div className="flex items-center gap-1.5 mt-1">
          <MapPin className="w-3.5 h-3.5 text-emerald-700 flex-shrink-0" />
          <p className="text-xs text-emerald-800 font-bold truncate">{problem.zone}</p>
        </div>
        <p className="text-sm text-gray-600 mt-2.5 leading-relaxed font-medium">{t(problem.descKey)}</p>

        {/* Precision Diagnostic Tag */}
        <div className="mt-3 bg-gray-50 p-2.5 rounded-xl border border-gray-100 text-xs space-y-1">
          <div className="flex justify-between text-[11px] text-gray-500">
            <span>Spectral Signature:</span>
            <span className="font-bold text-gray-800">{problem.confidence || 92}% Match</span>
          </div>
          <p className="text-[11px] font-mono text-gray-700 leading-tight">
            {problem.techMetric}
          </p>
        </div>
      </div>

      <div className="mt-5 pt-4 border-t border-gray-100">
        <button
          onClick={() => onFocusArea(problem.id)}
          className={`w-full inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl font-black text-xs transition shadow-xs ${
            isHighlighted
              ? 'bg-emerald-700 text-white shadow-md'
              : 'bg-gray-100 hover:bg-emerald-100 text-gray-800 hover:text-emerald-900'
          }`}
        >
          <Crosshair className="w-4 h-4 text-emerald-600" />
          <span>🎯 Focus & Pinpoint on Map</span>
        </button>
      </div>
    </div>
  );
};
