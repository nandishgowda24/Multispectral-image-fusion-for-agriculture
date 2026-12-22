import React, { useState } from 'react';
import { HistoryRecord, NavigationPage } from '../types';
import { sampleHistory } from '../data/demoFields';
import { History, ArrowUpRight, TrendingUp, Calendar, FileText, CheckCircle2 } from 'lucide-react';

interface HistoryPageProps {
  onNavigate: (page: NavigationPage) => void;
  t: (key: string) => string;
}

export const HistoryPage: React.FC<HistoryPageProps> = ({
  onNavigate,
  t
}) => {
  const [historyList] = useState<HistoryRecord[]>(sampleHistory);
  const [compareMode, setCompareMode] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
            {t('historyHeading')}
          </h2>
          <p className="text-base text-gray-600 mt-1">
            {t('historySubtitle')}
          </p>
        </div>

        <button
          onClick={() => setCompareMode(!compareMode)}
          className={`px-5 py-2.5 rounded-2xl font-bold text-sm transition-all shadow-sm flex items-center gap-2 ${
            compareMode
              ? 'bg-agri-700 text-white shadow-md'
              : 'bg-white border-2 border-green-200 text-agri-900 hover:bg-agri-50'
          }`}
        >
          <TrendingUp className="w-4 h-4" />
          <span>{compareMode ? 'Exit Compare' : t('btnCompare')}</span>
        </button>
      </div>

      {/* Visual Comparison Card (Requirement 16) */}
      {compareMode && (
        <div className="bg-gradient-to-br from-emerald-50 to-white border-2 border-emerald-300 rounded-3xl p-6 sm:p-8 shadow-farmer space-y-6 animate-in fade-in">
          <div className="flex items-center justify-between">
            <h3 className="text-xl font-black text-gray-900">
              {t('compareHeading')}
            </h3>
            <span className="px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-bold rounded-full">
              +7% Improvement
            </span>
          </div>

          {/* Simple Visual Graph Comparison */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {/* Previous Scan */}
            <div className="bg-white p-5 rounded-2xl border border-gray-200">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider block">
                {t('comparePrevious')} (22 Sep 2026)
              </span>
              <div className="flex items-end gap-3 mt-3">
                <span className="text-4xl font-black text-gray-700">65%</span>
                <span className="text-xs font-semibold text-amber-600 pb-1">Needs Attention</span>
              </div>
              <div className="w-full bg-gray-100 h-3 rounded-full mt-3 overflow-hidden">
                <div className="bg-amber-400 h-full rounded-full" style={{ width: '65%' }} />
              </div>
            </div>

            {/* Current Scan */}
            <div className="bg-white p-5 rounded-2xl border-2 border-emerald-400 shadow-sm">
              <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider block">
                {t('compareCurrent')} (05 Oct 2026)
              </span>
              <div className="flex items-end gap-3 mt-3">
                <span className="text-4xl font-black text-emerald-700">72%</span>
                <span className="text-xs font-semibold text-emerald-600 pb-1">Healthy</span>
              </div>
              <div className="w-full bg-gray-100 h-3 rounded-full mt-3 overflow-hidden">
                <div className="bg-emerald-500 h-full rounded-full" style={{ width: '72%' }} />
              </div>
            </div>
          </div>

          <div className="p-3.5 bg-emerald-100/70 rounded-2xl text-xs sm:text-sm font-bold text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="w-5 h-5 text-emerald-700 flex-shrink-0" />
            <span>{t('compareDiffMsg')}</span>
          </div>
        </div>
      )}

      {/* History Records List (Requirement 16) */}
      <div className="space-y-4">
        {historyList.map(record => (
          <div
            key={record.id}
            className="bg-white rounded-3xl p-6 border-2 border-gray-100 hover:border-agri-200 shadow-farmer transition-all flex flex-col sm:flex-row sm:items-center justify-between gap-6"
          >
            <div className="flex items-start gap-4">
              <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center text-2xl flex-shrink-0">
                🌾
              </div>
              <div>
                <div className="flex items-center gap-2.5">
                  <h4 className="text-lg font-black text-gray-900">{record.fieldName}</h4>
                  <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-gray-100 text-gray-600">
                    {record.cropType}
                  </span>
                </div>
                <div className="flex items-center gap-2 text-xs text-gray-400 mt-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>{record.date}</span>
                </div>
                <p className="text-xs text-gray-500 mt-2 max-w-lg">{record.notes}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 self-start sm:self-auto">
              <div className="text-right">
                <span className="text-2xl font-black text-emerald-700 block">{record.healthPercent}%</span>
                <span className="text-[11px] font-bold text-gray-400 uppercase">Crop Health</span>
              </div>

              <button
                onClick={() => onNavigate('detection')}
                className="px-4 py-2.5 rounded-xl bg-gray-100 hover:bg-agri-100 text-gray-800 hover:text-agri-800 font-bold text-xs transition flex items-center gap-1.5"
              >
                <FileText className="w-4 h-4 text-agri-700" />
                <span>{t('btnViewReport')}</span>
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
