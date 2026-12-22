import React, { useState, useEffect, useRef } from 'react';
import { RecommendationItem, NavigationPage, Language } from '../types';
import { RecommendationCard } from './RecommendationCard';
import { 
  generateFullAdviceSpeech, 
  generateSingleAdviceSpeech, 
  getVoiceLocale, 
  findBestVoice 
} from '../utils/adviceSpeechGenerator';
import { 
  Volume2, 
  VolumeX, 
  ArrowRight, 
  Sparkles, 
  Check, 
  Languages, 
  PhoneCall, 
  ShieldAlert,
  Gauge
} from 'lucide-react';

interface RecommendationPageProps {
  recommendations: RecommendationItem[];
  onNavigate: (page: NavigationPage) => void;
  language: Language;
  t: (key: string) => string;
}

export const RecommendationPage: React.FC<RecommendationPageProps> = ({
  recommendations,
  onNavigate,
  language,
  t
}) => {
  // Voice listening language (default to UI language or 'en', but farmer can freely change it to en, kn, or hi)
  const [listeningLang, setListeningLang] = useState<Language>(language);
  const [isSpeakingFull, setIsSpeakingFull] = useState(false);
  const [speakingStepId, setSpeakingStepId] = useState<string | null>(null);
  const [speechRate, setSpeechRate] = useState<number>(0.9);
  const [availableVoices, setAvailableVoices] = useState<SpeechSynthesisVoice[]>([]);
  const [activeVoiceName, setActiveVoiceName] = useState<string>('');

  const priorityOrder = { high: 1, medium: 2, low: 3 };
  const sortedRecs = [...recommendations].sort(
    (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]
  );

  // Initialize and track browser speech synthesis voices
  useEffect(() => {
    if (!('speechSynthesis' in window)) return;

    const updateVoices = () => {
      const voices = window.speechSynthesis.getVoices();
      setAvailableVoices(voices);
      const matched = findBestVoice(voices, listeningLang);
      if (matched) {
        setActiveVoiceName(matched.name);
      }
    };

    updateVoices();
    window.speechSynthesis.onvoiceschanged = updateVoices;

    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, [listeningLang]);

  // Clean up any ongoing audio when unmounting or navigating
  useEffect(() => {
    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  // Stop any active speech
  const stopAudio = () => {
    if ('speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeakingFull(false);
    setSpeakingStepId(null);
  };

  // Play full advice in chosen listening language
  const handlePlayFullAdvice = (langToUse = listeningLang) => {
    if (!('speechSynthesis' in window)) return;

    if (isSpeakingFull || speakingStepId !== null) {
      stopAudio();
      return;
    }

    window.speechSynthesis.cancel();

    setTimeout(() => {
      const speechText = generateFullAdviceSpeech(sortedRecs, langToUse);
      const utterance = new SpeechSynthesisUtterance(speechText);
      utterance.lang = getVoiceLocale(langToUse);

      const matchedVoice = findBestVoice(availableVoices, langToUse);
      if (matchedVoice) {
        utterance.voice = matchedVoice;
        setActiveVoiceName(matchedVoice.name);
      }

      utterance.rate = speechRate;
      utterance.pitch = 1.0;

      utterance.onstart = () => {
        setIsSpeakingFull(true);
        setSpeakingStepId(null);
      };

      utterance.onend = () => {
        setIsSpeakingFull(false);
        setSpeakingStepId(null);
      };

      utterance.onerror = () => {
        setIsSpeakingFull(false);
        setSpeakingStepId(null);
      };

      window.speechSynthesis.speak(utterance);
    }, 50);
  };

  // Play a single recommendation card step in chosen listening language
  const handlePlaySingleStep = (rec: RecommendationItem, index: number) => {
    if (!('speechSynthesis' in window)) return;

    if (speakingStepId === rec.id) {
      stopAudio();
      return;
    }

    stopAudio();

    setTimeout(() => {
      const speechText = generateSingleAdviceSpeech(rec, index, listeningLang);
      const utterance = new SpeechSynthesisUtterance(speechText);
      utterance.lang = getVoiceLocale(listeningLang);

      const matchedVoice = findBestVoice(availableVoices, listeningLang);
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }

      utterance.rate = speechRate;
      utterance.pitch = 1.0;

      utterance.onstart = () => {
        setSpeakingStepId(rec.id);
        setIsSpeakingFull(false);
      };

      utterance.onend = () => {
        setSpeakingStepId(null);
      };

      utterance.onerror = () => {
        setSpeakingStepId(null);
      };

      window.speechSynthesis.speak(utterance);
    }, 50);
  };

  // Switch listening language (and restart current speech if already playing)
  const handleSelectLanguage = (newLang: Language) => {
    setListeningLang(newLang);
    const wasPlayingFull = isSpeakingFull;
    stopAudio();

    if (wasPlayingFull) {
      setTimeout(() => {
        handlePlayFullAdvice(newLang);
      }, 100);
    }
  };

  const getLanguageLabel = (l: Language) => {
    switch (l) {
      case 'kn':
        return 'ಕನ್ನಡ (Kannada)';
      case 'hi':
        return 'हिन्दी (Hindi)';
      case 'en':
      default:
        return 'English';
    }
  };

  const getFullAdviceBtnText = () => {
    if (isSpeakingFull) {
      if (listeningLang === 'kn') return 'ಆಡಿಯೋ ನಿಲ್ಲಿಸಿ';
      if (listeningLang === 'hi') return 'आवाज रोकें';
      return 'Stop Audio';
    }
    if (listeningLang === 'kn') return 'ಎಲ್ಲಾ ಸಲಹೆಗಳನ್ನು ಧ್ವನಿಯಲ್ಲಿ ಕೇಳಿ';
    if (listeningLang === 'hi') return 'सभी सलाह आवाज में सुनें';
    return 'Listen to Full Advice';
  };

  const isAnySpeaking = isSpeakingFull || speakingStepId !== null;

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* 1. Header with Title & Subtitle */}
      <div>
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-emerald-100 text-emerald-900 rounded-full text-xs font-bold shadow-xs mb-2">
          <Sparkles className="w-3.5 h-3.5 text-emerald-700" />
          <span>Actionable Agricultural Recommendations</span>
        </div>
        <h2 className="text-3xl sm:text-4xl font-black text-gray-900 tracking-tight">
          {t('recHeading')}
        </h2>
        <p className="text-base sm:text-lg text-gray-600 mt-1 max-w-2xl leading-relaxed">
          {t('recSubtitle')}
        </p>
      </div>

      {/* 2. Interactive Farmer Voice Listening Hub (Language Choice for Audio) */}
      <div className="bg-gradient-to-br from-emerald-50 via-white to-blue-50/50 rounded-3xl p-5 sm:p-6 border-2 border-emerald-300 shadow-farmer space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-emerald-200/60 pb-3.5">
          <div className="flex items-center gap-2.5">
            <span className="w-10 h-10 rounded-2xl bg-emerald-600 text-white flex items-center justify-center text-xl shadow-xs">
              🗣️
            </span>
            <div>
              <h3 className="text-base font-black text-gray-900">
                Choose Listening Language / ಧ್ವನಿ ಭಾಷೆ ಆರಿಸಿ / सुनने की भाषा चुनें
              </h3>
              <p className="text-xs text-gray-500 font-medium">
                Listen to the complete field advice spoken aloud in your preferred language
              </p>
            </div>
          </div>

          {/* Active Speaking Status Indicator */}
          {isAnySpeaking && (
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-900 border border-amber-300 rounded-full text-xs font-black animate-pulse self-start sm:self-auto">
              <span className="w-2 h-2 rounded-full bg-amber-500" />
              <span>
                {listeningLang === 'kn' ? 'ಕನ್ನಡದಲ್ಲಿ ಹೇಳಲಾಗುತ್ತಿದೆ...' : listeningLang === 'hi' ? 'हिन्दी में बोल रहा है...' : 'Speaking in English...'}
              </span>
            </div>
          )}
        </div>

        {/* 3-Language Selector Buttons (Minimum: English, Kannada, Hindi) */}
        <div className="space-y-2">
          <label className="text-xs font-extrabold text-gray-700 uppercase tracking-wider flex items-center gap-1.5">
            <Languages className="w-4 h-4 text-emerald-700" />
            <span>Voice Language Selection (3 Languages Available)</span>
          </label>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
            {/* English */}
            <button
              type="button"
              onClick={() => handleSelectLanguage('en')}
              className={`p-3 rounded-2xl border-2 transition-all flex items-center justify-between text-left ${
                listeningLang === 'en'
                  ? 'bg-white border-emerald-600 ring-2 ring-emerald-300 shadow-sm'
                  : 'bg-white/70 border-gray-200 hover:bg-white hover:border-emerald-300'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-xl">🇬🇧</span>
                <div>
                  <span className="text-sm font-black text-gray-900 block">English</span>
                  <span className="text-[11px] font-semibold text-gray-500">Indian English Voice</span>
                </div>
              </div>
              {listeningLang === 'en' && (
                <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">
                  <Check className="w-3.5 h-3.5" />
                </span>
              )}
            </button>

            {/* Kannada */}
            <button
              type="button"
              onClick={() => handleSelectLanguage('kn')}
              className={`p-3 rounded-2xl border-2 transition-all flex items-center justify-between text-left ${
                listeningLang === 'kn'
                  ? 'bg-white border-emerald-600 ring-2 ring-emerald-300 shadow-sm'
                  : 'bg-white/70 border-gray-200 hover:bg-white hover:border-emerald-300'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-xl">🇮🇳</span>
                <div>
                  <span className="text-sm font-black text-gray-900 block">ಕನ್ನಡ (Kannada)</span>
                  <span className="text-[11px] font-semibold text-gray-500">ಕರ್ನಾಟಕ ರೈತ ಧ್ವನಿ</span>
                </div>
              </div>
              {listeningLang === 'kn' && (
                <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">
                  <Check className="w-3.5 h-3.5" />
                </span>
              )}
            </button>

            {/* Hindi */}
            <button
              type="button"
              onClick={() => handleSelectLanguage('hi')}
              className={`p-3 rounded-2xl border-2 transition-all flex items-center justify-between text-left ${
                listeningLang === 'hi'
                  ? 'bg-white border-emerald-600 ring-2 ring-emerald-300 shadow-sm'
                  : 'bg-white/70 border-gray-200 hover:bg-white hover:border-emerald-300'
              }`}
            >
              <div className="flex items-center gap-2.5">
                <span className="text-xl">🇮🇳</span>
                <div>
                  <span className="text-sm font-black text-gray-900 block">हिन्दी (Hindi)</span>
                  <span className="text-[11px] font-semibold text-gray-500">किसान मित्र आवाज</span>
                </div>
              </div>
              {listeningLang === 'hi' && (
                <span className="w-6 h-6 rounded-full bg-emerald-600 text-white flex items-center justify-center text-xs">
                  <Check className="w-3.5 h-3.5" />
                </span>
              )}
            </button>
          </div>
        </div>

        {/* Playback Controls & Pace Bar */}
        <div className="pt-2 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
          {/* Main Play Audio Button */}
          <button
            type="button"
            onClick={() => handlePlayFullAdvice()}
            className={`px-6 py-3.5 rounded-2xl font-black text-sm flex items-center justify-center gap-2.5 shadow-md transition-all ${
              isSpeakingFull
                ? 'bg-amber-500 hover:bg-amber-600 text-white animate-pulse ring-4 ring-amber-200'
                : 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-200'
            }`}
          >
            {isSpeakingFull ? (
              <>
                <VolumeX className="w-5 h-5" />
                <span>{getFullAdviceBtnText()}</span>
                <span className="flex gap-0.5 items-center ml-1">
                  <span className="w-1.5 h-3 bg-white rounded-full animate-bounce" />
                  <span className="w-1.5 h-4 bg-white rounded-full animate-bounce [animation-delay:0.15s]" />
                  <span className="w-1.5 h-2 bg-white rounded-full animate-bounce [animation-delay:0.3s]" />
                </span>
              </>
            ) : (
              <>
                <Volume2 className="w-5 h-5" />
                <span>{getFullAdviceBtnText()} ({getLanguageLabel(listeningLang)})</span>
              </>
            )}
          </button>

          {/* Speech Rate Controls for Older Farmers */}
          <div className="flex items-center gap-2 bg-white p-1.5 rounded-2xl border border-gray-200 text-xs font-bold self-start sm:self-auto">
            <span className="text-gray-500 px-2 flex items-center gap-1">
              <Gauge className="w-3.5 h-3.5 text-gray-400" />
              <span>Voice Pace:</span>
            </span>
            <button
              type="button"
              onClick={() => {
                setSpeechRate(0.75);
                if (isAnySpeaking) stopAudio();
              }}
              className={`px-2.5 py-1 rounded-xl transition ${
                speechRate === 0.75
                  ? 'bg-emerald-100 text-emerald-900 font-black'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              🐢 Easy Pace (0.75x)
            </button>
            <button
              type="button"
              onClick={() => {
                setSpeechRate(0.95);
                if (isAnySpeaking) stopAudio();
              }}
              className={`px-2.5 py-1 rounded-xl transition ${
                speechRate === 0.95
                  ? 'bg-emerald-100 text-emerald-900 font-black'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              🐇 Normal (0.95x)
            </button>
          </div>
        </div>

        {/* Small voice tip */}
        <p className="text-[11px] text-gray-500 font-medium">
          💡 <strong>Tip for farmers:</strong> You can also tap the <em>"Listen"</em> button on any individual advice card below to hear just that step in <strong>{getLanguageLabel(listeningLang)}</strong>.
        </p>
      </div>

      {/* 3. Advisory Notice */}
      <div className="bg-amber-50 border-2 border-amber-300 rounded-3xl p-4 sm:p-5 flex items-start gap-4">
        <span className="p-2.5 bg-amber-100 text-amber-800 rounded-2xl text-xl flex-shrink-0">
          ⚠️
        </span>
        <div className="flex-1">
          <h4 className="font-extrabold text-amber-950 text-sm">Important Farmer Guidance</h4>
          <p className="text-xs sm:text-sm text-amber-900/90 mt-0.5 leading-relaxed font-medium">
            {t('recExpertNotice')}
          </p>
        </div>
      </div>

      {/* 4. Priority-Ordered Recommendation Cards */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-base font-black text-gray-900">
            Recommended Action Steps (Priority Order)
          </h3>
          <span className="text-xs font-semibold text-gray-500">
            Audio ready in {getLanguageLabel(listeningLang)}
          </span>
        </div>

        {sortedRecs.map((rec, index) => (
          <RecommendationCard
            key={rec.id}
            recommendation={rec}
            index={index}
            onViewArea={() => onNavigate('detection')}
            onListenStep={() => handlePlaySingleStep(rec, index)}
            isSpeakingStep={speakingStepId === rec.id}
            activeVoiceLang={listeningLang}
            t={t}
          />
        ))}
      </div>

      {/* 5. Helpline Consultation Box */}
      <div className="bg-blue-50 border border-blue-200 rounded-3xl p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <span className="p-3 bg-blue-100 text-blue-700 rounded-2xl text-xl">📞</span>
          <div>
            <h4 className="font-black text-blue-950 text-sm">Need Help With These Recommendations?</h4>
            <p className="text-xs text-blue-800 font-medium mt-0.5">
              Call the Government Kisan Call Centre (Toll-Free, 24x7)
            </p>
          </div>
        </div>

        <a
          href="tel:18001801551"
          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl text-xs font-black shadow-xs transition"
        >
          <PhoneCall className="w-3.5 h-3.5" />
          <span>Call 1800-180-1551</span>
        </a>
      </div>

      {/* 6. Navigation Buttons */}
      <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-gray-200">
        <button
          type="button"
          onClick={() => onNavigate('simulation')}
          className="text-sm font-bold text-gray-500 hover:text-gray-900 transition flex items-center gap-2"
        >
          <span>← Back to Simulation</span>
        </button>

        <button
          type="button"
          onClick={() => onNavigate('summary')}
          className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-agri-600 hover:bg-agri-700 text-white font-extrabold text-base shadow-farmer-lg transition flex items-center justify-center gap-3"
        >
          <span>View Final Field Report</span>
          <ArrowRight className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
};
