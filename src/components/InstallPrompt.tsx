import React, { useState, useEffect } from 'react';
import { Share, PlusSquare, X } from 'lucide-react';

export const InstallPrompt: React.FC = () => {
  const [showPrompt, setShowPrompt] = useState(false);

  useEffect(() => {
    // Detect if device is iOS
    const isIOS = /iPad|iPhone|iPod/.test(navigator.userAgent) && !(window as any).MSStream;
    // Detect if already in standalone mode (installed)
    const isStandalone = (window.navigator as any).standalone === true;

    // Show prompt if on iOS and not installed
    if (isIOS && !isStandalone) {
      setShowPrompt(true);
    }
  }, []);

  if (!showPrompt) return null;

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-slate-900/95 text-white p-4 shadow-2xl z-50 backdrop-blur-sm border-t border-slate-700 animate-in slide-in-from-bottom-full duration-500 no-print">
      <div className="max-w-xl mx-auto relative pr-8">
        <button 
          onClick={() => setShowPrompt(false)}
          className="absolute -top-2 -right-2 p-2 text-slate-400 hover:text-white"
        >
          <X size={20} />
        </button>
        
        <div className="flex items-start gap-4">
          <div className="bg-blue-600 p-3 rounded-xl shrink-0">
             <PlusSquare size={24} />
          </div>
          <div>
            <h3 className="font-bold text-lg mb-1">Install App</h3>
            <p className="text-sm text-slate-300 mb-3 leading-relaxed">
              To use this offline and full-screen on your iPad:
            </p>
            <ol className="text-sm space-y-2 text-slate-200 font-medium">
              <li className="flex items-center gap-2">
                <span className="bg-slate-800 w-5 h-5 rounded-full flex items-center justify-center text-xs">1</span>
                Tap the <Share size={16} className="mx-1 text-blue-400" /> Share button in your browser toolbar.
              </li>
              <li className="flex items-center gap-2">
                <span className="bg-slate-800 w-5 h-5 rounded-full flex items-center justify-center text-xs">2</span>
                Scroll down and select <strong>"Add to Home Screen"</strong>.
              </li>
            </ol>
          </div>
        </div>
      </div>
    </div>
  );
};