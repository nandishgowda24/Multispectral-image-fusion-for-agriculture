import React, { useState } from 'react';
import { Language } from '../types';
import { Sprout, Check, HelpCircle, Sparkles, Tag } from 'lucide-react';

export interface CropOption {
  id: string;
  nameEn: string;
  nameKn: string;
  nameHi: string;
  icon: string;
  category: 'vegetable' | 'cereal' | 'commercial' | 'spice';
}

export const POPULAR_CROPS: CropOption[] = [
  { id: 'tomato', nameEn: 'Tomato', nameKn: 'ಟೊಮೆಟೊ', nameHi: 'टमाटर', icon: '🍅', category: 'vegetable' },
  { id: 'potato', nameEn: 'Potato', nameKn: 'ಆಲೂಗಡ್ಡೆ', nameHi: 'आलू', icon: '🥔', category: 'vegetable' },
  { id: 'chilli', nameEn: 'Chilli', nameKn: 'ಮೆಣಸಿನಕಾಯಿ', nameHi: 'मिर्च', icon: '🌶️', category: 'spice' },
  { id: 'onion', nameEn: 'Onion', nameKn: 'ಈರುಳ್ಳಿ', nameHi: 'प्याज', icon: '🧅', category: 'vegetable' },
  { id: 'paddy', nameEn: 'Paddy / Rice', nameKn: 'ಭತ್ತ (ಅಕ್ಕಿ)', nameHi: 'धान / चावल', icon: '🌾', category: 'cereal' },
  { id: 'maize', nameEn: 'Maize / Corn', nameKn: 'ಮೆಕ್ಕೆಜೋಳ', nameHi: 'मक्का', icon: '🌽', category: 'cereal' },
  { id: 'wheat', nameEn: 'Wheat', nameKn: 'ಗೋಧಿ', nameHi: 'गेहूं', icon: '🌾', category: 'cereal' },
  { id: 'cotton', nameEn: 'Cotton', nameKn: 'ಹತ್ತಿ', nameHi: 'कपास', icon: '🌿', category: 'commercial' },
  { id: 'vegetables', nameEn: 'Vegetables / Greens', nameKn: 'ತರಕಾರಿಗಳು / ಸೊಪ್ಪು', nameHi: 'सब्जियां / साग', icon: '🥬', category: 'vegetable' },
  { id: 'brinjal', nameEn: 'Brinjal / Eggplant', nameKn: 'ಬದನೆಕಾಯಿ', nameHi: 'बैंगन', icon: '🍆', category: 'vegetable' },
  { id: 'pulses', nameEn: 'Pulses / Beans', nameKn: 'ಬೇಳೆಕಾಳುಗಳು', nameHi: 'दालें / बीन्स', icon: '🫘', category: 'cereal' },
  { id: 'ginger', nameEn: 'Ginger / Garlic', nameKn: 'ಶುಂಠಿ / ಬೆಳ್ಳುಳ್ಳಿ', nameHi: 'अदरक / लहसुन', icon: '🧄', category: 'spice' }
];

interface CropSelectorProps {
  selectedCrop: string;
  onSelectCrop: (cropName: string) => void;
  language?: Language;
  t: (key: string) => string;
}

