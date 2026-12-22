import React, { useState, useEffect, useRef } from 'react';
import { Volume2, VolumeX } from 'lucide-react';
import { Language } from '../types';
import { getVoiceLocale, findBestVoice } from '../utils/adviceSpeechGenerator';

interface VoiceGuideProps {
  textToSpeak: string;
  language: Language;
  rate?: number;
  label?: string;
  onStart?: () => void;
  onEnd?: () => void;
  t: (key: string) => string;
}

export const VoiceGuide: React.FC<VoiceGuideProps> = ({
  textToSpeak,
  language,
  rate = 0.9,
  label,
  onStart,
  onEnd,
  t
}) => {
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [supported, setSupported] = useState(true);
  const [voices, setVoices] = useState<SpeechSynthesisVoice[]>([]);
  const isSpeakingRef = useRef(false);

  useEffect(() => {
    if (!('speechSynthesis' in window)) {
      setSupported(false);
      return;
    }

    const loadVoices = () => {
      const v = window.speechSynthesis.getVoices();
      if (v.length > 0) {
        setVoices(v);
      }
    };

    loadVoices();
    window.speechSynthesis.onvoiceschanged = loadVoices;

    return () => {
      if ('speechSynthesis' in window) {
        window.speechSynthesis.cancel();
      }
    };
  }, []);

  const handleToggleSpeak = () => {
    if (!supported) return;

    if (isSpeaking) {
      window.speechSynthesis.cancel();
      setIsSpeaking(false);
      isSpeakingRef.current = false;
      onEnd?.();
      return;
    }

    window.speechSynthesis.cancel();

    // Short timeout ensures previous speech cancellation is flushed
    setTimeout(() => {
      const utterance = new SpeechSynthesisUtterance(textToSpeak);
      utterance.lang = getVoiceLocale(language);

      const matchedVoice = findBestVoice(voices, language);
      if (matchedVoice) {
        utterance.voice = matchedVoice;
      }

      utterance.rate = rate;
      utterance.pitch = 1.0;

      utterance.onstart = () => {
        setIsSpeaking(true);
        isSpeakingRef.current = true;
        onStart?.();
      };

      utterance.onend = () => {
        setIsSpeaking(false);
        isSpeakingRef.current = false;
        onEnd?.();
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
        isSpeakingRef.current = false;
        onEnd?.();
      };

      window.speechSynthesis.speak(utterance);
    }, 50);
  };

  if (!supported) return null;

  return (
    <button
      type="button"
      onClick={handleToggleSpeak}
      className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-2xl font-bold text-sm transition-all shadow-sm ${
        isSpeaking
          ? 'bg-amber-500 text-white animate-pulse ring-4 ring-amber-200'
          : 'bg-emerald-100 text-emerald-900 hover:bg-emerald-200 border border-emerald-300'
      }`}
      title={isSpeaking ? t('btnStopVoice') : t('btnListenAdvice')}
    >
      {isSpeaking ? (
        <>
          <VolumeX className="w-5 h-5" />
          <span>{t('btnStopVoice')}</span>
          <span className="flex gap-0.5 items-center">
            <span className="w-1.5 h-3 bg-white rounded-full animate-bounce" />
            <span className="w-1.5 h-4 bg-white rounded-full animate-bounce [animation-delay:0.15s]" />
            <span className="w-1.5 h-2 bg-white rounded-full animate-bounce [animation-delay:0.3s]" />
          </span>
        </>
      ) : (
        <>
          <Volume2 className="w-5 h-5 text-emerald-700" />
          <span>{label || t('btnListenAdvice')}</span>
        </>
      )}
    </button>
  );
};
