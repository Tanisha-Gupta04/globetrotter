import React from 'react';
import { CheckCircle2, AlertCircle, Info, X } from 'lucide-react';

export default function Toast({ toast, onClose }) {
  if (!toast || !toast.message) return null;

  const typeStyles = {
    success: 'bg-slate-900 text-white border-[#0284C7]',
    warning: 'bg-amber-500 text-white border-amber-600',
    info: 'bg-[#0284C7] text-white border-[#0369A1]',
  };

  const icons = {
    success: <CheckCircle2 className="w-5 h-5 text-[#38BDF8]" />,
    warning: <AlertCircle className="w-5 h-5 text-amber-200" />,
    info: <Info className="w-5 h-5 text-white" />,
  };

  return (
    <div className="fixed bottom-20 md:bottom-6 right-6 z-50 animate-in fade-in zoom-in-95">
      <div className={`flex items-center gap-3 px-5 py-3.5 rounded-2xl shadow-2xl border ${typeStyles[toast.type || 'success']}`}>
        {icons[toast.type || 'success']}
        <span className="font-heading font-semibold text-sm">{toast.message}</span>
        <button onClick={onClose} className="p-1 opacity-70 hover:opacity-100 transition-opacity ml-2">
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
