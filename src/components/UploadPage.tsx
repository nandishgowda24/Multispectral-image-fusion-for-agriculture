import React, { useState } from 'react';
import { UploadedImageFile, Language } from '../types';
import { uploadImages } from '../api/agriculturalService';
import { sampleBands, sampleTomatoBands } from '../data/demoFields';
import { UploadBox } from './UploadBox';
import { ImagePreview } from './ImagePreview';
import { ErrorMessage } from './ErrorMessage';
import { CameraCaptureModal } from './CameraCaptureModal';
import { CropSelector } from './CropSelector';
import { Sparkles, Trash2, Camera, CheckCircle2, Sprout, ArrowRight } from 'lucide-react';

interface UploadPageProps {
  uploadedImages: UploadedImageFile[];
  onImagesChange: (images: UploadedImageFile[]) => void;
  selectedCrop?: string;
  onCropChange?: (crop: string) => void;
  onProceedToFusion: () => void;
  language?: Language;
  t: (key: string) => string;
}

export const UploadPage: React.FC<UploadPageProps> = ({
  uploadedImages,
  onImagesChange,
  selectedCrop = 'Tomato',
  onCropChange,
  onProceedToFusion,
  language = 'en',
  t
}) => {
  const [isCameraModalOpen, setIsCameraModalOpen] = useState(false);
  const [validationError, setValidationError] = useState<string | null>(null);
  const [localCrop, setLocalCrop] = useState<string>(selectedCrop || 'Tomato');

  const handleCropSelected = (crop: string) => {
    setLocalCrop(crop);
    onCropChange?.(crop);
  };

  const handleFilesSelected = async (files: File[]) => {
    try {
      const newImages = await uploadImages(files);
      onImagesChange([...uploadedImages, ...newImages]);
      setValidationError(null);
    } catch (e) {
      console.error('Error uploading images', e);
    }
  };

  const handleRemove = (id: string) => {
    onImagesChange(uploadedImages.filter(img => img.id !== id));
  };

  const handleLoadTomatoSample = () => {
    onImagesChange(sampleTomatoBands);
    handleCropSelected('Tomato');
    setValidationError(null);
  };

  const handleLoadWheatSample = () => {
    onImagesChange(sampleBands);
    handleCropSelected('Wheat');
    setValidationError(null);
  };

  const handleValidateAndStart = () => {
    if (uploadedImages.length === 0) {
      setValidationError(t('missingBandsWarningDesc'));
      return;
    }

    setValidationError(null);
    onProceedToFusion();
  };

  // Real Camera Photo Handler
  const handlePhotoCaptured = async (file: File) => {
    try {
      const newImages = await uploadImages([file]);
      onImagesChange([...uploadedImages, ...newImages]);
      setValidationError(null);
    } catch (e) {
      console.error('Error handling captured camera photo', e);
    }
  };

  return (
    <div className="max-w-4xl mx-auto space-y-8 pb-16">
      {/* Title & Subtitle */}
      <div className="text-center space-y-2">
        <h2 className="text-3xl sm:text-4xl font-black text-gray-900">
          {t('uploadHeading')}
        </h2>
        <p className="text-base text-gray-600 max-w-xl mx-auto">
          {t('uploadSubtitle')}
        </p>
      </div>

      {/* UploadBox Modular Component with real camera opener */}
      <UploadBox
        onFilesSelected={handleFilesSelected}
        onCameraCapture={() => setIsCameraModalOpen(true)}
        isCapturing={isCameraModalOpen}
        t={t}
      />

      {/* Real In-App Live Viewfinder & Mobile Camera Modal */}
      <CameraCaptureModal
        isOpen={isCameraModalOpen}
        onClose={() => setIsCameraModalOpen(false)}
        onPhotoCaptured={handlePhotoCaptured}
        t={t}
      />

      {/* Preset Dataset Choices (Tomato mulched bed & Wheat) */}
      <div className="space-y-3">
        <h3 className="text-sm font-bold text-gray-700 uppercase tracking-wider flex items-center gap-2">
          <span>⚡</span>
          <span>Quick 1-Click Test Datasets:</span>
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {/* Card 1: Real Tomato Field (From User Images) */}
          <div className="bg-gradient-to-br from-emerald-50 via-white to-green-50 rounded-2xl p-5 border-2 border-emerald-300 shadow-farmer flex flex-col justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="p-3 bg-emerald-100 text-emerald-800 rounded-2xl text-2xl shadow-xs flex-shrink-0">
                🍅
              </span>
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-emerald-200/80 text-emerald-900 rounded-full text-[11px] font-black uppercase mb-1">
                  <span>★</span> 4 Field Photos Ready
                </div>
                <h4 className="font-black text-gray-900 text-base">Tomato Mulch Bed Field</h4>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  {t('tomatoFieldDesc')}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLoadTomatoSample}
              className="w-full py-3 px-4 bg-emerald-700 hover:bg-emerald-800 text-white text-sm font-black rounded-xl shadow-sm transition flex items-center justify-center gap-2"
            >
              <span>Load 4 Tomato Photos</span>
              <CheckCircle2 className="w-4 h-4" />
            </button>
          </div>

          {/* Card 2: Wheat Field Multispectral */}
          <div className="bg-gradient-to-br from-amber-50 via-white to-orange-50 rounded-2xl p-5 border-2 border-amber-200 shadow-farmer flex flex-col justify-between gap-4">
            <div className="flex items-start gap-3">
              <span className="p-3 bg-amber-100 text-amber-800 rounded-2xl text-2xl shadow-xs flex-shrink-0">
                🌾
              </span>
              <div>
                <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 bg-amber-200/80 text-amber-900 rounded-full text-[11px] font-black uppercase mb-1">
                  <span>★</span> 4 Calibrated Bands
                </div>
                <h4 className="font-black text-gray-900 text-base">Wheat Farm Multispectral</h4>
                <p className="text-xs text-gray-600 mt-1 leading-relaxed">
                  {t('wheatFieldDesc')}
                </p>
              </div>
            </div>

            <button
              type="button"
              onClick={handleLoadWheatSample}
              className="w-full py-3 px-4 bg-amber-700 hover:bg-amber-800 text-white text-sm font-black rounded-xl shadow-sm transition flex items-center justify-center gap-2"
            >
              <span>Load Wheat Bands</span>
              <CheckCircle2 className="w-4 h-4" />
            </button>
          </div>
        </div>
      </div>

      {/* Validation Feedback with ErrorMessage Component */}
      {validationError && (
        <ErrorMessage
          title={t('missingBandsWarningTitle')}
          message={validationError}
          primaryActionText={t('btnUsePreset')}
          onPrimaryAction={handleLoadTomatoSample}
        />
      )}

      {/* Crop Type Selection - Shown after pictures are uploaded or selected */}
      {uploadedImages.length > 0 && (
        <CropSelector
          selectedCrop={localCrop}
          onSelectCrop={handleCropSelected}
          language={language}
          t={t}
        />
      )}

      {/* Uploaded Images List with ImagePreview Component */}
      {uploadedImages.length > 0 && (
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h3 className="text-lg font-bold text-gray-900 flex items-center gap-2">
              <span>{t('uploadedImagesHeader')}</span>
              <span className="px-2.5 py-0.5 rounded-full bg-agri-100 text-agri-800 text-xs font-black">
                {uploadedImages.length}
              </span>
            </h3>
            <button
              type="button"
              onClick={() => onImagesChange([])}
              className="text-xs text-rose-600 font-bold hover:underline"
            >
              Clear All
            </button>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            {uploadedImages.map(img => (
              <ImagePreview
                key={img.id}
                image={img}
                onRemove={handleRemove}
                t={t}
              />
            ))}
          </div>

          {/* Primary Action Button to Proceed */}
          <div className="pt-6 flex flex-col items-center justify-center gap-3">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 text-emerald-900 text-xs font-black border border-emerald-300">
              <Sprout className="w-4 h-4 text-emerald-700" />
              <span>Target Crop: <strong>{localCrop}</strong> ({uploadedImages.length} image bands loaded)</span>
            </div>

            <button
              type="button"
              onClick={handleValidateAndStart}
              className="w-full sm:w-auto px-10 py-5 rounded-2xl bg-agri-600 hover:bg-agri-700 text-white font-extrabold text-lg sm:text-xl shadow-farmer-lg hover:shadow-xl transition-all flex items-center justify-center gap-3"
            >
              <Sparkles className="w-6 h-6" />
              <span>{t('btnStartAnalysis')}</span>
              <ArrowRight className="w-6 h-6" />
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
