import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Language } from '../types';
import { 
  X, 
  Sparkles, 
  Copy, 
  Check, 
  TrendingUp, 
  DollarSign, 
  ShoppingBag, 
  Share2, 
  ExternalLink,
  Users
} from 'lucide-react';

interface MarketerDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const MarketerDashboardModal: React.FC<MarketerDashboardModalProps> = ({
  isOpen,
  onClose,
  language,
}) => {
  const { user, profile } = useAuth();
  const [copied, setCopied] = useState(false);

  if (!isOpen || !user) return null;

  const marketerId = profile?.referralCode || `CF-AFF-${user.uid.slice(0, 5).toUpperCase()}`;
  const referralLink = `${window.location.origin}/?ref=${marketerId}&utm_source=creator_${marketerId}&utm_medium=affiliate`;

  const handleCopyLink = () => {
    navigator.clipboard.writeText(referralLink);
    setCopied(true);
    setTimeout(() => setCopied(false), 3000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-6 sm:p-8 text-white max-h-[90vh] overflow-y-auto flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
              <Sparkles className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold font-display">Creator & Affiliate Marketing Hub</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 uppercase">
                  Active Partner
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Creator: <strong className="text-white">{profile?.fullName}</strong> • Commission Tier: 10% on Net Order Value
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Unique Link Box */}
        <div className="p-5 rounded-2xl bg-slate-950/80 border border-slate-800 space-y-3 mb-6">
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-1.5">
              <Share2 className="w-3.5 h-3.5 text-emerald-400" />
              <span>Your Unique Tracked Affiliate Referral Link:</span>
            </label>
            <span className="text-[10px] font-mono text-emerald-400 font-bold">ID: {marketerId}</span>
          </div>

          <div className="flex items-center gap-2">
            <input
              type="text"
              readOnly
              value={referralLink}
              className="flex-1 px-3.5 py-2.5 bg-slate-900 border border-slate-800 rounded-xl text-xs font-mono text-emerald-300 focus:outline-none select-all"
            />
            <button
              onClick={handleCopyLink}
              className="px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-1.5 transition-colors cursor-pointer shrink-0 shadow-sm"
            >
              {copied ? <Check className="w-4 h-4" /> : <Copy className="w-4 h-4" />}
              <span>{copied ? 'Copied Link!' : 'Copy Link'}</span>
            </button>
          </div>
          <p className="text-[11px] text-slate-400">
            Share this link on your TikTok bios, Instagram stories, YouTube descriptions, or WhatsApp groups. Any water orders placed within 30 days will be attributed to your commission wallet.
          </p>
        </div>

        {/* Affiliate KPI Stats */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Referred Visits</span>
            <span className="text-xl font-bold text-white font-mono">148</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Orders Generated</span>
            <span className="text-xl font-bold text-sky-400 font-mono">12</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Commission Earned</span>
            <span className="text-xl font-bold text-emerald-400 font-mono">Rs. 4,850</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Payout Status</span>
            <span className="text-xs font-bold text-emerald-400 block mt-1">Automatic Bi-Weekly</span>
          </div>
        </div>

        {/* Commission Terms & Structure */}
        <div className="p-4 rounded-2xl bg-slate-950/40 border border-slate-800 space-y-2 text-xs text-slate-400">
          <h5 className="font-bold text-slate-200 uppercase tracking-wider text-[11px]">Commission & Payout Policy:</h5>
          <ul className="space-y-1 list-disc list-inside">
            <li>10% flat commission on all retail and recurring subscription orders of ZEYNO & ELORA.</li>
            <li>5% commission on wholesale bulk orders generated through your promotional code.</li>
            <li>Earnings are credited directly to your registered JazzCash, EasyPaisa, or Bank Account on the 1st and 15th of every month.</li>
          </ul>
        </div>
      </div>
    </div>
  );
};
