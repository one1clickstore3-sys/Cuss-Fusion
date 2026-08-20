import React from 'react';
import { Language } from '../types';
import { LogoBrand } from './LogoBrand';
import { 
  Droplets, 
  Sparkles, 
  ShieldCheck, 
  MapPin, 
  ArrowRight, 
  Zap, 
  Award, 
  Clock, 
  CheckCircle2,
  BellRing
} from 'lucide-react';

interface HeroProps {
  language: Language;
  onOrderZeyno: () => void;
  onJoinEloraWaitlist: () => void;
  onOpenTracker: () => void;
  onOpenBranding?: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  language,
  onOrderZeyno,
  onJoinEloraWaitlist,
  onOpenTracker,
  onOpenBranding,
}) => {
  const isUrdu = language === 'ur';

  return (
    <section className="relative overflow-hidden pt-8 pb-14 lg:pt-12 lg:pb-20 bg-slate-950 text-slate-200">
      {/* Sleek Ambient Lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[900px] h-[380px] bg-gradient-to-r from-sky-500/10 via-yellow-500/5 to-sky-500/10 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute top-20 right-10 w-80 h-80 bg-sky-500/5 blur-3xl rounded-full pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-stretch">
          {/* Left Column: Sleek Headline & Value Proposition */}
          <div className="lg:col-span-7 flex flex-col justify-center space-y-6">
            <div className="space-y-3">
              {/* Sleek Upcoming Launch Pill */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="inline-block px-3 py-1 rounded-full bg-yellow-500/10 border border-yellow-500/20 text-yellow-400 text-[10px] font-bold uppercase tracking-widest">
                  {isUrdu ? 'عنقریب لانچ: ایلورا' : 'Upcoming Launch: ELORA'}
                </span>
                <span className="inline-block px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-400 text-[10px] font-bold uppercase tracking-widest font-mono">
                  REG NO: 0293431
                </span>
                <button
                  onClick={onOpenBranding}
                  className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[10px] font-bold uppercase tracking-widest cursor-pointer hover:bg-emerald-500/20 transition-colors"
                >
                  <Sparkles className="w-3 h-3 text-yellow-300" />
                  <span>{isUrdu ? 'پرائیویٹ برانڈنگ سروس' : 'We Bottle Your Brand'}</span>
                </button>
              </div>

              {/* Sleek Display Headline */}
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-[1.1] font-display">
                {isUrdu ? (
                  <span className="font-urdu leading-relaxed">
                    خالص ترین ہائیڈریشن۔ <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-sky-200 to-yellow-400">
                      ایلورا اور زینو کے سنگ۔
                    </span>
                  </span>
                ) : (
                  <>
                    Pure Hydration. <br />
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-sky-200 to-yellow-400">
                      Defined by Elora & Zeyno.
                    </span>
                  </>
                )}
              </h1>
            </div>

            {/* Sleek Description */}
            <p className="text-slate-400 text-base sm:text-lg leading-relaxed max-w-xl">
              {isUrdu ? (
                <span className="font-urdu leading-loose">
                  پشاور کے قدرتی چشموں سے سیدھا آپ کی دہلیز تک۔ <span className="text-sky-400 font-semibold">زینو (ZEYNO)</span> کی پشاور بھر میں مقبولیت کے بعد، کَس فیوژن پرائیویٹ لمیٹڈ پیش کر رہا ہے پریمیم الکلائن <span className="text-yellow-400 font-semibold italic">ایلورا (ELORA)</span> اور کاروباری اداروں کے لیے کسٹم پرائیویٹ لیبلنگ۔
                </span>
              ) : (
                <>
                  From our certified Peshawar cleanroom to your doorstep. After the tremendous success of <span className="text-sky-400 font-semibold">ZEYNO</span>, CUSS FUSION PVT LTD introduces <span className="text-yellow-400 font-semibold italic">ELORA</span> along with turnkey private label bottling for your business.
                </>
              )}
            </p>

            {/* Sleek Action Buttons */}
            <div className="flex flex-wrap gap-4 pt-2">
              <button
                onClick={onJoinEloraWaitlist}
                className="px-7 py-3.5 sm:px-8 sm:py-4 bg-yellow-500 hover:bg-yellow-400 text-slate-950 rounded-2xl font-black shadow-xl shadow-yellow-950/40 transition-all flex items-center justify-center gap-2 text-sm sm:text-base cursor-pointer group"
                id="hero-reserve-elora-btn"
              >
                <Sparkles className="w-4 h-4 text-slate-950 group-hover:scale-110 transition-transform" />
                <span>{isUrdu ? 'ایلورا VIP ارلی ریزرویشن' : 'Reserve ELORA VIP'}</span>
              </button>

              <button
                onClick={onOrderZeyno}
                className="px-7 py-3.5 sm:px-8 sm:py-4 bg-sky-600 hover:bg-sky-500 text-white rounded-2xl font-bold shadow-xl shadow-sky-900/40 transition-all flex items-center justify-center gap-2 text-sm sm:text-base cursor-pointer"
                id="hero-order-zeyno-sleek-btn"
              >
                <Droplets className="w-4 h-4 text-sky-200" />
                <span>{isUrdu ? 'زینو منرل واٹر آرڈر کریں' : 'Order ZEYNO Now'}</span>
              </button>

              <button
                onClick={onOpenBranding}
                className="px-6 py-3.5 sm:px-7 sm:py-4 bg-slate-900/80 hover:bg-slate-800 text-slate-200 hover:text-white rounded-2xl font-semibold border border-slate-700 transition-all flex items-center justify-center gap-2 text-sm sm:text-base cursor-pointer"
                id="hero-custom-branding-btn"
              >
                <span>{isUrdu ? 'کسٹم برانڈنگ سروس' : 'Custom Branding'}</span>
              </button>
            </div>

            {/* Sleek 3-Column Metrics Grid */}
            <div className="grid grid-cols-3 gap-6 pt-8 border-t border-slate-800/80 max-w-xl">
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-white font-display">99.9%</p>
                <p className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold mt-1">Purity Rating</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-white font-display">Peshawar</p>
                <p className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold mt-1">Source Origin</p>
              </div>
              <div>
                <p className="text-2xl sm:text-3xl font-bold text-white font-display">12+</p>
                <p className="text-[11px] text-slate-400 uppercase tracking-wider font-semibold mt-1">Minerals Infused</p>
              </div>
            </div>
          </div>

          {/* Right Column: Sleek Interactive Tracker & Notifications Display */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* Top Card: Subscription Tracker Component */}
            <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-[2rem] backdrop-blur-sm relative overflow-hidden shadow-2xl">
              {/* Live Ping Indicator */}
              <div className="absolute top-0 right-0 p-5">
                <span className="flex h-2.5 w-2.5 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-sky-500"></span>
                </span>
              </div>

              <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest mb-4">
                {isUrdu ? 'سبسکرپشن ٹریکر' : 'Subscription Tracker'}
              </h3>

              <div className="flex justify-between items-end mb-5">
                <div>
                  <p className="text-xs text-slate-400">Active Plan</p>
                  <p className="text-xl font-bold text-white font-display">Family Purity Monthly</p>
                </div>
                <p className="text-sky-400 font-mono text-sm font-bold bg-sky-500/10 px-2 py-0.5 rounded border border-sky-500/20">
                  Z-402-B
                </p>
              </div>

              {/* Progress Bar */}
              <div className="space-y-2">
                <div className="flex justify-between text-xs mb-1">
                  <span className="text-slate-400">Next Shipment: Oct 28</span>
                  <span className="text-sky-400 font-bold">75% En Route</span>
                </div>
                <div className="h-2 w-full bg-slate-800 rounded-full overflow-hidden">
                  <div className="h-full bg-gradient-to-r from-sky-500 to-sky-300 w-[75%] rounded-full"></div>
                </div>
              </div>

              {/* Upcoming Elora Sample Included Badge */}
              <div className="mt-5 p-3.5 bg-slate-950/60 rounded-xl border border-slate-800/80 flex items-center justify-between">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-lg bg-yellow-500/10 flex items-center justify-center text-yellow-400 shrink-0">
                    <Sparkles className="w-4 h-4 text-yellow-400" />
                  </div>
                  <span className="text-xs text-slate-300 font-medium">
                    {isUrdu ? 'اگلی شپمنٹ میں ایلورا فری سیمپل شامل ہے' : 'Upcoming ELORA Sample Included'}
                  </span>
                </div>
                <button
                  onClick={onOpenTracker}
                  className="text-[11px] text-sky-400 font-bold hover:text-sky-300 cursor-pointer underline-offset-2 hover:underline"
                >
                  Track
                </button>
              </div>
            </div>

            {/* Bottom Card: Sleek Live Notifications Panel */}
            <div className="bg-slate-900/40 border border-slate-800 p-6 rounded-[2rem] backdrop-blur-sm flex-1 shadow-2xl flex flex-col justify-between">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xs font-bold text-slate-400 uppercase tracking-widest">
                  {isUrdu ? 'اطلاعات' : 'Notifications'}
                </h3>
                <span className="text-[10px] font-mono font-bold text-sky-400 bg-sky-500/10 px-2 py-0.5 rounded">
                  2 NEW
                </span>
              </div>

              <div className="space-y-3">
                {/* Notification 1 */}
                <div className="flex gap-4 p-3.5 rounded-2xl bg-slate-800/40 border border-slate-700/40 hover:border-sky-500/40 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-sky-500/20 flex items-center justify-center text-sky-400 shrink-0">
                    <CheckCircle2 className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-sm font-bold text-white">Order Confirmed</p>
                    <p className="text-xs text-slate-400">Batch #881 ZEYNO dispatch successful to Hayatabad.</p>
                  </div>
                </div>

                {/* Notification 2 */}
                <div className="flex gap-4 p-3.5 rounded-2xl bg-slate-800/30 border border-slate-700/30 hover:border-yellow-500/40 transition-colors">
                  <div className="w-10 h-10 rounded-xl bg-yellow-500/20 flex items-center justify-center text-yellow-400 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div className="space-y-0.5">
                    <p className="text-sm font-bold text-white">ELORA Preview</p>
                    <p className="text-xs text-slate-400">The new pH 8.8+ bio-balance lab results are certified.</p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-400">
                <span className="flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400"></span>
                  Peshawar Cloud Stream Active
                </span>
                <button
                  onClick={onOpenTracker}
                  className="text-sky-400 hover:text-white font-semibold transition-colors cursor-pointer"
                >
                  View Full Dispatch
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

