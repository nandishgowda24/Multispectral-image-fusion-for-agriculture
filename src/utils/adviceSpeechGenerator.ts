import { RecommendationItem, Language } from '../types';
import { translations } from '../i18n/translations';

// Common dynamic English phrases mapped to pure Kannada and Hindi equivalents
const dynamicTranslations: Record<string, { kn: string; hi: string }> = {
  'Verify drip lateral emitters and moisture retention directly beneath the plastic mulch in Bed Row 1.': {
    kn: 'ಬೆಡ್ ಸಾಲು 1 ರಲ್ಲಿ ಪ್ಲಾಸ್ಟಿಕ್ ಮಲ್ಚಿಂಗ್ ಕೆಳಗೆ ಹನಿ ನೀರಾವರಿ ಡ್ರಿಪ್ಪರ್‌ಗಳು ಮತ್ತು ತೇವಾಂಶವನ್ನು ಪರೀಕ್ಷಿಸಿ.',
    hi: 'क्यारी कतार 1 में प्लास्टिक मल्च के नीचे ड्रिप लेटरल ड्रिपर्स और नमी की जांच करें।'
  },
  'Inspect marked saplings in Bed Row 3 for leaf curl, pest punctures, or collar rot near mulch holes.': {
    kn: 'ಬೆಡ್ ಸಾಲು 3 ರಲ್ಲಿನ ಸಸಿಗಳಲ್ಲಿ ಎಲೆ ಮುದುಡು ರೋಗ, ಕೀಟ ಬಾಧೆ ಅಥವಾ ಕೊಳೆ ರೋಗವನ್ನು ಪರೀಕ್ಷಿಸಿ.',
    hi: 'क्यारी कतार 3 के पौधों में पत्ती मुड़ने या कीट संक्रमण की सीधे जांच करें।'
  },
  'Remove weed competition along furrow walkways between Bed Row 2 mulch beds.': {
    kn: 'ಬೆಡ್ ಸಾಲು 2 ರ ನಡುವಿನ ಸಾಲುಗಳಲ್ಲಿ ಬೆಳೆದಿರುವ ಕಳೆ ಗಿಡಗಳನ್ನು ತೆಗೆದುಹಾಕಿ.',
    hi: 'क्यारी कतार 2 के बीच के रास्तों से खरपतवार निकालें ताकि फसल को पूरी धूप और पानी मिले।'
  },
  'Re-scan with your camera in 5–7 days to verify canopy recovery post-spraying or watering.': {
    kn: 'ನೀರು ಅಥವಾ ಔಷಧಿ ಸಿಂಪಡಿಸಿದ ೫ ರಿಂದ ೭ ದಿನಗಳ ನಂತರ ಮತ್ತೆ ಕ್ಯಾಮೆರಾದಿಂದ ಫೋಟೋ ತೆಗೆದು ಬೆಳೆ ಚೇತರಿಕೆ ನೋಡಿ.',
    hi: 'सिंचाई या छिड़काव के ५ से ७ दिनों बाद कैमरे से दोबारा फोटो लेकर फसल सुधार की पुष्टि करें।'
  },
  'Check irrigation furrows to marked sectors where moisture levels are lower.': {
    kn: 'ತೇವಾಂಶ ಕಡಿಮೆಯಿರುವ ಗುರುತಿಸಿದ ಭಾಗಗಳಲ್ಲಿ ನೀರಾವರಿ ಕಾಲುವೆಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ.',
    hi: 'कम नमी वाले चिह्नित हिस्सों में सिंचाई नालियों की तुरंत जांच करें।'
  },
  'Inspect central crop rows to ensure uniform vegetative canopy spread.': {
    kn: 'ಬೆಳೆ ಸಮನಾಗಿ ಹರಡಿಕೊಂಡಿದೆಯೇ ಎಂದು ನೋಡಲು ಕೇಂದ್ರ ಸಾಲುಗಳನ್ನು ಪರೀಕ್ಷಿಸಿ.',
    hi: 'फसल का फैलाव एक समान रखने के लिए केंद्रीय कतारों का निरीक्षण करें।'
  }
};

/**
 * Resolves a text string or translation key into natural localized language
 */
export function resolveLocalizedText(textOrKey: string, lang: Language): string {
  // Check if it's directly in the translation dictionary
  if (translations[lang] && translations[lang][textOrKey]) {
    return translations[lang][textOrKey];
  }

  // Check if it's one of the dynamic agronomic phrases
  if (lang !== 'en' && dynamicTranslations[textOrKey]) {
    return dynamicTranslations[textOrKey][lang];
  }

  // Fallback to English translation dictionary if key exists
  if (translations.en && translations.en[textOrKey]) {
    return translations.en[textOrKey];
  }

  // Raw string fallback
  return textOrKey;
}

/**
 * Builds a natural, conversational speech paragraph for the entire advice stage
 */
