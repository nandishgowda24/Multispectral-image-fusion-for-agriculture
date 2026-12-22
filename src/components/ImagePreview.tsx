import React from 'react';
import { UploadedImageFile } from '../types';
import { Trash2, Check, AlertCircle, Loader2 } from 'lucide-react';

interface ImagePreviewProps {
  image: UploadedImageFile;
  onRemove: (id: string) => void;
  t: (key: string) => string;
}

export const ImagePreview: React.FC<ImagePreviewProps> = ({
  image,
  onRemove,
  t
}) => {
  return (
    <div className="bg-white rounded-2xl p-3.5 border-2 border-gray-100 hover:border-agri-200 shadow-sm flex items-center justify-between gap-3 transition">
      <div className="flex items-center gap-3 min-w-0">
        <img
          src={image.previewUrl}
          alt={image.name}
          className="w-14 h-14 rounded-xl object-cover border border-gray-200 flex-shrink-0"
        />
        <div className="min-w-0">
          <p className="text-sm font-bold text-gray-800 truncate">{image.name}</p>
          <div className="flex items-center gap-2 mt-1">
            <span className="px-2 py-0.5 bg-emerald-100 text-emerald-800 rounded-md text-[11px] font-black uppercase">
              {image.band} Band
            </span>
            <span className="text-[11px] text-gray-400">
              {(image.size / 1024 / 1024).toFixed(1)} MB
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-2 flex-shrink-0">
        <span className="hidden sm:inline-flex items-center gap-1 text-xs font-bold text-emerald-600">
          <Check className="w-3.5 h-3.5" /> {t('statusUploaded')}
        </span>
        <button
          onClick={() => onRemove(image.id)}
          className="p-2 text-gray-400 hover:text-rose-600 hover:bg-rose-50 rounded-xl transition"
          title={t('btnRemove')}
          aria-label={`Remove ${image.name}`}
        >
          <Trash2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
