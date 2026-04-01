import React from 'react';
import { useAppStore } from '../store/appStore';
import { CheckCircle, AlertCircle, Info, X } from 'lucide-react';

const Toast: React.FC = () => {
  const { showToast, toastMessage, toastType } = useAppStore();

  if (!showToast) return null;

  const getIcon = () => {
    switch (toastType) {
      case 'success':
        return <CheckCircle size={20} className="text-green-400" />;
      case 'error':
        return <AlertCircle size={20} className="text-red-400" />;
      case 'info':
        return <Info size={20} className="text-blue-400" />;
    }
  };

  const getBgColor = () => {
    switch (toastType) {
      case 'success':
        return 'bg-green-900 bg-opacity-20 border-green-700';
      case 'error':
        return 'bg-red-900 bg-opacity-20 border-red-700';
      case 'info':
        return 'bg-blue-900 bg-opacity-20 border-blue-700';
    }
  };

  return (
    <div className={`fixed top-6 right-6 px-4 py-3 rounded-lg border ${getBgColor()} flex items-center gap-3 text-white text-sm animate-slide-up z-50`}>
      {getIcon()}
      <span>{toastMessage}</span>
    </div>
  );
};

export default Toast;
