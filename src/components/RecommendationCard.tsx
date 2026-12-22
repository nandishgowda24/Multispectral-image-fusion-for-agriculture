import React from 'react';
import { RecommendationItem, Language } from '../types';
import { MapPin, Volume2, VolumeX } from 'lucide-react';
import { resolveLocalizedText } from '../utils/adviceSpeechGenerator';

interface RecommendationCardProps {
  recommendation: RecommendationItem;
  index: number;
  onViewArea: () => void;
  onListenStep?: () => void;
  isSpeakingStep?: boolean;
  activeVoiceLang?: Language;
  t: (key: string) => string;
}

export const RecommendationCard: React.FC<RecommendationCardProps> = ({
  recommendation,
  index,
  onViewArea,
  onListenStep,
  isSpeakingStep = false,
  activeVoiceLang = 'en',
  t
}) => {
  const isHigh = recommendation.priority === 'high';
  const isMed = recommendation.priority === 'medium';

  // Resolve display title and description using localized resolver
  const displayTitle = resolveLocalizedText(recommendation.titleKey, activeVoiceLang);
  const displayDesc = resolveLocalizedText(recommendation.descKey, activeVoiceLang);

  const getPriorityLabel = () => {
    if (activeVoiceLang === 'kn') {
      return isHigh ? 'ಅತ್ಯಂತ ತುರ್ತು' : isMed ? 'ಮಧ್ಯಮ ಆದ್ಯತೆ' : 'ಸಾಮಾನ್ಯ ಸಲಹೆ';
    }
    if (activeVoiceLang === 'hi') {
      return isHigh ? 'अति महत्वपूर्ण' : isMed ? 'मध्यम प्राथमिकता' : 'सामान्य सलाह';
    }
    return isHigh ? t('recPriorityHigh') : isMed ? t('recPriorityMed') : t('recPriorityLow');
  };

  const getListenBtnLabel = () => {
    if (isSpeakingStep) {
      if (activeVoiceLang === 'kn') return 'ನಿಲ್ಲಿಸಿ';
      if (activeVoiceLang === 'hi') return 'रोकें';
      return 'Stop';
    }
    if (activeVoiceLang === 'kn') return 'ಹಂತ ಕೇಳಿ';
    if (activeVoiceLang === 'hi') return 'कदम सुनें';
    return 'Listen';
  };

  return (
    <div
      className={`bg-white rounded-3xl p-6 border-2 transition-all shadow-farmer flex flex-col md:flex-row md:items-center justify-between gap-6 ${
        isHigh
          ? 'border-rose-200 hover:border-rose-300'
          : isMed
          ? 'border-amber-200 hover:border-amber-300'
          : 'border-emerald-200 hover:border-emerald-300'
      } ${isSpeakingStep ? 'ring-4 ring-amber-300 bg-amber-50/20' : ''}`}
    >
      <div className="flex items-start gap-4 min-w-0 flex-1">
        <div
          className={`w-14 h-14 rounded-2xl flex items-center justify-center text-2xl flex-shrink-0 shadow-xs ${
            recommendation.iconType === 'water'
              ? 'bg-blue-100 text-blue-700'
              : recommendation.iconType === 'crop'
              ? 'bg-emerald-100 text-emerald-700'
              : recommendation.iconType === 'alert'
              ? 'bg-rose-100 text-rose-700'
              : 'bg-purple-100 text-purple-700'
          }`}
        >
          {recommendation.iconType === 'water'
            ? '💧'
            : recommendation.iconType === 'crop'
            ? '🌱'
            : recommendation.iconType === 'alert'
            ? '🔍'
            : '📅'}
        </div>

        <div className="min-w-0 flex-1">
          <div className="flex items-center gap-2 mb-1.5 flex-wrap">
            <span
              className={`px-3 py-0.5 rounded-full text-xs font-black uppercase ${
                isHigh
                  ? 'bg-rose-100 text-rose-800 border border-rose-200'
                  : isMed
                  ? 'bg-amber-100 text-amber-800 border border-amber-200'
                  : 'bg-emerald-100 text-emerald-800 border border-emerald-200'
              }`}
            >
              {getPriorityLabel()}
            </span>
            <span className="text-xs text-gray-400 font-bold">#{index + 1}</span>
            {recommendation.expertConsultRequired && (
              <span className="text-[11px] font-bold text-amber-800 bg-amber-100/80 px-2 py-0.5 rounded-md border border-amber-300">
                ⚠️ Expert Consult Recommended
              </span>
            )}
          </div>

          <h3 className="text-xl font-bold text-gray-900 leading-snug">{displayTitle}</h3>
          <p className="text-sm text-gray-600 mt-1.5 leading-relaxed font-medium">{displayDesc}</p>
        </div>
      </div>

      {/* Action Buttons: Listen to Step & View on Map */}
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 flex-shrink-0">
        {onListenStep && (
          <button
            type="button"
            onClick={onListenStep}
            className={`inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-2xl font-bold text-xs transition border shadow-xs ${
              isSpeakingStep
                ? 'bg-amber-500 text-white border-amber-600 animate-pulse'
                : 'bg-emerald-50 hover:bg-emerald-100 text-emerald-900 border-emerald-200'
            }`}
            title={`Listen in ${activeVoiceLang === 'kn' ? 'Kannada' : activeVoiceLang === 'hi' ? 'Hindi' : 'English'}`}
          >
            {isSpeakingStep ? (
              <VolumeX className="w-4 h-4 text-white" />
            ) : (
              <Volume2 className="w-4 h-4 text-emerald-700" />
            )}
            <span>{getListenBtnLabel()}</span>
          </button>
        )}

        <button
          type="button"
          onClick={onViewArea}
          className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-2xl bg-gray-100 hover:bg-agri-100 text-gray-800 hover:text-agri-900 font-bold text-xs transition border border-gray-200 shadow-xs"
        >
          <MapPin className="w-4 h-4 text-agri-700" />
          <span>{t('btnShowProblemAreas')}</span>
        </button>
      </div>
    </div>
  );
};