export const CropSelector: React.FC<CropSelectorProps> = ({
  selectedCrop,
  onSelectCrop,
  language = 'en',
  t
}) => {
  const [customInput, setCustomInput] = useState('');
  const [isTypingCustom, setIsTypingCustom] = useState(false);

  // Check if current selectedCrop matches any preset
  const matchedPreset = POPULAR_CROPS.find(
    c => c.nameEn.toLowerCase() === selectedCrop.toLowerCase() ||
         c.nameKn === selectedCrop ||
         c.nameHi === selectedCrop ||
         selectedCrop.toLowerCase().includes(c.id)
  );

  const handleChipClick = (crop: CropOption) => {
    setIsTypingCustom(false);
    setCustomInput('');
    // Store localized display or standard English name
    const cropDisplay = language === 'kn' ? crop.nameKn : language === 'hi' ? crop.nameHi : crop.nameEn;
    onSelectCrop(cropDisplay);
  };

  const handleCustomChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setCustomInput(val);
    setIsTypingCustom(true);
    if (val.trim()) {
      onSelectCrop(val.trim());
    }
  };

  const getCropDisplayName = (crop: CropOption) => {
    if (language === 'kn') return crop.nameKn;
    if (language === 'hi') return crop.nameHi;
    return crop.nameEn;
  };

  return (
    <div className="bg-gradient-to-br from-emerald-50/90 via-white to-green-50/60 rounded-3xl p-5 sm:p-7 border-2 border-emerald-300 shadow-farmer space-y-5 animate-fadeIn">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-200/60 pb-4">
        <div className="flex items-center gap-3">
          <span className="w-12 h-12 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-2xl shadow-xs flex-shrink-0">
            🌱
          </span>
          <div>
            <div className="flex items-center gap-2">
              <h3 className="text-lg font-black text-gray-900 tracking-tight">
                {t('cropSelectHeading')}
              </h3>
              <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-emerald-100 text-emerald-800 border border-emerald-200">
                Recommended
              </span>
            </div>
            <p className="text-xs sm:text-sm text-gray-600 font-medium mt-0.5">
              {t('cropSelectSubtitle')}
            </p>
          </div>
        </div>

        {/* Selected Crop Pill */}
        <div className="self-start sm:self-auto bg-white px-3.5 py-1.5 rounded-2xl border-2 border-emerald-400 shadow-xs flex items-center gap-2">
          <Tag className="w-3.5 h-3.5 text-emerald-700" />
          <span className="text-xs font-bold text-gray-500">{t('selectedCropBadge')}</span>
          <span className="text-xs font-black text-emerald-900 bg-emerald-100 px-2.5 py-0.5 rounded-xl">
            {selectedCrop || 'Tomato'}
          </span>
        </div>
      </div>

      {/* Popular Crop Chips Grid */}
      <div className="space-y-2">
        <label className="text-xs font-bold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
          <Sparkles className="w-3.5 h-3.5 text-emerald-600" />
          <span>Quick Select Popular Crops (Tap to Choose):</span>
        </label>

        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-6 gap-2.5">
          {POPULAR_CROPS.map(crop => {
            const isSelected =
              !isTypingCustom &&
              (selectedCrop.toLowerCase() === crop.nameEn.toLowerCase() ||
               selectedCrop === crop.nameKn ||
               selectedCrop === crop.nameHi ||
               selectedCrop.toLowerCase().includes(crop.id));

            return (
              <button
                key={crop.id}
                type="button"
                onClick={() => handleChipClick(crop)}
                className={`p-3 rounded-2xl border-2 transition-all flex items-center justify-between gap-2 text-left ${
                  isSelected
                    ? 'bg-emerald-600 text-white border-emerald-700 shadow-sm scale-102 font-black'
                    : 'bg-white hover:bg-emerald-50/70 border-gray-200 hover:border-emerald-300 text-gray-800 font-bold'
                }`}
              >
                <div className="flex items-center gap-2 min-w-0">
                  <span className="text-xl flex-shrink-0">{crop.icon}</span>
                  <span className="text-xs truncate">{getCropDisplayName(crop)}</span>
                </div>
                {isSelected && (
                  <Check className="w-3.5 h-3.5 text-white flex-shrink-0" />
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* Custom Crop Input Field */}
      <div className="space-y-1.5 pt-2 border-t border-emerald-100">
        <label className="text-xs font-extrabold text-gray-700 block">
          {t('cropCustomLabel')}
        </label>
        <div className="relative">
          <input
            type="text"
            value={customInput}
            onChange={handleCustomChange}
            placeholder={t('cropCustomPlaceholder')}
            className={`w-full px-4 py-3 rounded-2xl text-xs sm:text-sm font-semibold border-2 transition-all outline-none ${
              isTypingCustom && customInput.trim()
                ? 'bg-white border-emerald-500 ring-2 ring-emerald-300 text-gray-900 shadow-xs'
                : 'bg-white/80 border-gray-200 hover:border-gray-300 focus:border-emerald-400 text-gray-800'
            }`}
          />
          {isTypingCustom && customInput.trim() && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-black text-emerald-700 bg-emerald-100 px-2 py-0.5 rounded-lg flex items-center gap-1">
              <Check className="w-3 h-3" />
              <span>Applied</span>
            </span>
          )}
        </div>
      </div>

      {/* Explanatory "Why This Helps" Information Box */}
      <div className="bg-white/90 rounded-2xl p-3.5 border border-emerald-200/80 text-xs text-gray-600 flex items-start gap-2.5">
        <HelpCircle className="w-4 h-4 text-emerald-600 flex-shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-emerald-950 font-bold">Why crop type is important: </strong>
          {t('cropWhyMatters')}
        </p>
      </div>
    </div>
  );
};
