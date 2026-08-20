import React, { useState } from 'react';
import { PRODUCTS_DATA, COMPANY_INFO } from '../data';
import { Language } from '../types';
import { 
  X, 
  ShieldCheck, 
  Droplets, 
  Sparkles, 
  CheckCircle2, 
  Truck, 
  Award, 
  Flame, 
  ExternalLink,
  ShoppingCart,
  Layers,
  Activity
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ZeynoShowcaseModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onOrderZeyno?: (packSize: string) => void;
}

export const ZeynoShowcaseModal: React.FC<ZeynoShowcaseModalProps> = ({
  isOpen,
  onClose,
  language,
  onOrderZeyno,
}) => {
  if (!isOpen) return null;
  const isUrdu = language === 'ur';
  const zeyno = PRODUCTS_DATA[0]; // ZEYNO product

  const [selectedPack, setSelectedPack] = useState<'500ml' | '1.5L' | '19L'>('500ml');
  const [orderQuantity, setOrderQuantity] = useState(2);
  const [orderSuccess, setOrderSuccess] = useState(false);

  const packDetails = {
    '500ml': { name: '500ml Personal Handy (24 Bottles / Carton)', price: 840, tag: 'Bestseller in Peshawar' },
    '1.5L': { name: '1.5L Family Hydration (12 Bottles / Carton)', price: 720, tag: 'Daily Dining Pack' },
    '19L': { name: '19L Heavy-Duty Dispenser Bottle', price: 280, tag: 'Refill Service' },
  };

  const handleOrder = () => {
    setOrderSuccess(true);
    try {
      confetti({
        particleCount: 70,
        spread: 60,
        origin: { y: 0.7 },
      });
    } catch {}

    const text = encodeURIComponent(
      `Hello Cuss Fusion Pvt Ltd!\n` +
      `I want to order ZEYNO Pure Mineral Water:\n` +
      `• Pack: ${packDetails[selectedPack].name}\n` +
      `• Quantity: ${orderQuantity} Units\n` +
      `• Total Amount: Rs. ${orderQuantity * packDetails[selectedPack].price}\n` +
      `Please confirm delivery to my location in Peshawar!`
    );

    setTimeout(() => {
      window.open(`https://wa.me/923009876543?text=${text}`, '_blank');
    }, 900);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="bg-slate-950 rounded-[2.5rem] w-full max-w-3xl border border-sky-500/30 shadow-2xl overflow-hidden text-slate-200 max-h-[90vh] flex flex-col"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-sky-950 via-slate-900 to-sky-950 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-500/20 border border-sky-500/30 flex items-center justify-center text-sky-300">
              <Droplets className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold font-display text-white">
                  ZEYNO™ Pure Mineral Water
                </h3>
                <span className="text-[10px] bg-sky-500/20 text-sky-300 font-bold px-2 py-0.5 rounded-full border border-sky-500/30">
                  Reference: Active Market Leader
                </span>
              </div>
              <p className="text-xs text-sky-300/80">
                Purity You Can Trust • 100% Alpine Mountain Spring Mineral Infusion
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

        {/* Scrollable Body */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto">
          {/* Visual Showcase Matching Reference Image 3 */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 bg-slate-900/60 rounded-3xl p-6 border border-slate-800 items-center">
            {/* 3D Bottle Pair Rendering */}
            <div className="md:col-span-5 flex items-center justify-center gap-4 py-4 bg-slate-950/80 rounded-2xl border border-slate-800/80 relative overflow-hidden">
              <div className="absolute inset-0 bg-sky-500/5 blur-xl pointer-events-none" />

              {/* 500ml Bottle from Reference 3 */}
              <div className="flex flex-col items-center">
                <div className="relative w-20 h-44 flex items-center justify-center">
                  {/* Cap */}
                  <div className="absolute top-0 w-6 h-3 bg-sky-400 rounded-t-sm shadow"></div>
                  {/* Body with diamond ridges */}
                  <div className="w-16 h-40 bg-gradient-to-b from-sky-400/20 via-white/10 to-sky-500/30 rounded-2xl border border-sky-400/40 backdrop-blur-xs flex flex-col items-center justify-center shadow-lg relative overflow-hidden">
                    {/* Water Level */}
                    <div className="absolute bottom-0 w-full h-[90%] bg-sky-400/10 pointer-events-none" />
                    {/* Diamond Rib lines */}
                    <div className="w-full h-1 bg-white/20 my-1" />
                    {/* ZEYNO Brand Label */}
                    <div className="w-14 py-2 px-1 rounded bg-[#004e89] border border-sky-300 text-center shadow-md z-10">
                      <span className="text-[9px] font-black text-white tracking-widest font-display">ZEYNO</span>
                      <span className="text-[6px] text-sky-200 block">PURE WATER</span>
                    </div>
                    <div className="w-full h-1 bg-white/20 my-1" />
                  </div>
                </div>
                <span className="text-[10px] font-bold text-sky-400 mt-2">500ml Handy</span>
              </div>

              {/* 1.5L Bottle from Reference 3 */}
              <div className="flex flex-col items-center">
                <div className="relative w-24 h-56 flex items-center justify-center">
                  {/* Cap */}
                  <div className="absolute top-0 w-8 h-4 bg-sky-400 rounded-t-sm shadow"></div>
                  {/* Body */}
                  <div className="w-20 h-52 bg-gradient-to-b from-sky-400/20 via-white/10 to-sky-500/30 rounded-2xl border border-sky-400/40 backdrop-blur-xs flex flex-col items-center justify-center shadow-lg relative overflow-hidden">
                    <div className="absolute bottom-0 w-full h-[90%] bg-sky-400/10 pointer-events-none" />
                    <div className="w-full h-1 bg-white/20 my-1" />
                    <div className="w-full h-1 bg-white/20 my-1" />
                    {/* ZEYNO Brand Label */}
                    <div className="w-16 py-3 px-1 rounded bg-[#004e89] border border-sky-300 text-center shadow-md z-10">
                      <span className="text-[11px] font-black text-white tracking-widest font-display">ZEYNO</span>
                      <span className="text-[7px] text-sky-200 block">MINERAL WATER</span>
                      <span className="text-[6px] text-yellow-300 block font-mono">1.5 LTR</span>
                    </div>
                    <div className="w-full h-1 bg-white/20 my-1" />
                  </div>
                </div>
                <span className="text-[10px] font-bold text-sky-400 mt-2">1.5L Family</span>
              </div>
            </div>

            {/* Description & Peshawar Market Status */}
            <div className="md:col-span-7 space-y-3">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                <Flame className="w-3.5 h-3.5 text-amber-400" />
                <span>#1 Rapidly Expanding Mineral Water in Peshawar</span>
              </div>

              <h4 className="text-xl font-black text-white font-display">
                {isUrdu ? 'زینو منرل واٹر - پشاور کی اولین ترجیح' : 'ZEYNO: Alpine Purity for Active Lifestyles'}
              </h4>

              <p className="text-xs text-slate-300 leading-relaxed">
                {isUrdu 
                  ? 'زینو کَس فیوژن پرائیویٹ لمیٹڈ کا سب سے مقبول برانڈ ہے۔ پشاور، حیات آباد اور خیبر پختونخوا کے اہم ترین ریسٹورنٹس، ہوٹلوں اور گھرانوں میں اس کا کرسٹل کلئیر ذائقہ اور متوازن منرلز روزانہ ہزاروں افراد کو تروتازہ رکھتے ہیں۔'
                  : 'ZEYNO is CUSS FUSION’s flagship consumer brand, celebrated across Peshawar and Khyber Pakhtunkhwa for its crisp, velvet mineral taste and pristine geological purity. Packaged in signature diamond-embossed bottles with leakproof tamper-evident seals.'}
              </p>

              <div className="grid grid-cols-2 gap-2 pt-2 text-xs">
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block font-mono">Total Dissolved Solids</span>
                  <span className="text-sm font-bold text-sky-400">140 - 155 ppm</span>
                </div>
                <div className="p-2.5 rounded-xl bg-slate-950 border border-slate-800">
                  <span className="text-[10px] text-slate-400 block font-mono">Optimal pH Balance</span>
                  <span className="text-sm font-bold text-emerald-400">7.6 pH (Neutral Alkaline)</span>
                </div>
              </div>
            </div>
          </div>

          {/* Mineral Chemistry & Lab Profile */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider flex items-center gap-1.5">
              <Activity className="w-4 h-4 text-sky-400" />
              <span>{isUrdu ? 'معدنیات کا تفصیلی تناسب (فی لیٹر):' : 'Certified Mineral Composition (per Litre):'}</span>
            </h5>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">
              {zeyno.mineralProfile.map((m, i) => (
                <div key={i} className="p-3 rounded-xl bg-slate-900/50 border border-slate-800 text-center">
                  <span className="text-[10px] text-slate-400 font-mono block truncate">{m.mineral}</span>
                  <span className="text-sm font-black text-white font-display block">{m.amount}</span>
                  <span className="text-[9px] text-sky-400 block mt-0.5 line-clamp-1">{m.benefit}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Pack Selection & Quick Order Form */}
          <div className="p-5 bg-slate-900/80 rounded-3xl border border-slate-800 space-y-4">
            <h5 className="text-xs font-bold text-white uppercase tracking-wider">
              {isUrdu ? 'بوتل پیک منتخب کریں اور فوری آرڈر دیں:' : 'Select Size & Order Fresh Factory Batch:'}
            </h5>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {(['500ml', '1.5L', '19L'] as const).map((size) => (
                <button
                  key={size}
                  onClick={() => setSelectedPack(size)}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                    selectedPack === size
                      ? 'border-sky-400 bg-sky-500/15 text-white'
                      : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <span className="text-[9px] text-sky-300 font-bold block">{packDetails[size].tag}</span>
                  <span className="text-xs font-bold text-white block mt-0.5">{packDetails[size].name}</span>
                  <span className="text-sm font-black text-white font-display block mt-1">
                    Rs. {packDetails[size].price} <span className="text-[10px] font-normal text-slate-400">/ unit</span>
                  </span>
                </button>
              ))}
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-2">
              <div className="flex items-center gap-3 w-full sm:w-auto">
                <span className="text-xs text-slate-300 font-medium">Quantity:</span>
                <div className="flex items-center gap-2 bg-slate-950 rounded-xl border border-slate-800 p-1">
                  <button 
                    onClick={() => setOrderQuantity(Math.max(1, orderQuantity - 1))}
                    className="w-7 h-7 rounded-lg bg-slate-800 text-white font-bold hover:bg-slate-700 flex items-center justify-center cursor-pointer"
                  >
                    -
                  </button>
                  <span className="w-8 text-center font-bold text-xs">{orderQuantity}</span>
                  <button 
                    onClick={() => setOrderQuantity(orderQuantity + 1)}
                    className="w-7 h-7 rounded-lg bg-slate-800 text-white font-bold hover:bg-slate-700 flex items-center justify-center cursor-pointer"
                  >
                    +
                  </button>
                </div>
                <span className="text-xs text-slate-400 font-mono">
                  Total: <strong className="text-white">Rs. {orderQuantity * packDetails[selectedPack].price}</strong>
                </span>
              </div>

              <button
                onClick={handleOrder}
                className="w-full sm:w-auto px-6 py-3 rounded-xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-sky-950/50 transition-all cursor-pointer"
              >
                <ShoppingCart className="w-4 h-4" />
                <span>{isUrdu ? 'واٹس ایپ پر آرڈر بک کریں' : 'Book Fast Delivery via WhatsApp'}</span>
              </button>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-900/60 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <span>Official Distribution across Peshawar, Hayatabad, Ring Road & Khyber District.</span>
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
