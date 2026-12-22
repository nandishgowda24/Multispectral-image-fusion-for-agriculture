import React from 'react';
import { AnalysisResult } from '../types';
import { X, Cpu, Info, CheckCircle, BarChart3, HelpCircle } from 'lucide-react';

interface TechDetailsModalProps {
  isOpen: boolean;
  onClose: () => void;
  result: AnalysisResult;
  t: (key: string) => string;
}

export const TechDetailsModal: React.FC<TechDetailsModalProps> = ({
  isOpen,
  onClose,
  result,
  t
}) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/60 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto animate-fade-in">
      <div className="bg-white rounded-3xl max-w-2xl w-full p-6 sm:p-8 shadow-2xl border border-gray-100 my-8">
        {/* Header */}
        <div className="flex items-start justify-between pb-4 border-b border-gray-100">
          <div className="flex items-center gap-3">
            <span className="p-3 bg-emerald-100 text-emerald-800 rounded-2xl">
              <Cpu className="w-6 h-6" />
            </span>
            <div>
              <h3 className="text-xl font-bold text-gray-900">{t('techTitle')}</h3>
              <p className="text-xs text-gray-500 mt-0.5">{t('techNotice')}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="p-2 text-gray-400 hover:text-gray-600 rounded-xl hover:bg-gray-100 transition"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Technical Data Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('techNdviLabel')}</p>
            <p className="text-2xl font-black text-emerald-700 mt-1">{result.techDetails.meanNdvi}</p>
            <p className="text-xs text-gray-500 mt-1">Vegetation vigor index (0.6 - 0.9 is strong canopy)</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('techFusionAlgo')}</p>
            <p className="text-lg font-bold text-gray-800 mt-1">{result.techDetails.fusionAlgorithm}</p>
            <p className="text-xs text-gray-500 mt-1">Multi-resolution pixel-level feature fusion</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('techNirReflectance')}</p>
            <p className="text-xl font-bold text-gray-800 mt-1">{result.techDetails.nirReflectance * 100}%</p>
            <p className="text-xs text-gray-500 mt-1">Strong cellular leaf structure reflectance</p>
          </div>

          <div className="bg-gray-50 p-4 rounded-2xl border border-gray-100">
            <p className="text-xs font-semibold text-gray-500 uppercase tracking-wider">{t('techRedReflectance')}</p>
            <p className="text-xl font-bold text-gray-800 mt-1">{result.techDetails.redReflectance * 100}%</p>
            <p className="text-xs text-gray-500 mt-1">Absorbed by chlorophyll a & b pigments</p>
          </div>
        </div>

        {/* Bands Processed */}
        <div className="mt-5 p-4 bg-emerald-50/60 rounded-2xl border border-emerald-100">
          <p className="text-xs font-bold text-emerald-900 uppercase tracking-wider mb-2">{t('techBands')}</p>
          <div className="flex flex-wrap gap-2">
            {result.techDetails.spectralBandsUsed.map((b, i) => (
              <span key={i} className="px-3 py-1.5 bg-white border border-emerald-200 text-emerald-800 rounded-xl text-xs font-semibold shadow-xs">
                ✓ {b}
              </span>
            ))}
          </div>
        </div>

        {/* Formula breakdown */}
        <div className="mt-4 p-4 bg-gray-50 rounded-2xl border border-gray-200 text-xs text-gray-600 flex items-start gap-3">
          <Info className="w-5 h-5 text-gray-500 flex-shrink-0 mt-0.5" />
          <div>
            <p className="font-semibold text-gray-800">Mathematical Index Formulation:</p>
            <code className="text-emerald-700 bg-white px-2 py-0.5 rounded border border-gray-200 mt-1 inline-block font-mono">
              NDVI = (NIR - RED) / (NIR + RED) = (0.68 - 0.08) / (0.68 + 0.08) = 0.74
            </code>
            <p className="mt-1">Spatial resolution: {result.techDetails.resolution} · Sensor: {result.techDetails.sensorType}</p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-6 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-gray-800 hover:bg-gray-900 text-white font-bold rounded-xl transition text-sm"
          >
            {t('hideTechDetails')}
          </button>
        </div>
      </div>
    </div>
  );
};
