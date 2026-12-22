import React, { useRef, useState } from 'react';
import { UploadCloud, Camera, Image as ImageIcon } from 'lucide-react';

interface UploadBoxProps {
  onFilesSelected: (files: File[]) => void;
  onCameraCapture: () => void;
  isCapturing?: boolean;
  t: (key: string) => string;
}

export const UploadBox: React.FC<UploadBoxProps> = ({
  onFilesSelected,
  onCameraCapture,
  isCapturing = false,
  t
}) => {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = () => {
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    if (e.dataTransfer.files && e.dataTransfer.files.length > 0) {
      onFilesSelected(Array.from(e.dataTransfer.files));
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      onFilesSelected(Array.from(e.target.files));
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`relative border-3 border-dashed rounded-3xl p-8 sm:p-12 text-center transition-all bg-white shadow-farmer ${
        isDragging
          ? 'border-agri-600 bg-agri-50 scale-[1.01]'
          : 'border-green-200 hover:border-agri-400'
      }`}
    >
      <input
        ref={fileInputRef}
        type="file"
        multiple
        accept=".jpg,.jpeg,.png,.tif,.tiff,.webp,image/*"
        onChange={handleFileChange}
        className="hidden"
      />

      <div className="max-w-md mx-auto flex flex-col items-center">
        <div className="w-20 h-20 rounded-3xl bg-agri-100 text-agri-700 flex items-center justify-center mb-5 shadow-inner">
          <UploadCloud className="w-10 h-10" />
        </div>

        <h3 className="text-2xl font-black text-gray-800">
          {t('uploadBoxTitle')}
        </h3>
        <p className="text-sm text-gray-500 mt-1 mb-6">
          {t('uploadBoxHint')}
        </p>

        {/* Big Large Farmer Buttons */}
        <div className="flex flex-wrap items-center justify-center gap-3 w-full">
          <button
            type="button"
            onClick={() => fileInputRef.current?.click()}
            className="px-6 py-3.5 rounded-2xl bg-agri-600 hover:bg-agri-700 text-white font-bold text-base shadow-md transition-all flex items-center gap-2"
          >
            <ImageIcon className="w-5 h-5" />
            <span>{t('btnChooseImages')}</span>
          </button>

          <button
            type="button"
            onClick={onCameraCapture}
            disabled={isCapturing}
            className="px-6 py-3.5 rounded-2xl bg-white hover:bg-gray-50 border-2 border-gray-200 text-gray-700 font-bold text-base transition-all flex items-center gap-2"
          >
            <Camera className="w-5 h-5 text-agri-600" />
            <span>{isCapturing ? 'Scanning...' : t('btnCaptureImage')}</span>
          </button>
        </div>

        <div className="mt-5 text-xs text-gray-400">
          {t('supportedFormats')}
        </div>
      </div>
    </div>
  );
};
