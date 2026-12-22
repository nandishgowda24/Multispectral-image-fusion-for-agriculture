import React, { useState } from 'react';
import { AnalysisResult, ProblemArea, NavigationPage, Language } from '../types';
import { FieldMap } from './FieldMap';
import { HealthCard } from './HealthCard';
import { RiskCard } from './RiskCard';
import { TechDetailsModal } from './TechDetailsModal';
import { VoiceGuide } from './VoiceGuide';
import { 
  AlertTriangle, 
  ArrowRight, 
  Cpu,
  Crosshair
} from 'lucide-react';

interface DetectionPageProps {
  analysisResult: AnalysisResult;
  userImageUrl?: string;
  availableImages?: { id: string; name: string; url: string }[];
  onSelectActiveImage?: (url: string) => void;
  onNavigate: (page: NavigationPage) => void;
  language: Language;
  t: (key: string) => string;
}

export const DetectionPage: React.FC<DetectionPageProps> = ({
  analysisResult,
  userImageUrl,
  availableImages = [],
  onSelectActiveImage,
  onNavigate,
  language,
  t
}) => {
  const [selectedLayer, setSelectedLayer] = useState<'original' | 'fused' | 'health' | 'stress' | 'problems'>('fused');
  const [highlightedProblemId, setHighlightedProblemId] = useState<string | null>(null);
  const [isTechModalOpen, setIsTechModalOpen] = useState(false);

  const handleFocusArea = (problemId: string) => {
    setHighlightedProblemId(problemId);
    setSelectedLayer('problems');
    const mapElement = document.getElementById('field-map-container');
    if (mapElement) {
      mapElement.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const primaryProblem = analysisResult.problems[0];
  const q1Text = `${analysisResult.healthPercent}% ${t('statCropHealth')} · ${analysisResult.possibleProblemPercent}% ${t('statStressAreas')}`;
  const q2Text = primaryProblem ? `${primaryProblem.zone}` : t('q2Answer');
  const q3Text = primaryProblem?.actionKey ? t(primaryProblem.actionKey) : t('q3Answer');

  const goldenSpeechSummary = `${t('q1Title')}: ${q1Text}. ${t('q2Title')}: ${q2Text}. ${t('q3Title')}: ${q3Text}.`;

  return (
    <div className="space-y-8 pb-16">
      {/* Page Header */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 flex-wrap mb-2">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold">
              <span>✓</span>
              <span>Multispectral Fusion Analysis Completed</span>
            </div>
            {analysisResult.cropType && (
              <div className="inline-flex items-center gap-1.5 px-3 py-1 bg-blue-100 text-blue-900 rounded-full text-xs font-black border border-blue-200">
                <span>🌱</span>
                <span>Crop: {analysisResult.cropType}</span>
              </div>
            )}
          </div>
          <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
            {t('detectionHeading')}
          </h2>
          <p className="text-base text-gray-600 mt-1">
            {t('detectionSubtitle')}
          </p>
        </div>

        {/* Farmer Voice Guide & Tech details buttons */}
        <div className="flex flex-wrap items-center gap-2.5">
          <VoiceGuide
            textToSpeak={goldenSpeechSummary}
            language={language}
            t={t}
          />

          <button
            type="button"
            onClick={() => setIsTechModalOpen(true)}
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl bg-white border-2 border-gray-200 hover:border-gray-300 text-gray-700 font-bold text-sm shadow-sm transition"
          >
            <Cpu className="w-4 h-4 text-emerald-700" />
            <span>{t('btnViewTechDetails')}</span>
          </button>
        </div>
      </div>

      {/* 3 Golden UX Questions Banner (Requirement 27) */}
      <section className="bg-gradient-to-r from-emerald-700 to-agri-800 rounded-3xl p-6 sm:p-8 text-white shadow-farmer-lg">
        <div className="flex items-center gap-2.5 mb-4">
          <span className="p-2 bg-white/20 rounded-xl text-lg">💡</span>
          <h3 className="text-lg sm:text-xl font-bold tracking-tight">
            {t('threeQuestionsHeading')}
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15">
            <span className="text-emerald-200 text-xs font-bold uppercase tracking-wider block">
              {t('q1Title')}
            </span>
            <p className="text-base font-bold text-white mt-1">
              {q1Text}
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15">
            <span className="text-amber-200 text-xs font-bold uppercase tracking-wider block">
              {t('q2Title')}
            </span>
            <p className="text-base font-bold text-white mt-1">
              {q2Text}
            </p>
          </div>

          <div className="bg-white/10 backdrop-blur-md rounded-2xl p-4 border border-white/15">
            <span className="text-emerald-200 text-xs font-bold uppercase tracking-wider block">
              {t('q3Title')}
            </span>
            <p className="text-base font-bold text-white mt-1">
              {q3Text}
            </p>
          </div>
        </div>
      </section>

      {/* HealthCard Modular Component (Requirement 10) */}
      <section>
        <HealthCard
          status={analysisResult.overallHealth}
          statusLabelKey={analysisResult.overallHealthLabelKey}
          healthPercent={analysisResult.healthPercent}
          fieldName={analysisResult.fieldName}
          t={t}
        />
      </section>

      {/* Precision Location Quick-Jump Selector */}
      <section className="bg-emerald-50/80 border-2 border-emerald-200 rounded-2xl p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 shadow-xs">
        <div className="flex items-center gap-2.5">
          <span className="p-2 bg-emerald-600 text-white rounded-xl shadow-xs">
            <Crosshair className="w-5 h-5" />
          </span>
          <div>
            <h4 className="font-extrabold text-gray-900 text-sm">Precision Crop Pointing Active</h4>
            <p className="text-xs text-gray-600">Click any attention point below to zoom directly into the affected plant bed:</p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {analysisResult.problems.map((p, idx) => (
            <button
              key={p.id}
              type="button"
              onClick={() => handleFocusArea(p.id)}
              className={`px-3 py-1.5 rounded-xl font-bold text-xs transition flex items-center gap-1.5 ${
                highlightedProblemId === p.id
                  ? 'bg-emerald-700 text-white shadow-sm ring-2 ring-emerald-300'
                  : 'bg-white hover:bg-emerald-100 text-gray-800 border border-emerald-300'
              }`}
            >
              <span>{p.severity === 'high' ? '🔴' : '🟡'}</span>
              <span>Point #{idx + 1}: Row {p.rowNumber || idx + 1} ({p.coordinates.x.toFixed(1)}% E)</span>
            </button>
          ))}
        </div>
      </section>

      {/* Interactive Field Map Visualization (Requirement 11) */}
      <section id="field-map-container">
        <FieldMap
          selectedLayer={selectedLayer}
          onLayerChange={setSelectedLayer}
          highlightedProblemId={highlightedProblemId}
          onSelectProblem={(prob) => setHighlightedProblemId(prob ? prob.id : null)}
          problems={analysisResult.problems}
          healthPercent={analysisResult.healthPercent}
          attentionPercent={analysisResult.needsAttentionPercent}
          problemPercent={analysisResult.possibleProblemPercent}
          userImageUrl={userImageUrl || analysisResult.userImageUrl}
          fusedImageUrl={analysisResult.fusedImageUrl}
          healthOverlayUrl={analysisResult.healthOverlayUrl}
          stressOverlayUrl={analysisResult.stressOverlayUrl}
          availableImages={availableImages}
          onSelectActiveImage={onSelectActiveImage}
          t={t}
        />
      </section>

      {/* Detected Field Problems List with RiskCard (Requirement 10) */}
      <section className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-2xl font-black text-gray-900 flex items-center gap-2.5">
            <span className="p-2 bg-amber-100 text-amber-700 rounded-xl">
              <AlertTriangle className="w-5 h-5" />
            </span>
            <span>{t('possibleProblemsTitle')}</span>
          </h3>
          <span className="text-xs font-bold text-gray-500">
            {analysisResult.problems.length} Precision Points Identified
          </span>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {analysisResult.problems.map(prob => (
            <RiskCard
              key={prob.id}
              problem={prob}
              isHighlighted={highlightedProblemId === prob.id}
              onFocusArea={handleFocusArea}
              t={t}
            />
          ))}
        </div>
      </section>

      {/* Bottom Navigation to Next Workflow Step */}
      <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-200">
        <button
          type="button"
          onClick={() => onNavigate('upload')}
          className="text-sm font-bold text-gray-500 hover:text-gray-800"
        >
          ← Back to Upload
        </button>

        <button
          type="button"
          onClick={() => onNavigate('prediction')}
          className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-agri-600 hover:bg-agri-700 text-white font-extrabold text-base shadow-farmer-lg transition flex items-center justify-center gap-3"
        >
          <span>Continue to Prediction</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>

      {/* Technical Details Modal */}
      <TechDetailsModal
        isOpen={isTechModalOpen}
        onClose={() => setIsTechModalOpen(false)}
        result={analysisResult}
        t={t}
      />
    </div>
  );
};
