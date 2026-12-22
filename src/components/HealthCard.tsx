import React from 'react';
import { HealthStatus } from '../types';

interface HealthCardProps {
  status: HealthStatus;
  statusLabelKey: string;
  healthPercent: number;
  fieldName: string;
  t: (key: string) => string;
}

export const HealthCard: React.FC<HealthCardProps> = ({
  status,
  statusLabelKey,
  healthPercent,
  fieldName,
  t
}) => {
  const isGood = status === 'good';
  const isMod = status === 'moderate';

  return (
    <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-emerald-100 shadow-farmer flex flex-col sm:flex-row sm:items-center justify-between gap-6">
      <div className="flex items-center gap-5">
        <div className="w-20 h-20 rounded-3xl bg-emerald-100 text-emerald-800 flex items-center justify-center text-4xl shadow-inner flex-shrink-0">
          🌱
        </div>
        <div>
          <span className="text-xs font-bold text-emerald-700 uppercase tracking-wider block">
            {t('overallCropHealth')}
          </span>
          <div className="flex items-center gap-2.5 mt-1">
            <span className="text-2xl">{isGood ? '🟢' : isMod ? '🟡' : '🔴'}</span>
            <h3 className="text-3xl font-black text-gray-900">
              {t(statusLabelKey)}
            </h3>
          </div>
          <p className="text-base text-gray-600 mt-1">
            {isGood
              ? t('overallHealthGoodDesc')
              : isMod
              ? t('overallHealthModDesc')
              : t('overallHealthPoorDesc')}
          </p>
        </div>
      </div>

      <div className="bg-gray-50 border border-gray-200 rounded-2xl p-4 sm:p-5 flex items-center gap-6 self-start sm:self-auto">
        <div>
          <span className="text-xs text-gray-400 font-semibold block">{t('healthPercentLabel')}</span>
          <span className="text-3xl font-black text-emerald-700">{healthPercent}%</span>
        </div>
        <div className="w-px h-10 bg-gray-200" />
        <div>
          <span className="text-xs text-gray-400 font-semibold block">Field Plot</span>
          <span className="text-sm font-bold text-gray-800">{fieldName}</span>
        </div>
      </div>
    </div>
  );
};
