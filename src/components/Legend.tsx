import React from 'react';

interface LegendProps {
  healthPercent: number;
  attentionPercent: number;
  problemPercent: number;
  t: (key: string) => string;
}

export const Legend: React.FC<LegendProps> = ({
  healthPercent,
  attentionPercent,
  problemPercent,
  t
}) => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-2">
      {/* Healthy Indicator Card */}
      <div className="bg-emerald-50 border-2 border-emerald-200 rounded-2xl p-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="w-4 h-4 rounded-full bg-emerald-500 ring-4 ring-emerald-100 flex-shrink-0" />
          <div>
            <p className="text-xs font-semibold text-emerald-800 uppercase tracking-wider">{t('legendHealthy')}</p>
            <p className="text-xs text-emerald-600">Growing normally</p>
          </div>
        </div>
        <span className="text-2xl font-black text-emerald-700">{healthPercent}%</span>
      </div>

      {/* Needs Attention Indicator Card */}
      <div className="bg-amber-50 border-2 border-amber-200 rounded-2xl p-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="w-4 h-4 rounded-full bg-amber-500 ring-4 ring-amber-100 flex-shrink-0" />
          <div>
            <p className="text-xs font-semibold text-amber-800 uppercase tracking-wider">{t('legendNeedsAttention')}</p>
            <p className="text-xs text-amber-600">Minor moisture deficit</p>
          </div>
        </div>
        <span className="text-2xl font-black text-amber-700">{attentionPercent}%</span>
      </div>

      {/* Possible Problem Indicator Card */}
      <div className="bg-rose-50 border-2 border-rose-200 rounded-2xl p-3.5 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="w-4 h-4 rounded-full bg-rose-500 ring-4 ring-rose-100 flex-shrink-0" />
          <div>
            <p className="text-xs font-semibold text-rose-800 uppercase tracking-wider">{t('legendPossibleProblem')}</p>
            <p className="text-xs text-rose-600">Inspect western edge</p>
          </div>
        </div>
        <span className="text-2xl font-black text-rose-700">{problemPercent}%</span>
      </div>
    </div>
  );
};
