import React, { useEffect, useState } from 'react';
import { fuseImages } from '../api/agriculturalService';
import { UploadedImageFile } from '../types';
import { LoadingScreen } from './LoadingScreen';
import { analyzeUploadedImages, AnalyzedFieldData } from '../utils/imageAnalyzer';
import { sampleTomatoBands } from '../data/demoFields';

interface FusionLoadingPageProps {
  uploadedImages: UploadedImageFile[];
  onFusionComplete: (data: AnalyzedFieldData) => void;
  selectedCrop?: string;
  t: (key: string) => string;
}

export const FusionLoadingPage: React.FC<FusionLoadingPageProps> = ({
  uploadedImages,
  onFusionComplete,
  selectedCrop,
  t
}) => {
  const [activeStep, setActiveStep] = useState<number>(0);

  const steps = [
    { key: 'fusionStep1', label: t('fusionStep1') },
    { key: 'fusionStep2', label: t('fusionStep2') },
    { key: 'fusionStep3', label: t('fusionStep3') },
    { key: 'fusionStep4', label: t('fusionStep4') },
    { key: 'fusionStep5', label: t('fusionStep5') }
  ];

  useEffect(() => {
    let isCancelled = false;

    const runFusion = async () => {
      const imagesToAnalyze = uploadedImages.length > 0 ? uploadedImages : sampleTomatoBands;
      const farmName = selectedCrop ? `${selectedCrop} Field Plot` : 'Farmer Field Plot';

      // Genuine client-side image processing runs on HTML5 Canvas
      const analysisPromise = analyzeUploadedImages(imagesToAnalyze, farmName, selectedCrop);

      await fuseImages(imagesToAnalyze, (stepIdx) => {
        if (!isCancelled) {
          setActiveStep(stepIdx);
        }
      });

      const analysisData = await analysisPromise;

      if (!isCancelled) {
        setTimeout(() => {
          onFusionComplete(analysisData);
        }, 500);
      }
    };

    runFusion();

    return () => {
      isCancelled = true;
    };
  }, [uploadedImages, onFusionComplete]);

  return (
    <LoadingScreen
      headingKey="fusionHeading"
      subtitleKey="fusionSubtitle"
      steps={steps}
      activeStep={activeStep}
      noteKey="fusionNote"
      t={t}
    />
  );
};
