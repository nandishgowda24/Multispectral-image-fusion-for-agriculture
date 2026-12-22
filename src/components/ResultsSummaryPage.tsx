import React, { useState } from 'react';
import { AnalysisResult, NavigationPage } from '../types';
import { FieldReportModal } from './FieldReportModal';
import { ReportSummary } from './ReportSummary';
import { ShieldCheck } from 'lucide-react';

interface ResultsSummaryPageProps {
  result: AnalysisResult;
  onNavigate: (page: NavigationPage) => void;
  onNewAnalysis: () => void;
  t: (key: string) => string;
}

export const ResultsSummaryPage: React.FC<ResultsSummaryPageProps> = ({
  result,
  onNavigate,
  onNewAnalysis,
  t
}) => {
  const [reportModalOpen, setReportModalOpen] = useState(false);

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div className="text-center space-y-2">
        <div className="inline-flex items-center gap-2 px-3.5 py-1 bg-emerald-100 text-emerald-800 rounded-full text-xs font-bold">
          <ShieldCheck className="w-4 h-4" />
          <span>Official Analysis Completed</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
          {t('summaryHeading')}
        </h2>
        <p className="text-base sm:text-lg text-gray-600 max-w-xl mx-auto">
          {t('summarySubtitle')}
        </p>
      </div>

      {/* Main Field Report Card using ReportSummary Component */}
      <ReportSummary
        result={result}
        onDownload={() => setReportModalOpen(true)}
        onShare={() => setReportModalOpen(true)}
        onNewAnalysis={onNewAnalysis}
        t={t}
      />

      {/* Printable/Shareable Modal */}
      <FieldReportModal
        isOpen={reportModalOpen}
        onClose={() => setReportModalOpen(false)}
        result={result}
        t={t}
      />
    </div>
  );
};
