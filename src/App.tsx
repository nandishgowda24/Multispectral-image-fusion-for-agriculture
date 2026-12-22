import React, { useState } from 'react';
import { Language, NavigationPage, UploadedImageFile, AnalysisResult, UserNotification, RecommendationItem } from './types';
import { translations } from './i18n/translations';
import { sampleAnalysisResult, sampleTomatoBands, sampleRecommendations } from './data/demoFields';
import { AnalyzedFieldData } from './utils/imageAnalyzer';
import { Navbar } from './components/Navbar';
import { Sidebar } from './components/Sidebar';
import { ProgressSteps } from './components/ProgressSteps';
import { HomePage } from './components/HomePage';
import { UploadPage } from './components/UploadPage';
import { FusionLoadingPage } from './components/FusionLoadingPage';
import { DetectionPage } from './components/DetectionPage';
import { PredictionPage } from './components/PredictionPage';
import { SimulationPage } from './components/SimulationPage';
import { RecommendationPage } from './components/RecommendationPage';
import { ResultsSummaryPage } from './components/ResultsSummaryPage';
import { HistoryPage } from './components/HistoryPage';
import { SettingsPage } from './components/SettingsPage';
import { HelpPage } from './components/HelpPage';

export function App() {
  const [language, setLanguage] = useState<Language>('en');
  const [currentPage, setCurrentPage] = useState<NavigationPage>('home');
  const [uploadedImages, setUploadedImages] = useState<UploadedImageFile[]>([]);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult>(sampleAnalysisResult);
  const [recommendations, setRecommendations] = useState<RecommendationItem[]>(sampleRecommendations);
  const [activeUserImage, setActiveUserImage] = useState<string>('');
  const [selectedCrop, setSelectedCrop] = useState<string>('Tomato');
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [useSidebarLayout, setUseSidebarLayout] = useState(false);
  
  const [notifications, setNotifications] = useState<UserNotification[]>([
    {
      id: 'notif-1',
      type: 'success',
      titleKey: 'notifTitleNew',
      descKey: 'notifDescNew',
      time: '10m ago',
      read: false
    },
    {
      id: 'notif-2',
      type: 'warning',
      titleKey: 'notifTitleAlert',
      descKey: 'notifDescAlert',
      time: '1h ago',
      read: false
    }
  ]);

  // Translation helper function
  const t = (key: string): string => {
    const langDict = translations[language] || translations['en'];
    return langDict[key] || translations['en'][key] || key;
  };

  const handleMarkAllRead = () => {
    setNotifications(prev => prev.map(n => ({ ...n, read: true })));
  };

  const handleLoadDemo = () => {
    setUploadedImages(sampleTomatoBands);
    setSelectedCrop('Tomato');
    setCurrentPage('fusion');
  };

  const handleNewAnalysis = () => {
    setUploadedImages([]);
    setActiveUserImage('');
    setSelectedCrop('Tomato');
    setCurrentPage('upload');
  };

  const handleFusionComplete = (data: AnalyzedFieldData) => {
    setAnalysisResult(data.result);
    setRecommendations(data.recommendations);
    setActiveUserImage(data.primaryImageUrl);
    setCurrentPage('detection');
  };

  const showStepper = ['upload', 'fusion', 'detection', 'prediction', 'simulation', 'recommendation', 'summary'].includes(currentPage);

  return (
    <div className="min-h-screen flex bg-[#f8faf8] text-gray-900 font-sans">
      {/* Optional Collapsible Sidebar for Desktop (Requirement 5 & 26) */}
      {useSidebarLayout && (
        <Sidebar
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          collapsed={sidebarCollapsed}
          onToggleCollapse={() => setSidebarCollapsed(!sidebarCollapsed)}
          t={t}
        />
      )}

      {/* Main Wrapper */}
      <div className="flex-1 flex flex-col min-w-0">
        {/* Top Navbar */}
        <Navbar
          currentPage={currentPage}
          onNavigate={setCurrentPage}
          currentLanguage={language}
          onLanguageChange={setLanguage}
          notifications={notifications}
          onMarkAllRead={handleMarkAllRead}
          t={t}
        />

        {/* Layout Switcher Pill in Top Bar for User Flexibility */}
        <div className="hidden md:flex justify-end max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-2">
          <button
            type="button"
            onClick={() => setUseSidebarLayout(!useSidebarLayout)}
            className="text-xs font-semibold text-gray-500 hover:text-agri-700 bg-white border border-gray-200 px-3 py-1 rounded-full shadow-xs transition"
          >
            {useSidebarLayout ? 'Switch to Top Nav View' : '📌 Dock Left Sidebar'}
          </button>
        </div>

        {/* Main Content Area */}
        <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 pt-2 pb-24 lg:pb-12">
          {/* ProgressSteps (5-stage workflow stepper) */}
          {showStepper && (
            <ProgressSteps
              currentPage={currentPage}
              onNavigate={setCurrentPage}
              t={t}
            />
          )}

          {/* View Router */}
          {currentPage === 'home' && (
            <HomePage
              onNavigate={setCurrentPage}
              onLoadDemo={handleLoadDemo}
              t={t}
            />
          )}

          {currentPage === 'upload' && (
            <UploadPage
              uploadedImages={uploadedImages}
              onImagesChange={setUploadedImages}
              selectedCrop={selectedCrop}
              onCropChange={setSelectedCrop}
              onProceedToFusion={() => setCurrentPage('fusion')}
              language={language}
              t={t}
            />
          )}

          {currentPage === 'fusion' && (
            <FusionLoadingPage
              uploadedImages={uploadedImages}
              onFusionComplete={handleFusionComplete}
              selectedCrop={selectedCrop}
              t={t}
            />
          )}

          {currentPage === 'detection' && (
            <DetectionPage
              analysisResult={analysisResult}
              userImageUrl={activeUserImage || analysisResult.userImageUrl || uploadedImages[0]?.previewUrl}
              availableImages={uploadedImages.map(img => ({ id: img.id, name: img.name, url: img.previewUrl }))}
              onSelectActiveImage={(url) => setActiveUserImage(url)}
              onNavigate={setCurrentPage}
              language={language}
              t={t}
            />
          )}

          {currentPage === 'prediction' && (
            <PredictionPage
              analysisResult={analysisResult}
              onNavigate={setCurrentPage}
              language={language}
              t={t}
            />
          )}

          {currentPage === 'simulation' && (
            <SimulationPage
              userImageUrl={activeUserImage || analysisResult.userImageUrl || uploadedImages[0]?.previewUrl}
              analysisResult={analysisResult}
              onNavigate={setCurrentPage}
              language={language}
              t={t}
            />
          )}

          {currentPage === 'recommendation' && (
            <RecommendationPage
              recommendations={recommendations}
              onNavigate={setCurrentPage}
              language={language}
              t={t}
            />
          )}

          {currentPage === 'summary' && (
            <ResultsSummaryPage
              result={analysisResult}
              onNavigate={setCurrentPage}
              onNewAnalysis={handleNewAnalysis}
              t={t}
            />
          )}

          {currentPage === 'history' && (
            <HistoryPage
              onNavigate={setCurrentPage}
              t={t}
            />
          )}

          {currentPage === 'settings' && (
            <SettingsPage
              currentLanguage={language}
              onLanguageChange={setLanguage}
              t={t}
            />
          )}

          {currentPage === 'help' && (
            <HelpPage
              t={t}
            />
          )}
        </main>

        {/* Footer */}
        <footer className="bg-white border-t border-green-100 py-6 text-center text-xs text-gray-400 hidden lg:block">
          <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
            <p>© 2026 Kisan Drishti · Multispectral Image Fusion for Agriculture</p>
            <p>Made for Indian Farmers & Agronomists · English, ಕನ್ನಡ, हिन्दी</p>
          </div>
        </footer>
      </div>
    </div>
  );
}

export default App;
