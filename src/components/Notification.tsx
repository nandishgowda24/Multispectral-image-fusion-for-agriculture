import React from 'react';
import { UserNotification } from '../types';
import { AlertTriangle, CheckCircle, Info } from 'lucide-react';

interface NotificationProps {
  notification: UserNotification;
  onDismiss?: (id: string) => void;
  t: (key: string) => string;
}

export const Notification: React.FC<NotificationProps> = ({
  notification,
  onDismiss,
  t
}) => {
  return (
    <div
      className={`p-3 rounded-2xl my-1 transition-colors flex items-start gap-3 ${
        notification.read ? 'bg-white opacity-80' : 'bg-agri-50/70 border border-agri-100'
      }`}
    >
      <div className="p-2 rounded-xl bg-white shadow-xs flex-shrink-0">
        {notification.type === 'warning' ? (
          <AlertTriangle className="w-4 h-4 text-amber-600" />
        ) : notification.type === 'success' ? (
          <CheckCircle className="w-4 h-4 text-emerald-600" />
        ) : (
          <Info className="w-4 h-4 text-blue-600" />
        )}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center justify-between">
          <h5 className="text-xs font-bold text-gray-800 truncate">{t(notification.titleKey)}</h5>
          <span className="text-[10px] text-gray-400 ml-2 whitespace-nowrap">{notification.time}</span>
        </div>
        <p className="text-xs text-gray-600 mt-0.5">{t(notification.descKey)}</p>
      </div>
    </div>
  );
};
