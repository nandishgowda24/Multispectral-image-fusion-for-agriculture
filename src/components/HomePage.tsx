import React from 'react';
import { NavigationPage } from '../types';
import { Camera, Search, Eye, Sparkles, Lightbulb, ArrowRight, ShieldCheck, HelpCircle, CheckCircle2 } from 'lucide-react';

interface HomePageProps {
  onNavigate: (page: NavigationPage) => void;
  onLoadDemo: () => void;
  t: (key: string) => string;
}

export const HomePage: React.FC<HomePageProps> = ({
  onNavigate,
  onLoadDemo,
  t
}) => {
  return (
    <div className="space-y-12 pb-16">
      {/* Hero Welcome Banner (Requirement 6) */}
      <section className="bg-gradient-to-b from-agri-50 to-white rounded-3xl p-6 sm:p-12 border-2 border-green-100 shadow-farmer text-center relative overflow-hidden">
        {/* Subtle decorative background circles */}
        <div className="absolute -top-24 -left-24 w-72 h-72 bg-agri-100/60 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-24 -right-24 w-72 h-72 bg-emerald-100/60 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-3xl mx-auto relative z-10">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 bg-agri-100 text-agri-800 rounded-full text-xs font-bold mb-4 shadow-xs">
            <span>🌱</span>
            <span>Multispectral Remote Sensing for Smart Farms</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-black text-gray-900 tracking-tight leading-tight">
            {t('homeWelcome')}
          </h1>

          <p className="mt-4 text-base sm:text-xl text-gray-600 leading-relaxed font-medium max-w-2xl mx-auto">
            {t('homeSubtitle')}
          </p>

          {/* Action Buttons */}
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <button
              onClick={() => onNavigate('upload')}
              className="w-full sm:w-auto px-8 py-5 rounded-2xl bg-agri-600 hover:bg-agri-700 text-white font-extrabold text-lg sm:text-xl shadow-farmer-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5 flex items-center justify-center gap-3"
            >
              <Camera className="w-6 h-6" />
              <span>{t('btnAnalyzeMyField')}</span>
              <ArrowRight className="w-5 h-5" />
            </button>

            <button
              onClick={onLoadDemo}
              className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white hover:bg-agri-50 border-2 border-agri-300 text-agri-800 font-bold text-base transition-all shadow-sm flex items-center justify-center gap-2"
            >
              <span>⚡</span>
              <span>{t('btnTryDemo')}</span>
            </button>
          </div>

          {/* Farmer Trust badges */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-6 text-xs text-gray-500 font-semibold">
            <span className="flex items-center gap-1.5 text-emerald-700">
              <CheckCircle2 className="w-4 h-4" /> 100% Free for Farmers
            </span>
            <span className="flex items-center gap-1.5 text-emerald-700">
              <CheckCircle2 className="w-4 h-4" /> English, ಕನ್ನಡ, हिन्दी
            </span>
            <span className="flex items-center gap-1.5 text-emerald-700">
              <CheckCircle2 className="w-4 h-4" /> Works on Mobile Phones
            </span>
          </div>
        </div>
      </section>

      {/* 4 Connected Process Cards (Requirement 6) */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-2xl sm:text-3xl font-black text-gray-900">
            {t('workflowTitle')}
          </h2>
          <p className="text-sm sm:text-base text-gray-500 mt-1">
            Detection → Prediction → Simulation → Recommendation
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 relative">
          {/* Card 1: Detection */}
          <div
            onClick={() => onNavigate('detection')}
            className="group cursor-pointer bg-white rounded-3xl p-6 border-2 border-green-100 shadow-farmer hover:border-agri-400 hover:shadow-farmer-lg transition-all transform hover:-translate-y-1 relative"
          >
            <div className="w-14 h-14 rounded-2xl bg-emerald-50 text-emerald-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Search className="w-7 h-7" />
            </div>
            <span className="text-xs font-bold text-emerald-600 uppercase tracking-wider block mb-1">
              Step 1
            </span>
            <h3 className="text-xl font-black text-gray-900 group-hover:text-agri-700 transition-colors">
              {t('cardDetectTitle')}
            </h3>
            <p className="text-sm text-gray-600 mt-2 leading-relaxed">
              {t('cardDetectDesc')}
            </p>
            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center text-xs font-bold text-agri-700 group-hover:translate-x-1 transition-transform">
              <span>View Health Map</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </div>
          </div>

          {/* Card 2: Prediction */}
          <div
            onClick={() => onNavigate('prediction')}
            className="group cursor-pointer bg-white rounded-3xl p-6 border-2 border-green-100 shadow-farmer hover:border-agri-400 hover:shadow-farmer-lg transition-all transform hover:-translate-y-1 relative"
          >
            <div className="w-14 h-14 rounded-2xl bg-blue-50 text-blue-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Eye className="w-7 h-7" />
            </div>
            <span className="text-xs font-bold text-blue-600 uppercase tracking-wider block mb-1">
              Step 2
            </span>
            <h3 className="text-xl font-black text-gray-900 group-hover:text-agri-700 transition-colors">
              {t('cardPredictTitle')}
            </h3>
            <p className="text-sm text-gray-600 mt-2 leading-relaxed">
              {t('cardPredictDesc')}
            </p>
            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center text-xs font-bold text-blue-700 group-hover:translate-x-1 transition-transform">
              <span>See 7-Day Forecast</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </div>
          </div>

          {/* Card 3: Simulation */}
          <div
            onClick={() => onNavigate('simulation')}
            className="group cursor-pointer bg-white rounded-3xl p-6 border-2 border-green-100 shadow-farmer hover:border-agri-400 hover:shadow-farmer-lg transition-all transform hover:-translate-y-1 relative"
          >
            <div className="w-14 h-14 rounded-2xl bg-amber-50 text-amber-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Sparkles className="w-7 h-7" />
            </div>
            <span className="text-xs font-bold text-amber-600 uppercase tracking-wider block mb-1">
              Step 3
            </span>
            <h3 className="text-xl font-black text-gray-900 group-hover:text-agri-700 transition-colors">
              {t('cardSimulateTitle')}
            </h3>
            <p className="text-sm text-gray-600 mt-2 leading-relaxed">
              {t('cardSimulateDesc')}
            </p>
            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center text-xs font-bold text-amber-700 group-hover:translate-x-1 transition-transform">
              <span>Test Water & Weather</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </div>
          </div>

          {/* Card 4: Recommendation */}
          <div
            onClick={() => onNavigate('recommendation')}
            className="group cursor-pointer bg-white rounded-3xl p-6 border-2 border-green-100 shadow-farmer hover:border-agri-400 hover:shadow-farmer-lg transition-all transform hover:-translate-y-1 relative"
          >
            <div className="w-14 h-14 rounded-2xl bg-purple-50 text-purple-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
              <Lightbulb className="w-7 h-7" />
            </div>
            <span className="text-xs font-bold text-purple-600 uppercase tracking-wider block mb-1">
              Step 4
            </span>
            <h3 className="text-xl font-black text-gray-900 group-hover:text-agri-700 transition-colors">
              {t('cardRecommendTitle')}
            </h3>
            <p className="text-sm text-gray-600 mt-2 leading-relaxed">
              {t('cardRecommendDesc')}
            </p>
            <div className="mt-4 pt-3 border-t border-gray-100 flex items-center text-xs font-bold text-purple-700 group-hover:translate-x-1 transition-transform">
              <span>Get Practical Advice</span>
              <ArrowRight className="w-3.5 h-3.5 ml-1" />
            </div>
          </div>
        </div>
      </section>

      {/* "How It Works" Section with Simple Visuals */}
      <section className="bg-white rounded-3xl p-6 sm:p-10 border border-green-100 shadow-farmer">
        <h3 className="text-2xl font-black text-gray-900 text-center mb-8">
          {t('howItWorksHeading')}
        </h3>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-gray-50/70 border border-gray-100">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center text-2xl mb-4 font-bold">
              📷
            </div>
            <h4 className="font-bold text-gray-900 text-base mb-1">1. Take Field Photos</h4>
            <p className="text-xs sm:text-sm text-gray-600">{t('howStep1')}</p>
          </div>

          <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-gray-50/70 border border-gray-100">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center text-2xl mb-4 font-bold">
              🔄
            </div>
            <h4 className="font-bold text-gray-900 text-base mb-1">2. Smart Multispectral Fusion</h4>
            <p className="text-xs sm:text-sm text-gray-600">{t('howStep2')}</p>
          </div>

          <div className="flex flex-col items-center text-center p-4 rounded-2xl bg-gray-50/70 border border-gray-100">
            <div className="w-16 h-16 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center text-2xl mb-4 font-bold">
              🟢
            </div>
            <h4 className="font-bold text-gray-900 text-base mb-1">3. Simple Color Results</h4>
            <p className="text-xs sm:text-sm text-gray-600">{t('howStep3')}</p>
          </div>
        </div>
      </section>
    </div>
  );
};
