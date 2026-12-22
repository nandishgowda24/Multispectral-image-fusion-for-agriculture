import React from 'react';
import { CheckCircle2, Loader2, Sparkles, Layers } from 'lucide-react';

interface LoadingScreenProps {
  headingKey: string;
  subtitleKey: string;
  steps: { key: string; label: string }[];
  activeStep: number;
  noteKey?: string;
  t: (key: string) => string;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  headingKey,
  subtitleKey,
  steps,
  activeStep,
  noteKey = 'fusionNote',
  t
}) => {
  return (
    <div className="max-w-2xl mx-auto py-12 px-4 text-center space-y-8 animate-fade-in">
      {/* Animated Visual Loader */}
      <div className="relative w-36 h-36 mx-auto flex items-center justify-center">
        <div className="absolute inset-0 rounded-full bg-agri-200/50 animate-ping opacity-75" />
        <div className="absolute inset-2 rounded-full bg-emerald-100 animate-pulse" />
        
        <div className="relative z-10 w-24 h-24 rounded-3xl bg-gradient-to-tr from-agri-700 to-agri-500 text-white flex items-center justify-center shadow-farmer-lg">
          <Layers className="w-12 h-12 animate-bounce-short" />
        </div>
      </div>

      {/* Headings */}
      <div className="space-y-2">
        <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
          {t(headingKey)}
        </h2>
        <p className="text-base sm:text-lg text-gray-600 max-w-lg mx-auto">
          {t(subtitleKey)}
        </p>
      </div>

      {/* Multi-step progress checklist */}
      <div className="bg-white rounded-3xl p-6 sm:p-8 shadow-farmer border-2 border-green-100 text-left space-y-4 max-w-lg mx-auto">
        {steps.map((step, idx) => {
          const isDone = idx < activeStep;
          const isCurrent = idx === activeStep;

          return (
            <div
              key={step.key}
              className={`flex items-center gap-3.5 p-3 rounded-2xl transition-all ${
                isCurrent
                  ? 'bg-agri-50 border border-agri-200 font-bold'
                  : 'font-medium'
              }`}
            >
              <div className="flex-shrink-0">
                {isDone ? (
                  <CheckCircle2 className="w-6 h-6 text-emerald-600" />
                ) : isCurrent ? (
                  <Loader2 className="w-6 h-6 text-agri-700 animate-spin" />
                ) : (
                  <div className="w-6 h-6 rounded-full border-2 border-gray-200 flex items-center justify-center text-xs text-gray-400">
                    {idx + 1}
                  </div>
                )}
              </div>

              <span
                className={`text-base ${
                  isDone
                    ? 'text-gray-800'
                    : isCurrent
                    ? 'text-agri-900'
                    : 'text-gray-400'
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>

      {/* Helpful farmer reassurance */}
      <div className="inline-flex items-center gap-2 px-4 py-2 bg-emerald-50 text-emerald-800 rounded-full text-xs font-semibold">
        <Sparkles className="w-4 h-4 text-emerald-600" />
        <span>{t(noteKey)}</span>
      </div>
    </div>
  );
};
