import React from 'react';
import { NavigationPage } from '../types';
import { UploadCloud, Search, Eye, Sparkles, Lightbulb, CheckCircle2 } from 'lucide-react';

interface WorkflowStepperProps {
  currentPage: NavigationPage;
  onNavigate: (page: NavigationPage) => void;
  t: (key: string) => string;
}

export const WorkflowStepper: React.FC<WorkflowStepperProps> = ({
  currentPage,
  onNavigate,
  t
}) => {
  const steps: { id: NavigationPage; labelKey: string; icon: React.ReactNode; number: number }[] = [
    { id: 'upload', labelKey: 'stepUpload', icon: <UploadCloud className="w-4 h-4" />, number: 1 },
    { id: 'detection', labelKey: 'stepDetection', icon: <Search className="w-4 h-4" />, number: 2 },
    { id: 'prediction', labelKey: 'stepPrediction', icon: <Eye className="w-4 h-4" />, number: 3 },
    { id: 'simulation', labelKey: 'stepSimulation', icon: <Sparkles className="w-4 h-4" />, number: 4 },
    { id: 'recommendation', labelKey: 'stepRecommendation', icon: <Lightbulb className="w-4 h-4" />, number: 5 },
  ];

  const pageOrder: NavigationPage[] = ['upload', 'fusion', 'detection', 'prediction', 'simulation', 'recommendation', 'summary'];
  const currentIndex = pageOrder.indexOf(currentPage);

  return (
    <div className="w-full bg-white rounded-2xl shadow-sm border border-green-100 p-3 sm:p-4 my-4 overflow-x-auto">
      <div className="flex items-center justify-between min-w-[580px] max-w-4xl mx-auto px-2">
        {steps.map((step, idx) => {
          const stepOrderIndex = pageOrder.indexOf(step.id);
          const isCompleted = currentIndex > stepOrderIndex;
          const isCurrent = currentPage === step.id || (step.id === 'upload' && currentPage === 'fusion');

          return (
            <React.Fragment key={step.id}>
              {/* Step Circle & Label */}
              <button
                onClick={() => onNavigate(step.id)}
                className="flex flex-col items-center group focus:outline-none transition-transform"
              >
                <div
                  className={`w-11 h-11 rounded-2xl flex items-center justify-center font-bold text-sm transition-all shadow-sm ${
                    isCurrent
                      ? 'bg-agri-600 text-white ring-4 ring-agri-200 scale-105 shadow-md'
                      : isCompleted
                      ? 'bg-agri-100 text-agri-800 hover:bg-agri-200'
                      : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                  }`}
                >
                  {isCompleted ? (
                    <CheckCircle2 className="w-6 h-6 text-agri-700" />
                  ) : (
                    <span className="flex items-center gap-0.5">
                      {step.number}
                    </span>
                  )}
                </div>
                <span
                  className={`mt-2 text-xs sm:text-sm font-semibold transition-colors ${
                    isCurrent
                      ? 'text-agri-800 font-bold'
                      : isCompleted
                      ? 'text-gray-700'
                      : 'text-gray-400'
                  }`}
                >
                  {t(step.labelKey)}
                </span>
              </button>

              {/* Connecting Line */}
              {idx < steps.length - 1 && (
                <div className="flex-1 mx-2 sm:mx-4 h-1.5 rounded-full overflow-hidden bg-gray-100">
                  <div
                    className={`h-full transition-all duration-500 rounded-full ${
                      isCompleted ? 'bg-agri-500 w-full' : 'bg-transparent w-0'
                    }`}
                  />
                </div>
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};
