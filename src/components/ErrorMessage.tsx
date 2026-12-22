import React from 'react';
import { AlertCircle } from 'lucide-react';

interface ErrorMessageProps {
  title: string;
  message: string;
  primaryActionText?: string;
  onPrimaryAction?: () => void;
  secondaryActionText?: string;
  onSecondaryAction?: () => void;
}

export const ErrorMessage: React.FC<ErrorMessageProps> = ({
  title,
  message,
  primaryActionText,
  onPrimaryAction,
  secondaryActionText,
  onSecondaryAction
}) => {
  return (
    <div className="bg-rose-50 border-2 border-rose-300 rounded-3xl p-6 flex items-start gap-4 animate-in fade-in">
      <div className="p-2.5 bg-rose-100 text-rose-700 rounded-2xl flex-shrink-0">
        <AlertCircle className="w-6 h-6" />
      </div>
      <div className="flex-1">
        <h4 className="font-black text-rose-900 text-lg">{title}</h4>
        <p className="text-sm text-rose-700 mt-1 leading-relaxed">{message}</p>
        
        {(primaryActionText || secondaryActionText) && (
          <div className="mt-4 flex flex-wrap gap-3">
            {primaryActionText && onPrimaryAction && (
              <button
                type="button"
                onClick={onPrimaryAction}
                className="px-5 py-2.5 bg-rose-600 hover:bg-rose-700 text-white rounded-xl text-xs font-bold transition shadow-sm"
              >
                {primaryActionText}
              </button>
            )}
            {secondaryActionText && onSecondaryAction && (
              <button
                type="button"
                onClick={onSecondaryAction}
                className="px-5 py-2.5 bg-white border-2 border-rose-300 hover:bg-rose-100 text-rose-800 rounded-xl text-xs font-bold transition"
              >
                {secondaryActionText}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
