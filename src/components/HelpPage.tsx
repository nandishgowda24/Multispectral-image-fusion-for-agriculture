import React from 'react';
import { HelpCard } from './HelpCard';
import { PhoneCall } from 'lucide-react';

interface HelpPageProps {
  t: (key: string) => string;
}

export const HelpPage: React.FC<HelpPageProps> = ({ t }) => {
  const faqs = [
    { qKey: 'faq1Q', aKey: 'faq1A', icon: '📷' },
    { qKey: 'faq2Q', aKey: 'faq2A', icon: '🟢' },
    { qKey: 'faq3Q', aKey: 'faq3A', icon: '🔴' },
    { qKey: 'faq4Q', aKey: 'faq4A', icon: '🤖' },
  ];

  const handleCallHelpline = () => {
    window.open('tel:18001801551');
  };

  return (
    <div className="max-w-3xl mx-auto space-y-8 pb-16">
      {/* Header */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
          {t('helpHeading')}
        </h2>
        <p className="text-base text-gray-600 max-w-lg mx-auto">
          {t('helpSubtitle')}
        </p>
      </div>

      {/* Kisan Call Centre Card (Requirement 19) */}
      <div className="bg-gradient-to-r from-emerald-600 to-agri-700 rounded-3xl p-6 sm:p-8 text-white shadow-farmer-lg flex flex-col sm:flex-row sm:items-center justify-between gap-6">
        <div>
          <span className="inline-block px-3 py-1 bg-white/20 rounded-full text-xs font-bold mb-2">
            🇮🇳 Government of India Kisan Helpline
          </span>
          <h3 className="text-2xl font-black">{t('kisanCallCenterTitle')}</h3>
          <p className="text-emerald-100 text-sm mt-1 max-w-md">
            {t('kisanCallCenterDesc')}
          </p>
          <div className="mt-3 flex items-center gap-2 text-2xl font-black text-white">
            <PhoneCall className="w-6 h-6 animate-pulse" />
            <span>{t('kisanPhone')}</span>
          </div>
        </div>

        <button
          type="button"
          onClick={handleCallHelpline}
          className="px-6 py-4 rounded-2xl bg-white hover:bg-emerald-50 text-emerald-800 font-black text-base shadow-lg transition whitespace-nowrap self-start sm:self-auto flex items-center gap-2"
        >
          <PhoneCall className="w-5 h-5 text-emerald-700" />
          <span>{t('btnCallExpert')}</span>
        </button>
      </div>

      {/* Frequently Asked Questions using HelpCard */}
      <div className="space-y-4">
        {faqs.map((faq, i) => (
          <HelpCard
            key={i}
            icon={faq.icon}
            question={t(faq.qKey)}
            answer={t(faq.aKey)}
          />
        ))}
      </div>
    </div>
  );
};
