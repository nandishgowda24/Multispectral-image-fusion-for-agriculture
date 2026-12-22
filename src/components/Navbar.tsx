import React, { useState } from 'react';
import { NavigationPage, Language, UserNotification } from '../types';
import { LanguageSelector } from './LanguageSelector';
import { NotificationCenter } from './NotificationCenter';
import { 
  Home, 
  Camera, 
  BarChart3, 
  Eye, 
  Sparkles, 
  Lightbulb, 
  History, 
  Settings, 
  HelpCircle,
  Menu,
  X,
  Sprout
} from 'lucide-react';

interface NavbarProps {
  currentPage: NavigationPage;
  onNavigate: (page: NavigationPage) => void;
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
  notifications: UserNotification[];
  onMarkAllRead: () => void;
  t: (key: string) => string;
}

export const Navbar: React.FC<NavbarProps> = ({
  currentPage,
  onNavigate,
  currentLanguage,
  onLanguageChange,
  notifications,
  onMarkAllRead,
  t
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { id: NavigationPage; labelKey: string; icon: React.ReactNode; mobilePrimary?: boolean }[] = [
    { id: 'home', labelKey: 'navHome', icon: <Home className="w-5 h-5" />, mobilePrimary: true },
    { id: 'upload', labelKey: 'navAnalyze', icon: <Camera className="w-5 h-5" />, mobilePrimary: true },
    { id: 'detection', labelKey: 'navResults', icon: <BarChart3 className="w-5 h-5" />, mobilePrimary: true },
    { id: 'prediction', labelKey: 'navPrediction', icon: <Eye className="w-5 h-5" /> },
    { id: 'simulation', labelKey: 'navSimulation', icon: <Sparkles className="w-5 h-5" /> },
    { id: 'recommendation', labelKey: 'navRecommendations', icon: <Lightbulb className="w-5 h-5" />, mobilePrimary: true },
    { id: 'history', labelKey: 'navHistory', icon: <History className="w-5 h-5" /> },
    { id: 'settings', labelKey: 'navSettings', icon: <Settings className="w-5 h-5" /> },
    { id: 'help', labelKey: 'navHelp', icon: <HelpCircle className="w-5 h-5" /> },
  ];

  const handleNavClick = (page: NavigationPage) => {
    onNavigate(page);
    setMobileMenuOpen(false);
  };

  return (
    <>
      <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-2 border-green-100 shadow-xs">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-20">
            {/* Logo & Project Title */}
            <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('home')}>
              <div className="w-12 h-12 rounded-2xl bg-gradient-to-tr from-agri-700 to-agri-500 flex items-center justify-center text-white shadow-farmer">
                <Sprout className="w-7 h-7" />
              </div>
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-xl font-black text-gray-900 tracking-tight">{t('appName')}</span>
                  <span className="hidden sm:inline-block px-2 py-0.5 bg-agri-100 text-agri-800 text-[11px] font-bold rounded-full">
                    Multispectral AI
                  </span>
                </div>
                <p className="text-xs text-gray-500 font-medium hidden md:block">
                  {t('projectTitle')}
                </p>
              </div>
            </div>

            {/* Desktop Navigation Links */}
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map(item => {
                const isActive = currentPage === item.id || 
                  (item.id === 'upload' && currentPage === 'fusion') ||
                  (item.id === 'detection' && currentPage === 'summary');

                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`px-3 py-2 rounded-xl text-sm font-bold transition-all flex items-center gap-1.5 ${
                      isActive
                        ? 'bg-agri-100 text-agri-900 shadow-xs'
                        : 'text-gray-600 hover:text-agri-800 hover:bg-agri-50'
                    }`}
                  >
                    <span>{item.icon}</span>
                    <span>{t(item.labelKey)}</span>
                  </button>
                );
              })}
            </nav>

            {/* Right Side Tools: Notifications & Language Selector */}
            <div className="flex items-center gap-2.5">
              <NotificationCenter
                notifications={notifications}
                onMarkAllRead={onMarkAllRead}
                t={t}
              />

              <LanguageSelector
                currentLanguage={currentLanguage}
                onLanguageChange={onLanguageChange}
                t={t}
              />

              {/* Mobile Hamburger Toggle */}
              <button
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="lg:hidden p-2.5 rounded-2xl bg-gray-100 text-gray-700 hover:bg-agri-50 hover:text-agri-700 transition"
                aria-label="Toggle Navigation Menu"
              >
                {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Mobile Dropdown Menu Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white border-b border-gray-200 px-4 pt-2 pb-6 space-y-1 shadow-lg animate-in slide-in-from-top duration-200">
            <div className="grid grid-cols-2 gap-2 pt-2">
              {navItems.map(item => {
                const isActive = currentPage === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => handleNavClick(item.id)}
                    className={`p-3 rounded-2xl flex items-center gap-2.5 text-sm font-bold transition-all ${
                      isActive
                        ? 'bg-agri-600 text-white shadow-md'
                        : 'bg-gray-50 text-gray-700 hover:bg-agri-50 hover:text-agri-800'
                    }`}
                  >
                    <span className={isActive ? 'text-white' : 'text-agri-700'}>{item.icon}</span>
                    <span>{t(item.labelKey)}</span>
                  </button>
                );
              })}
            </div>
          </div>
        )}
      </header>

      {/* Mobile Bottom Navigation Bar (Persistent large icons for one-thumb field use) */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-white/95 backdrop-blur-md border-t-2 border-green-100 py-2 px-3 flex items-center justify-around shadow-lg">
        {navItems.filter(i => i.mobilePrimary).map(item => {
          const isActive = currentPage === item.id || 
            (item.id === 'upload' && currentPage === 'fusion') ||
            (item.id === 'detection' && currentPage === 'summary');

          return (
            <button
              key={item.id}
              onClick={() => handleNavClick(item.id)}
              className={`flex flex-col items-center justify-center p-1.5 rounded-xl transition ${
                isActive ? 'text-agri-700 font-extrabold scale-105' : 'text-gray-500 hover:text-gray-800 font-medium'
              }`}
            >
              <div className={`p-1 rounded-xl ${isActive ? 'bg-agri-100 text-agri-800' : ''}`}>
                {item.icon}
              </div>
              <span className="text-[11px] mt-0.5">{t(item.labelKey)}</span>
            </button>
          );
        })}
      </div>
    </>
  );
};
