import React from 'react';
import { Language } from '../types';
import { 
  X, 
  Eye, 
  Sun, 
  Moon, 
  Type, 
  WifiOff, 
  Check, 
  Sliders, 
  Sparkles,
  Zap
} from 'lucide-react';

interface AccessibilityModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  fontScale: 'sm' | 'md' | 'lg' | 'xl';
  setFontScale: (scale: 'sm' | 'md' | 'lg' | 'xl') => void;
  isHighContrast: boolean;
  setIsHighContrast: (val: boolean) => void;
  isDataSaver: boolean;
  setIsDataSaver: (val: boolean) => void;
}

export const AccessibilityModal: React.FC<AccessibilityModalProps> = ({
  isOpen,
  onClose,
  language,
  isDarkMode,
  setIsDarkMode,
  fontScale,
  setFontScale,
  isHighContrast,
  setIsHighContrast,
  isDataSaver,
  setIsDataSaver,
}) => {
  if (!isOpen) return null;
  const isUrdu = language === 'ur';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-150">
      <div className="bg-slate-950 rounded-[2.5rem] w-full max-w-lg border border-slate-800 shadow-2xl overflow-hidden text-slate-200">
        {/* Header */}
        <div className="p-6 bg-slate-900/60 border-b border-slate-800 flex items-center justify-between backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold font-display text-white">
                {isUrdu ? 'رسائی اور ڈسپلے ترتیبات' : 'Accessibility & Display Hub'}
              </h3>
              <p className="text-xs text-slate-400">
                WCAG 2.1 AA Compliant • Low-Bandwidth Optimizations
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Options Body */}
        <div className="p-6 space-y-6">
          {/* 1. Font Size Scaling */}
          <div className="space-y-2">
            <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Type className="w-4 h-4 text-sky-400" />
              <span>{isUrdu ? 'فونٹ سائز (متن کا سائز):' : 'Text Scaling & Legibility:'}</span>
            </label>
            <div className="grid grid-cols-4 gap-2">
              {[
                { id: 'sm', label: 'Compact', preview: 'A-' },
                { id: 'md', label: 'Normal', preview: 'A' },
                { id: 'lg', label: 'Large', preview: 'A+' },
                { id: 'xl', label: 'Extra', preview: 'A++' },
              ].map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setFontScale(item.id as any)}
                  className={`py-2 px-1 rounded-xl border text-center transition-all cursor-pointer ${
                    fontScale === item.id
                      ? 'border-sky-500 bg-sky-500/10 text-sky-400 font-bold'
                      : 'border-slate-800 bg-slate-900/40 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <p className="text-sm font-bold text-white">{item.preview}</p>
                  <p className="text-[10px] text-slate-400 mt-0.5">{item.label}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Theme & Dark Mode */}
          <div className="bg-slate-900/40 rounded-2xl p-4 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400">
                {isDarkMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
              </div>
              <div>
                <p className="text-xs font-bold text-white">
                  {isUrdu ? 'نائٹ موڈ (ڈارک موڈ)' : 'Dark Mode / Eye Comfort'}
                </p>
                <p className="text-[11px] text-slate-400">
                  {isDarkMode ? 'Night Mode Active' : 'Day Mode Active'}
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
                isDarkMode
                  ? 'bg-yellow-500 text-slate-950 border-yellow-400'
                  : 'bg-slate-800 text-slate-300 border-slate-700'
              }`}
            >
              {isDarkMode ? 'Dark On' : 'Light On'}
            </button>
          </div>

          {/* 3. High Contrast Mode */}
          <div className="bg-slate-900/40 rounded-2xl p-4 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
                <Eye className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">
                  {isUrdu ? 'ہائی کنٹراسٹ موڈ' : 'Enhanced Visual Contrast'}
                </p>
                <p className="text-[11px] text-slate-400">
                  Improves readability for visual impairments
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsHighContrast(!isHighContrast)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
                isHighContrast
                  ? 'bg-sky-600 text-white border-sky-500'
                  : 'bg-slate-800 text-slate-300 border-slate-700'
              }`}
            >
              {isHighContrast ? 'Enabled' : 'Default'}
            </button>
          </div>

          {/* 4. Low-Bandwidth Data Saver Mode */}
          <div className="bg-slate-900/40 rounded-2xl p-4 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center text-emerald-400">
                <WifiOff className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">
                  {isUrdu ? 'ڈیٹا سیور (کم انٹرنیٹ اسپیڈ موڈ)' : 'Low-Bandwidth Data Saver'}
                </p>
                <p className="text-[11px] text-slate-400">
                  Optimized for 2G/3G & rapid loading in remote areas
                </p>
              </div>
            </div>

            <button
              onClick={() => setIsDataSaver(!isDataSaver)}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
                isDataSaver
                  ? 'bg-emerald-600 text-white border-emerald-500'
                  : 'bg-slate-800 text-slate-300 border-slate-700'
              }`}
            >
              {isDataSaver ? 'Active' : 'Off'}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-900/60 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white transition-colors cursor-pointer"
          >
            Apply Settings
          </button>
        </div>
      </div>
    </div>
  );
};