export function generateFullAdviceSpeech(
  recommendations: RecommendationItem[],
  lang: Language
): string {
  const priorityOrder = { high: 1, medium: 2, low: 3 };
  const sorted = [...recommendations].sort(
    (a, b) => priorityOrder[a.priority] - priorityOrder[b.priority]
  );

  if (lang === 'kn') {
    let speech = 'ನಮಸ್ಕಾರ ರೈತರೇ! ಕಿಸಾನ್ ದೃಷ್ಟಿ ಬೆಳೆ ಸಲಹಾ ಕೇಂದ್ರಕ್ಕೆ ಸ್ವಾಗತ. ನಿಮ್ಮ ಹೊಲಕ್ಕಾಗಿ ಆದ್ಯತೆಯ ಮೇರೆಗೆ ಸಲಹೆಗಳು ಇಲ್ಲಿವೆ. ';
    
    sorted.forEach((rec, idx) => {
      const title = resolveLocalizedText(rec.titleKey, 'kn');
      const desc = resolveLocalizedText(rec.descKey, 'kn');
      const priorityLabel = rec.priority === 'high' ? 'ಅತ್ಯಂತ ತುರ್ತು' : rec.priority === 'medium' ? 'ಮಧ್ಯಮ ಆದ್ಯತೆ' : 'ಸಾಮಾನ್ಯ ಸಲಹೆ';
      speech += `ಹಂತ ${idx + 1}, ${priorityLabel}: ${title}. ವಿವರಣೆ: ${desc} `;
    });

    speech += 'ಮುಖ್ಯ ಸೂಚನೆ: ಯಾವುದೇ ರಾಸಾಯನಿಕ ಅಥವಾ ಕೀಟನಾಶಕ ಬಳಸುವ ಮುನ್ನ ಕೃಷಿ ಅಧಿಕಾರಿಗಳನ್ನು ಸಂಪರ್ಕಿಸಿ.';
    return speech;
  }

  if (lang === 'hi') {
    let speech = 'नमस्ते किसान भाइयों! किसान दृष्टि कृषि सलाह मंच पर आपका स्वागत है। आपके खेत के लिए प्राथमिकता के आधार पर सलाह इस प्रकार है। ';
    
    sorted.forEach((rec, idx) => {
      const title = resolveLocalizedText(rec.titleKey, 'hi');
      const desc = resolveLocalizedText(rec.descKey, 'hi');
      const priorityLabel = rec.priority === 'high' ? 'अति महत्वपूर्ण' : rec.priority === 'medium' ? 'मध्यम प्राथमिकता' : 'सामान्य सलाह';
      speech += `कदम ${idx + 1}, ${priorityLabel}: ${title}. विवरण: ${desc} `;
    });

    speech += 'महत्वपूर्ण सूचना: किसी भी कीटनाशक या रासायनिक दवा के प्रयोग से पहले अपने स्थानीय कृषि विशेषज्ञ से परामर्श जरूर लें।';
    return speech;
  }

  // Default: English
  let speech = 'Hello farmer! Welcome to Kisan Drishti field recommendations. Here are the prioritized actions for your crop. ';
  
  sorted.forEach((rec, idx) => {
    const title = resolveLocalizedText(rec.titleKey, 'en');
    const desc = resolveLocalizedText(rec.descKey, 'en');
    const priorityLabel = rec.priority === 'high' ? 'High Priority' : rec.priority === 'medium' ? 'Medium Priority' : 'Routine Step';
    speech += `Step ${idx + 1}, ${priorityLabel}: ${title}. Details: ${desc} `;
  });

  speech += 'Important guidance: Consult your local agricultural officer before applying chemical treatments.';
  return speech;
}

/**
 * Builds speech for a single recommendation step
 */
export function generateSingleAdviceSpeech(
  rec: RecommendationItem,
  index: number,
  lang: Language
): string {
  const title = resolveLocalizedText(rec.titleKey, lang);
  const desc = resolveLocalizedText(rec.descKey, lang);

  if (lang === 'kn') {
    const priorityLabel = rec.priority === 'high' ? 'ಅತ್ಯಂತ ತುರ್ತು' : rec.priority === 'medium' ? 'ಮಧ್ಯಮ ಆದ್ಯತೆ' : 'ಸಾಮಾನ್ಯ ಸಲಹೆ';
    return `ಹಂತ ${index + 1}, ${priorityLabel}: ${title}. ${desc}`;
  }

  if (lang === 'hi') {
    const priorityLabel = rec.priority === 'high' ? 'अति महत्वपूर्ण' : rec.priority === 'medium' ? 'मध्यम प्राथमिकता' : 'सामान्य सलाह';
    return `कदम ${index + 1}, ${priorityLabel}: ${title}. ${desc}`;
  }

  const priorityLabel = rec.priority === 'high' ? 'High Priority' : rec.priority === 'medium' ? 'Medium Priority' : 'Standard Step';
  return `Step ${index + 1}, ${priorityLabel}: ${title}. ${desc}`;
}

/**
 * Standard BCP-47 locale code for voice synthesis
 */
export function getVoiceLocale(lang: Language): string {
  switch (lang) {
    case 'kn':
      return 'kn-IN';
    case 'hi':
      return 'hi-IN';
    case 'en':
    default:
      return 'en-IN';
  }
}

/**
 * Helper to select the highest-quality native voice available in browser
 */
export function findBestVoice(
  voices: SpeechSynthesisVoice[],
  lang: Language
): SpeechSynthesisVoice | null {
  if (!voices || voices.length === 0) return null;

  if (lang === 'kn') {
    return (
      voices.find(v => v.lang === 'kn-IN' || v.lang.startsWith('kn')) ||
      voices.find(v => v.name.toLowerCase().includes('kannada')) ||
      null
    );
  }

  if (lang === 'hi') {
    return (
      voices.find(v => v.lang === 'hi-IN' || v.lang.startsWith('hi')) ||
      voices.find(v => v.name.toLowerCase().includes('hindi')) ||
      null
    );
  }

  // English (prefer Indian English if available)
  return (
    voices.find(v => v.lang === 'en-IN') ||
    voices.find(v => v.lang.startsWith('en')) ||
    null
  );
}
