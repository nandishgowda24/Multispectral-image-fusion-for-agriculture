import React, { useState } from 'react';
import { FarmerProfile, Language, NavigationPage } from '../types';
import { Settings, User, Bell, Info, ShieldCheck, Check } from 'lucide-react';

interface SettingsPageProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
  t: (key: string) => string;
}

export const SettingsPage: React.FC<SettingsPageProps> = ({
  currentLanguage,
  onLanguageChange,
  t
}) => {
  const [profile, setProfile] = useState<FarmerProfile>({
    name: 'Ramesh Patel',
    farmName: 'Surya Green Acres (Plot 1)',
    location: 'Dharwad / Belagavi',
    primaryCrop: 'Wheat & Mustard',
    acres: 4.5,
    phone: '+91 98765 43210',
    voiceEnabled: true
  });

  const [savedToast, setSavedToast] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2500);
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div>
        <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
          {t('settingsHeading')}
        </h2>
        <p className="text-base text-gray-600 mt-1">
          {t('settingsSubtitle')}
        </p>
      </div>

      <form onSubmit={handleSave} className="space-y-6">
        {/* Language Preference Card */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-green-100 shadow-farmer space-y-4">
          <div className="flex items-center gap-3">
            <span className="p-2.5 bg-agri-100 text-agri-800 rounded-xl">🌐</span>
            <h3 className="text-xl font-bold text-gray-900">{t('langSelect')}</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { code: 'en' as Language, label: 'English', native: 'English' },
              { code: 'kn' as Language, label: 'Kannada', native: 'ಕನ್ನಡ' },
              { code: 'hi' as Language, label: 'Hindi', native: 'हिन्दी' },
            ].map(l => (
              <button
                type="button"
                key={l.code}
                onClick={() => onLanguageChange(l.code)}
                className={`p-4 rounded-2xl border-2 text-left transition-all ${
                  currentLanguage === l.code
                    ? 'border-agri-600 bg-agri-50 ring-2 ring-agri-300'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <div className="text-base font-bold text-gray-900">{l.native}</div>
                <div className="text-xs text-gray-500">{l.label}</div>
              </button>
            ))}
          </div>
        </div>

        {/* Farmer Profile Card (Requirement 18) */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-green-100 shadow-farmer space-y-4">
          <div className="flex items-center gap-3">
            <span className="p-2.5 bg-agri-100 text-agri-800 rounded-xl">
              <User className="w-5 h-5" />
            </span>
            <h3 className="text-xl font-bold text-gray-900">{t('settingsFarmerProfile')}</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">{t('labelFarmerName')}</label>
              <input
                type="text"
                value={profile.name}
                onChange={e => setProfile({ ...profile, name: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-agri-500 font-medium text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">{t('labelFarmName')}</label>
              <input
                type="text"
                value={profile.farmName}
                onChange={e => setProfile({ ...profile, farmName: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-agri-500 font-medium text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">{t('labelPrimaryCrop')}</label>
              <input
                type="text"
                value={profile.primaryCrop}
                onChange={e => setProfile({ ...profile, primaryCrop: e.target.value })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-agri-500 font-medium text-sm"
              />
            </div>

            <div>
              <label className="block text-xs font-bold text-gray-600 mb-1">{t('labelAcreage')}</label>
              <input
                type="number"
                value={profile.acres}
                onChange={e => setProfile({ ...profile, acres: parseFloat(e.target.value) || 0 })}
                className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:ring-2 focus:ring-agri-500 font-medium text-sm"
              />
            </div>
          </div>
        </div>

        {/* Notifications & Audio Preferences (Requirement 18) */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border-2 border-green-100 shadow-farmer space-y-4">
          <div className="flex items-center gap-3">
            <span className="p-2.5 bg-agri-100 text-agri-800 rounded-xl">
              <Bell className="w-5 h-5" />
            </span>
            <h3 className="text-xl font-bold text-gray-900">{t('settingsNotifications')}</h3>
          </div>

          <div className="space-y-3">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                defaultChecked={true}
                className="w-5 h-5 text-agri-600 rounded focus:ring-agri-500"
              />
              <span className="text-sm font-semibold text-gray-700">{t('notifEnableSound')}</span>
            </label>

            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                defaultChecked={true}
                className="w-5 h-5 text-agri-600 rounded focus:ring-agri-500"
              />
              <span className="text-sm font-semibold text-gray-700">{t('notifEnableAlerts')}</span>
            </label>
          </div>
        </div>

        {/* About Project (Requirement 18) */}
        <div className="bg-gray-50 rounded-3xl p-6 border border-gray-200 space-y-2 text-xs text-gray-600">
          <div className="flex items-center gap-2 text-gray-900 font-bold text-sm">
            <Info className="w-4 h-4 text-emerald-600" />
            <span>{t('settingsAbout')}</span>
          </div>
          <p className="leading-relaxed">{t('aboutText')}</p>
        </div>

        {/* Save Button */}
        <div className="flex items-center justify-between pt-2">
          {savedToast ? (
            <span className="text-xs font-bold text-emerald-700 flex items-center gap-1.5 animate-in fade-in">
              <Check className="w-4 h-4" /> Preferences saved successfully!
            </span>
          ) : <span />}

          <button
            type="submit"
            className="px-8 py-3.5 bg-agri-600 hover:bg-agri-700 text-white font-bold rounded-2xl shadow-farmer transition"
          >
            {t('btnSaveSettings')}
          </button>
        </div>
      </form>
    </div>
  );
};
