import React, { useState } from 'react';
import { PRODUCTS_DATA, COMPANY_INFO } from '../data';
import { Language } from '../types';
import { 
  X, 
  Sparkles, 
  Crown, 
  ShieldCheck, 
  Droplets, 
  Calendar, 
  Send, 
  CheckCircle2, 
  Flame, 
  Star, 
  Award,
  Zap,
  Clock
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface EloraShowcaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const EloraShowcaseModal: React.FC<EloraShowcaseModalProps> = ({
  isOpen,
  onClose,
  language,
}) => {
  if (!isOpen) return null;
  const isUrdu = language === 'ur';
  const elora = PRODUCTS_DATA[1]; // ELORA product

  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Peshawar');
  const [allocation, setAllocation] = useState<'5 Cartons (VIP Starter)' | '10 Cartons (Executive Reserve)' | '25+ Cartons (Commercial Exclusive)'>('5 Cartons (VIP Starter)');
  const [isReserved, setIsReserved] = useState(false);

  const handleReserve = (e: React.FormEvent) => {
    e.preventDefault();
    setIsReserved(true);
    try {
      confetti({
        particleCount: 100,
        spread: 80,
        origin: { y: 0.6 },
      });
    } catch {}

    const text = encodeURIComponent(
      `Hello Cuss Fusion Pvt Ltd!\n` +
      `I want to pre-reserve ELORA Luxury Mineral Water (Launch Priority):\n` +
      `• Name: ${name}\n` +
      `• Phone: ${phone}\n` +
      `• City: ${city}\n` +
      `• Reserved Tier: ${allocation}\n` +
      `Please register me for VIP Inaugural Batch #01 allocation!`
    );

    setTimeout(() => {
      window.open(`https://wa.me/923009876543?text=${text}`, '_blank');
    }, 1000);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="bg-slate-950 rounded-[2.5rem] w-full max-w-3xl border border-yellow-500/40 shadow-2xl overflow-hidden text-slate-200 max-h-[90vh] flex flex-col"
        role="dialog"
        aria-modal="true"
      >
        {/* Header with Luxury Gold & Royal Blue Theme */}
        <div className="p-6 bg-gradient-to-r from-[#07132a] via-[#0d2146] to-[#07132a] border-b border-yellow-500/30 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-yellow-500/20 border border-yellow-500/40 flex items-center justify-center text-yellow-400">
              <Crown className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold font-display text-white">
                  ELORA™ Premium Mineral Water
                </h3>
                <span className="text-[10px] bg-yellow-500/20 text-yellow-300 font-bold px-2 py-0.5 rounded-full border border-yellow-500/40">
                  Upcoming Launch • Q2 2026
                </span>
              </div>
              <p className="text-xs text-yellow-300/80 font-serif italic">
                The Essence of Purity • Alkaline Infusion pH 8.8+
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto">
          {/* Reference Image 4 Bottle Arched Visual Card */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-gradient-to-br from-slate-900/90 to-blue-950/40 rounded-3xl p-6 border border-yellow-500/20 items-center">
            {/* 3D Bottle Design matching Ref 4 Arched Label */}
            <div className="md:col-span-5 flex flex-col items-center justify-center py-6 bg-slate-950/80 rounded-2xl border border-slate-800 relative overflow-hidden shadow-inner">
              <div className="absolute inset-0 bg-yellow-500/5 blur-2xl pointer-events-none" />

              {/* Luxury Contoured Bottle */}
              <div className="relative w-28 h-64 flex items-center justify-center">
                {/* Gold Cap */}
                <div className="absolute top-0 w-8 h-4 bg-gradient-to-r from-amber-300 via-yellow-400 to-amber-600 rounded-t-sm shadow-md"></div>
                
                {/* Tapered Bottle Body */}
                <div className="w-24 h-60 bg-gradient-to-b from-sky-200/20 via-white/10 to-blue-600/30 rounded-3xl border border-yellow-500/30 backdrop-blur-xs flex flex-col items-center justify-center shadow-2xl relative overflow-hidden">
                  <div className="absolute bottom-0 w-full h-[92%] bg-sky-400/10 pointer-events-none" />
                  
                  {/* Arched Royal Blue & Gold Label from Reference Image 4 */}
                  <div className="w-20 py-4 px-1 rounded-2xl bg-gradient-to-b from-[#0a2558] via-[#051636] to-[#0a2558] border-2 border-yellow-400/80 text-center shadow-xl z-10 flex flex-col items-center">
                    <div className="w-4 h-4 rounded-full bg-yellow-500/20 flex items-center justify-center mb-1">
                      <Sparkles className="w-2.5 h-2.5 text-yellow-300" />
                    </div>
                    <span className="text-[13px] font-black text-white tracking-widest font-display">ELORA</span>
                    <div className="w-12 h-[1px] bg-gradient-to-r from-transparent via-yellow-400 to-transparent my-0.5" />
                    <span className="text-[6px] text-yellow-300/90 font-serif italic block">THE ESSENCE OF PURITY</span>
                    <span className="text-[5px] text-slate-300 font-mono tracking-tighter mt-1 block">ALKALINE 8.8+</span>
                  </div>
                </div>
              </div>

              <div className="mt-3 text-center">
                <span className="text-[10px] font-bold text-yellow-400 font-mono uppercase">
                  Contoured Arched Silhouette
                </span>
              </div>
            </div>

            {/* Product Narrative & Breakthrough Technology */}
            <div className="md:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-yellow-500/10 text-yellow-400 border border-yellow-500/30">
                <Star className="w-3.5 h-3.5 fill-yellow-400" />
                <span>Next-Generation Bio-Hydration Reserve</span>
              </div>

              <h4 className="text-xl font-black text-white font-display">
                {isUrdu ? 'ایلورا: الٹرا پریمیم الکلائن منرل واٹر' : 'ELORA: The Future of Cellular Hydration'}
              </h4>

              <p className="text-xs text-slate-300 leading-relaxed">
                {isUrdu 
                  ? 'کَس فیوژن پرائیویٹ لمیٹڈ کی دوسری انقلابی پروڈکٹ جو جلد لانچ ہو رہی ہے۔ ایلورا جسم میں تیزابیت کم کرنے، توانائی بحال کرنے اور فوری ہائیڈریشن کے لیے قدرتی الکلائن پی ایچ 8.8+ اور مائیکرو کلسٹر ٹیکنالوجی سے لیس ہے۔'
                  : 'Engineered as the pinnacle of wellness hydration by CUSS FUSION PVT LTD. ELORA combines deep artesian purity with an enhanced alkaline profile (pH 8.8+), bio-available magnesium, and antioxidant micro-clustering.'}
              </p>

              <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
                <div className="p-2.5 rounded-xl bg-slate-950 border border-yellow-500/20">
                  <span className="text-[10px] text-slate-400 block font-mono">Alkaline Level</span>
                  <span className="text-sm font-bold text-yellow-400">pH 8.8+ (High Alkaline)</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950 border border-yellow-500/20">
                  <span className="text-[10px] text-slate-400 block font-mono">Electrolyte Index</span>
                  <span className="text-sm font-bold text-sky-400">Micro-Clustered Ionic</span>
                </div>
              </div>
            </div>
          </div>

          {/* Key Advantages */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
            <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-1">
              <div className="w-7 h-7 rounded-lg bg-sky-500/10 text-sky-400 flex items-center justify-center mb-2">
                <Zap className="w-4 h-4" />
              </div>
              <h5 className="font-bold text-white">Faster Cellular Absorption</h5>
              <p className="text-[11px] text-slate-400">Micro-structured water clusters penetrate cells 2x quicker.</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-1">
              <div className="w-7 h-7 rounded-lg bg-yellow-500/10 text-yellow-400 flex items-center justify-center mb-2">
                <Crown className="w-4 h-4" />
              </div>
              <h5 className="font-bold text-white">Arched Velvet Packaging</h5>
              <p className="text-[11px] text-slate-400">Tailored for luxury dining, VIP events & executive suites.</p>
            </div>

            <div className="p-4 rounded-2xl bg-slate-900/50 border border-slate-800 space-y-1">
              <div className="w-7 h-7 rounded-lg bg-emerald-500/10 text-emerald-400 flex items-center justify-center mb-2">
                <ShieldCheck className="w-4 h-4" />
              </div>
              <h5 className="font-bold text-white">Antioxidant Defense</h5>
              <p className="text-[11px] text-slate-400">Neutralizes free radicals and balances dietary acid loads.</p>
            </div>
          </div>

          {/* VIP Pre-Reservation Form */}
          <div className="p-6 bg-gradient-to-r from-slate-900 via-blue-950/40 to-slate-900 rounded-3xl border border-yellow-500/30 space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <h5 className="text-sm font-bold text-white font-display">
                  {isUrdu ? 'وی آئی پی لانچ ریزرویشن اور ترجیحی کوٹہ' : 'Inaugural Launch VIP Priority Reservation'}
                </h5>
                <p className="text-xs text-slate-400">
                  Be first in Peshawar to receive Batch #01 with a complimentary dispenser stand.
                </p>
              </div>
              <div className="flex items-center gap-1.5 text-xs text-yellow-400 font-mono font-bold bg-yellow-500/10 px-3 py-1 rounded-xl border border-yellow-500/20">
                <Clock className="w-3.5 h-3.5" />
                <span>Q2 2026</span>
              </div>
            </div>

            {isReserved ? (
              <div className="p-4 bg-emerald-500/10 border border-emerald-500/30 rounded-2xl text-center space-y-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
                <p className="text-sm font-bold text-white">VIP Priority Registered!</p>
                <p className="text-xs text-slate-300">You will receive the first inaugural shipment notification on WhatsApp.</p>
              </div>
            ) : (
              <form onSubmit={handleReserve} className="space-y-3">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Your Name / Organization"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:border-yellow-400 focus:outline-none"
                  />
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="WhatsApp Number (03XX-XXXXXXX)"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:border-yellow-400 focus:outline-none"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="City / Area in Peshawar"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:border-yellow-400 focus:outline-none"
                  />
                  <select
                    value={allocation}
                    onChange={(e) => setAllocation(e.target.value as any)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white focus:border-yellow-400 focus:outline-none cursor-pointer"
                  >
                    <option>5 Cartons (VIP Starter)</option>
                    <option>10 Cartons (Executive Reserve)</option>
                    <option>25+ Cartons (Commercial Exclusive)</option>
                  </select>
                </div>

                <button
                  type="submit"
                  className="w-full py-3 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 hover:from-yellow-400 hover:to-amber-500 text-slate-950 font-extrabold text-xs flex items-center justify-center gap-2 shadow-lg shadow-yellow-950/40 transition-all cursor-pointer"
                >
                  <Send className="w-4 h-4" />
                  <span>Reserve VIP Allocation & Contact via WhatsApp</span>
                </button>
              </form>
            )}
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-900/60 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>Developed by CUSS FUSION PVT LTD • Reg No: {COMPANY_INFO.regNo}</span>
          <button
            onClick={onClose}
            className="px-4 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
