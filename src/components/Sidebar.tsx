import React from 'react';
import { NavigationPage } from '../types';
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
  Sprout,
  PhoneCall,
  ChevronLeft,
  ChevronRight
} from 'lucide-react';

interface SidebarProps {
  currentPage: NavigationPage;
  onNavigate: (page: NavigationPage) => void;
  collapsed?: boolean;
  onToggleCollapse?: () => void;
  t: (key: string) => string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  currentPage,
  onNavigate,
  collapsed = false,
  onToggleCollapse,
  t
}) => {
  const navItems: { id: NavigationPage; labelKey: string; icon: React.ReactNode }[] = [
    { id: 'home', labelKey: 'navHome', icon: <Home className="w-5 h-5" /> },
    { id: 'upload', labelKey: 'navAnalyze', icon: <Camera className="w-5 h-5" /> },
    { id: 'detection', labelKey: 'navResults', icon: <BarChart3 className="w-5 h-5" /> },
    { id: 'prediction', labelKey: 'navPrediction', icon: <Eye className="w-5 h-5" /> },
    { id: 'simulation', labelKey: 'navSimulation', icon: <Sparkles className="w-5 h-5" /> },
    { id: 'recommendation', labelKey: 'navRecommendations', icon: <Lightbulb className="w-5 h-5" /> },
    { id: 'history', labelKey: 'navHistory', icon: <History className="w-5 h-5" /> },
    { id: 'settings', labelKey: 'navSettings', icon: <Settings className="w-5 h-5" /> },
    { id: 'help', labelKey: 'navHelp', icon: <HelpCircle className="w-5 h-5" /> },
  ];

  return (
    <aside 
      className={`hidden md:flex flex-col bg-white border-r-2 border-green-100 transition-all duration-300 h-screen sticky top-0 shadow-sm z-30 ${
        collapsed ? 'w-20' : 'w-64'
      }`}
    >
      {/* Brand Header */}
      <div className="p-4 border-b border-gray-100 flex items-center justify-between">
        <div 
          className="flex items-center gap-3 cursor-pointer overflow-hidden" 
          onClick={() => onNavigate('home')}
        >
          <div className="w-11 h-11 rounded-2xl bg-gradient-to-tr from-agri-700 to-agri-500 flex items-center justify-center text-white shadow-farmer flex-shrink-0">
            <Sprout className="w-6 h-6" />
          </div>
          {!collapsed && (
            <div className="min-w-0">
              <h1 className="text-lg font-black text-gray-900 truncate tracking-tight">{t('appName')}</h1>
              <p className="text-[11px] text-agri-700 font-bold truncate">Multispectral AI</p>
            </div>
          )}
        </div>

        {onToggleCollapse && (
          <button
            onClick={onToggleCollapse}
            className="p-1.5 rounded-xl hover:bg-gray-100 text-gray-400 hover:text-gray-600 transition"
            aria-label="Toggle Sidebar"
          >
            {collapsed ? <ChevronRight className="w-4 h-4" /> : <ChevronLeft className="w-4 h-4" />}
          </button>
        )}
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 overflow-y-auto p-3 space-y-1.5">
        {navItems.map(item => {
          const isActive = currentPage === item.id ||
            (item.id === 'upload' && currentPage === 'fusion') ||
            (item.id === 'detection' && currentPage === 'summary');

          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id)}
              title={collapsed ? t(item.labelKey) : undefined}
              className={`w-full flex items-center gap-3.5 px-3.5 py-3 rounded-2xl font-bold text-sm transition-all ${
                isActive
                  ? 'bg-agri-600 text-white shadow-md'
                  : 'text-gray-600 hover:text-agri-800 hover:bg-agri-50/80'
              } ${collapsed ? 'justify-center px-0' : ''}`}
            >
              <span className={isActive ? 'text-white' : 'text-agri-700'}>{item.icon}</span>
              {!collapsed && <span className="truncate">{t(item.labelKey)}</span>}
            </button>
          );
        })}
      </nav>

      {/* Helpline Footer Card */}
      {!collapsed ? (
        <div className="p-4 m-3 rounded-2xl bg-gradient-to-br from-emerald-50 to-green-100/70 border border-emerald-200">
          <div className="flex items-center gap-2 text-emerald-900 font-bold text-xs mb-1">
            <PhoneCall className="w-3.5 h-3.5 text-emerald-700" />
            <span>Kisan Helpline</span>
          </div>
          <p className="text-[11px] text-gray-600">Free 24x7 farm support:</p>
          <a 
            href="tel:18001801551" 
            className="text-xs font-black text-emerald-800 hover:underline block mt-0.5"
          >
            1800-180-1551
          </a>
        </div>
      ) : (
        <div className="p-3 border-t border-gray-100 flex justify-center">
          <a
            href="tel:18001801551"
            title="Kisan Helpline: 1800-180-1551"
            className="p-2.5 rounded-2xl bg-emerald-100 text-emerald-800 hover:bg-emerald-200 transition"
          >
            <PhoneCall className="w-5 h-5" />
          </a>
        </div>
      )}
    </aside>
  );
};
