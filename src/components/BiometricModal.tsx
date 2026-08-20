import React, { useState } from 'react';
import { Language, UserProfile } from '../types';
import { 
  X, 
  Fingerprint, 
  ScanFace, 
  ShieldCheck, 
  KeyRound, 
  CloudCheck, 
  CheckCircle2, 
  Lock, 
  Sparkles, 
  RefreshCw,
  UserCheck
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface BiometricModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  user: UserProfile;
  setUser: React.Dispatch<React.SetStateAction<UserProfile>>;
}

export const BiometricModal: React.FC<BiometricModalProps> = ({
  isOpen,
  onClose,
  language,
  user,
  setUser,
}) => {
  if (!isOpen) return null;
  const isUrdu = language === 'ur';

  const [authMode, setAuthMode] = useState<'fingerprint' | 'face'>('fingerprint');
  const [isScanning, setIsScanning] = useState(false);
  const [scanSuccess, setScanSuccess] = useState(false);
  const [pinCode, setPinCode] = useState('');
  const [pinMode, setPinMode] = useState(false);

  const handleStartScan = () => {
    setIsScanning(true);
    setScanSuccess(false);

    setTimeout(() => {
      setIsScanning(false);
      setScanSuccess(true);
      setUser((prev) => ({
        ...prev,
        isBiometricEnabled: true,
        biometricType: authMode,
        lastSyncedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      }));

      try {
        confetti({
          particleCount: 40,
          spread: 60,
          origin: { y: 0.7 },
        });
      } catch {}
    }, 1800);
  };

  const handleToggleCloudSync = () => {
    setUser((prev) => ({
      ...prev,
      cloudSyncEnabled: !prev.cloudSyncEnabled,
      lastSyncedAt: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
    }));
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-150">
      <div className="bg-slate-950 rounded-[2.5rem] w-full max-w-lg border border-slate-800 shadow-2xl overflow-hidden text-slate-200">
        {/* Header */}
        <div className="p-6 bg-slate-900/60 border-b border-slate-800 flex items-center justify-between backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-base sm:text-lg font-bold font-display text-white">
                {isUrdu ? 'بایومیٹرک سیکیورٹی لاگ ان' : 'Secure Biometric Portal'}
              </h3>
              <p className="text-xs text-slate-400">
                CUSS FUSION Account Protection • End-to-End Encrypted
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

        {/* Modal Body */}
        <div className="p-6 space-y-6">
          {/* User Status Card */}
          <div className="bg-slate-900/40 rounded-2xl p-4 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/20 border border-sky-500/30 text-sky-400 font-bold flex items-center justify-center text-sm shadow-sm">
                {user.name.split(' ').map((n) => n[0]).join('')}
              </div>
              <div>
                <h4 className="text-sm font-bold text-white flex items-center gap-1.5">
                  {user.name}
                  {user.isBiometricEnabled && (
                    <span className="text-[10px] bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-bold px-2 py-0.5 rounded-full">
                      Secured
                    </span>
                  )}
                </h4>
                <p className="text-xs text-slate-400">{user.area}, Peshawar</p>
              </div>
            </div>

            <span className="text-[11px] font-mono text-sky-400 font-bold">
              ID: CF-USR-491
            </span>
          </div>

          {/* Scanner Interactive Graphic */}
          <div className="text-center py-4 space-y-4">
            <div className="inline-flex p-1 rounded-2xl bg-slate-900 border border-slate-800">
              <button
                type="button"
                onClick={() => setAuthMode('fingerprint')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  authMode === 'fingerprint'
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <Fingerprint className="w-3.5 h-3.5" />
                <span>Touch ID</span>
              </button>
              <button
                type="button"
                onClick={() => setAuthMode('face')}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                  authMode === 'face'
                    ? 'bg-sky-600 text-white shadow-sm'
                    : 'text-slate-400 hover:text-white'
                }`}
              >
                <ScanFace className="w-3.5 h-3.5" />
                <span>Face ID</span>
              </button>
            </div>

            {/* Scanner Visual Container */}
            <div className="relative w-32 h-32 mx-auto flex items-center justify-center">
              <div className={`absolute inset-0 rounded-full border-2 transition-all ${
                isScanning
                  ? 'border-sky-400 animate-ping opacity-75'
                  : scanSuccess
                  ? 'border-emerald-500 bg-emerald-500/10'
                  : 'border-slate-800'
              }`} />

              <button
                onClick={handleStartScan}
                disabled={isScanning}
                className={`relative w-28 h-28 rounded-full flex flex-col items-center justify-center transition-all cursor-pointer shadow-lg ${
                  scanSuccess
                    ? 'bg-emerald-600 text-white shadow-emerald-950'
                    : isScanning
                    ? 'bg-sky-600 text-white animate-pulse'
                    : 'bg-slate-900 border border-slate-800 text-sky-400 hover:border-sky-500 hover:scale-105'
                }`}
                id="biometric-trigger-button"
              >
                {scanSuccess ? (
                  <CheckCircle2 className="w-10 h-10 animate-in zoom-in" />
                ) : authMode === 'fingerprint' ? (
                  <Fingerprint className={`w-10 h-10 ${isScanning ? 'animate-pulse' : ''}`} />
                ) : (
                  <ScanFace className={`w-10 h-10 ${isScanning ? 'animate-pulse' : ''}`} />
                )}
                <span className="text-[10px] font-bold mt-1">
                  {scanSuccess ? 'Verified' : isScanning ? 'Authenticating...' : 'Tap to Scan'}
                </span>
              </button>
            </div>

            <p className="text-xs text-slate-400">
              {isUrdu
                ? 'فوری بایومیٹرک تصدیق کے لیے بٹن پر ٹیپ کریں اور اپنے اکاؤنٹ کو محفوظ بنائیں'
                : 'Supports FIDO2, WebAuthn & Hardware Biometrics for instant account protection.'}
            </p>
          </div>

          {/* Cloud Sync Status */}
          <div className="bg-slate-900/40 rounded-2xl p-4 border border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <div className="w-8 h-8 rounded-xl bg-sky-500/10 border border-sky-500/20 text-sky-400 flex items-center justify-center">
                <CloudCheck className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-bold text-white">Mobile Cloud Sync</p>
                <p className="text-[11px] text-slate-500">
                  {user.cloudSyncEnabled ? `Synced at ${user.lastSyncedAt}` : 'Sync Disabled'}
                </p>
              </div>
            </div>

            <button
              onClick={handleToggleCloudSync}
              className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-colors cursor-pointer border ${
                user.cloudSyncEnabled
                  ? 'bg-emerald-950/80 text-emerald-300 border-emerald-800'
                  : 'bg-slate-800 text-slate-300 border-slate-700'
              }`}
            >
              {user.cloudSyncEnabled ? 'Active' : 'Enable'}
            </button>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-900/60 border-t border-slate-800 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white transition-colors cursor-pointer"
          >
            Close & Save
          </button>
        </div>
      </div>
    </div>
  );
};
