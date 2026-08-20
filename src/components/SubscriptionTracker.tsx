import React, { useState } from 'react';
import { Language, SubscriptionPlan } from '../types';
import { INITIAL_SUBSCRIPTIONS, PESHAWAR_AREAS } from '../data';
import { 
  CalendarCheck, 
  Sparkles, 
  Check, 
  Truck, 
  Clock, 
  ShieldCheck, 
  MapPin, 
  PauseCircle, 
  PlayCircle, 
  PlusCircle, 
  CheckCircle2, 
  Calendar,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface SubscriptionTrackerProps {
  language: Language;
  onOpenShipmentTracker: () => void;
}

export const SubscriptionTracker: React.FC<SubscriptionTrackerProps> = ({
  language,
  onOpenShipmentTracker,
}) => {
  const isUrdu = language === 'ur';

  const [selectedPlanId, setSelectedPlanId] = useState<string>('sub-family');
  const [selectedArea, setSelectedArea] = useState<string>(PESHAWAR_AREAS[0]);
  const [deliveryFrequency, setDeliveryFrequency] = useState<'weekly' | 'bi-weekly' | 'monthly'>('weekly');
  const [isSubscribed, setIsSubscribed] = useState<boolean>(true);
  const [isPaused, setIsPaused] = useState<boolean>(false);
  const [subscriptionSuccessMessage, setSubscriptionSuccessMessage] = useState<string | null>(null);

  // Delivery Calendar Mock Schedule
  const [calendarDeliveries, setCalendarDeliveries] = useState([
    { id: 1, date: 'Aug 22, 2026', day: 'Saturday', status: 'Scheduled', bottles: '4 x 19L Refills', active: true },
    { id: 2, date: 'Aug 29, 2026', day: 'Saturday', status: 'Scheduled', bottles: '4 x 19L Refills', active: true },
    { id: 3, date: 'Sep 05, 2026', day: 'Saturday', status: 'Scheduled', bottles: '4 x 19L Refills', active: true },
    { id: 4, date: 'Sep 12, 2026', day: 'Saturday', status: 'Scheduled', bottles: '4 x 19L Refills', active: true },
  ]);

  const activePlan = INITIAL_SUBSCRIPTIONS.find((p) => p.id === selectedPlanId) || INITIAL_SUBSCRIPTIONS[0];

  const handleToggleDelivery = (id: number) => {
    setCalendarDeliveries((prev) =>
      prev.map((d) => (d.id === id ? { ...d, active: !d.active } : d))
    );
  };

  const handleSaveSubscription = () => {
    setIsSubscribed(true);
    setIsPaused(false);
    setSubscriptionSuccessMessage(
      isUrdu 
        ? 'آپ کا ماہانہ منرل واٹر ڈلیوری پلان کامیابی سے ایکٹیویٹ ہو گیا ہے!' 
        : 'Your Cuss Fusion Monthly Delivery Plan has been updated & synced to cloud!'
    );
    try {
      confetti({
        particleCount: 50,
        spread: 70,
        origin: { y: 0.7 },
      });
    } catch {}
    setTimeout(() => setSubscriptionSuccessMessage(null), 5000);
  };

  return (
    <section id="subscription-section" className="py-16 lg:py-24 bg-slate-950 transition-colors border-t border-slate-800/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-sky-500/10 text-sky-400 border border-sky-500/20 mb-3">
            <CalendarCheck className="w-3.5 h-3.5" />
            <span>{isUrdu ? 'ماہانہ ڈلیوری اور سبسکرپشن ٹریکر' : 'Smart Monthly Hydration Subscription'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-display">
            {isUrdu ? (
              <span className="font-urdu leading-relaxed">
                کبھی پانی ختم نہ ہونے پائے • خودکار ماہانہ ڈلیوری مینیجر
              </span>
            ) : (
              <>
                Never Run Out of Pure Water in Peshawar
              </>
            )}
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-400">
            {isUrdu ? (
              <span className="font-urdu leading-loose">
                ہر ہفتے یا مہینے تازہ ترین زینو منرل واٹر حاصل کریں، ڈلیوری کی تاریخیں تبدیل کریں، 
                یا چھٹیوں کے دوران ایک کلک سے سروس روکیں۔
              </span>
            ) : (
              <>
                Seamless automatic replenishment straight from our Hayatabad factory. 
                Pause anytime, modify bottle count, or track scheduled van drops with real-time notifications.
              </>
            )}
          </p>
        </div>

        {/* Success Alert Banner */}
        {subscriptionSuccessMessage && (
          <div className="max-w-2xl mx-auto mb-8 bg-emerald-950/80 border border-emerald-500/40 rounded-2xl p-4 flex items-center gap-3 text-emerald-200 text-sm font-semibold animate-in fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>{subscriptionSuccessMessage}</span>
          </div>
        )}

        {/* Subscription Interactive Dashboard */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Plan Selection & Frequency Settings */}
          <div className="lg:col-span-7 space-y-6">
            {/* Plan Cards */}
            <div className="space-y-3">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                {isUrdu ? '1. اپنا سبسکرپشن پلان منتخب کریں:' : '1. Choose Your Replenishment Plan:'}
              </label>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {INITIAL_SUBSCRIPTIONS.map((plan) => (
                  <button
                    key={plan.id}
                    onClick={() => setSelectedPlanId(plan.id)}
                    className={`p-4 rounded-2xl text-left border transition-all cursor-pointer flex flex-col justify-between ${
                      selectedPlanId === plan.id
                        ? 'border-sky-500 bg-sky-500/10 text-white shadow-md'
                        : 'border-slate-800 bg-slate-900/40 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div>
                      <div className="flex items-center justify-between mb-1">
                        <span className="text-[10px] font-bold bg-sky-600 text-white px-2 py-0.5 rounded-md">
                          Save {plan.savingsPercent}%
                        </span>
                        {plan.freeDispenser && (
                          <span className="text-[9px] font-bold text-emerald-400">
                            + Free Dispenser
                          </span>
                        )}
                      </div>
                      <h4 className="text-sm font-bold mt-1 text-white font-display">
                        {isUrdu ? plan.urduTitle : plan.title}
                      </h4>
                      <p className="text-[11px] text-slate-400 mt-1 line-clamp-2">
                        {isUrdu ? plan.urduRecommendedFor : plan.recommendedFor}
                      </p>
                    </div>

                    <div className="mt-4 pt-2 border-t border-slate-800 flex items-baseline justify-between">
                      <span className="text-xs text-slate-500">Monthly</span>
                      <span className="text-base font-bold text-sky-400">Rs. {plan.monthlyPrice}</span>
                    </div>
                  </button>
                ))}
              </div>
            </div>

            {/* Delivery Area in Peshawar */}
            <div className="bg-slate-900/40 rounded-[2rem] p-6 border border-slate-800 space-y-3 backdrop-blur-sm">
              <label className="block text-xs font-bold text-slate-300 uppercase tracking-wider">
                {isUrdu ? '2. پشاور میں ڈلیوری ایریا منتخب کریں:' : '2. Select Your Peshawar Delivery Zone:'}
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <div className="relative">
                  <MapPin className="w-4 h-4 text-sky-400 absolute left-3 top-3" />
                  <select
                    value={selectedArea}
                    onChange={(e) => setSelectedArea(e.target.value)}
                    className="w-full pl-9 pr-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs font-semibold text-white focus:outline-none focus:border-sky-500"
                  >
                    {PESHAWAR_AREAS.map((area) => (
                      <option key={area} value={area}>
                        {area}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-xs text-slate-400">
                    Express Van Route: <strong className="text-emerald-400">Daily 09:00 AM - 06:00 PM</strong>
                  </span>
                </div>
              </div>
            </div>

            {/* Delivery Frequency & Pause Switcher */}
            <div className="bg-slate-900/40 rounded-[2rem] p-6 border border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 backdrop-blur-sm">
              <div>
                <h5 className="text-xs font-bold text-white uppercase tracking-wider">
                  Subscription Status
                </h5>
                <p className="text-xs text-slate-400">
                  {isPaused ? 'Currently Paused (No charges)' : 'Active • Recurring Doorstep Delivery'}
                </p>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  type="button"
                  onClick={() => setIsPaused(!isPaused)}
                  className={`flex-1 sm:flex-none px-4 py-2.5 rounded-xl text-xs font-bold flex items-center justify-center gap-1.5 transition-colors cursor-pointer border ${
                    isPaused
                      ? 'bg-emerald-950/80 text-emerald-300 border-emerald-700'
                      : 'bg-yellow-500/10 text-yellow-300 border-yellow-500/30'
                  }`}
                >
                  {isPaused ? <PlayCircle className="w-3.5 h-3.5" /> : <PauseCircle className="w-3.5 h-3.5" />}
                  <span>{isPaused ? 'Resume Plan' : 'Pause Temporarily'}</span>
                </button>

                <button
                  type="button"
                  onClick={handleSaveSubscription}
                  className="flex-1 sm:flex-none px-5 py-2.5 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white transition-colors cursor-pointer shadow-sm"
                  id="save-subscription-btn"
                >
                  {isUrdu ? 'ترمیم محفوظ کریں' : 'Save & Sync Plan'}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Upcoming Delivery Calendar & Live Replenishment Tracker */}
          <div className="lg:col-span-5 bg-slate-900/40 rounded-[2rem] p-6 sm:p-7 border border-slate-800 shadow-2xl space-y-5 backdrop-blur-sm">
            <div className="flex items-center justify-between border-b border-slate-800 pb-4">
              <div className="flex items-center gap-2">
                <Calendar className="w-5 h-5 text-sky-400" />
                <h3 className="text-base font-bold text-white font-display">
                  {isUrdu ? 'آئندہ ڈلیوری شیڈول' : 'Upcoming Scheduled Drops'}
                </h3>
              </div>
              <span className="text-[11px] font-mono bg-sky-500/10 border border-sky-500/20 text-sky-400 px-2.5 py-0.5 rounded-full font-bold">
                Peshawar Hub #01
              </span>
            </div>

            {/* List of upcoming deliveries with toggleable skip/active state */}
            <div className="space-y-2.5">
              {calendarDeliveries.map((drop) => (
                <div
                  key={drop.id}
                  className={`p-3.5 rounded-2xl border transition-all flex items-center justify-between ${
                    drop.active
                      ? 'bg-slate-950/60 border-slate-800 text-white'
                      : 'bg-slate-950/30 border-slate-900 opacity-50'
                  }`}
                >
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2">
                      <span className="text-xs font-bold text-white">{drop.date}</span>
                      <span className="text-[10px] text-slate-500">({drop.day})</span>
                    </div>
                    <p className="text-[11px] text-slate-400 font-medium">{drop.bottles}</p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => handleToggleDelivery(drop.id)}
                      className={`text-[10px] font-bold px-2.5 py-1 rounded-lg transition-colors cursor-pointer border ${
                        drop.active
                          ? 'bg-slate-800 text-slate-300 border-slate-700 hover:bg-red-950/50 hover:text-red-400 hover:border-red-800'
                          : 'bg-emerald-950/80 text-emerald-300 border-emerald-800'
                      }`}
                    >
                      {drop.active ? 'Skip Date' : 'Activate'}
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Quick Live Tracking Jump */}
            <div className="bg-slate-950/80 p-5 rounded-2xl border border-slate-800 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold text-sky-400 flex items-center gap-1.5">
                  <Truck className="w-4 h-4 text-sky-400" />
                  Active Dispatch En Route
                </span>
                <span className="text-[10px] bg-emerald-500 text-slate-950 font-bold px-2 py-0.5 rounded-full">
                  LIVE
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Driver Muhammad Tariq Khan is arriving at <strong className="text-white">{selectedArea}</strong> by 03:30 PM.
              </p>
              <button
                onClick={onOpenShipmentTracker}
                className="w-full mt-2 py-2.5 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white transition-colors flex items-center justify-center gap-1.5 cursor-pointer shadow-md shadow-sky-950"
                id="open-live-shipment-modal-btn"
              >
                <span>{isUrdu ? 'ڈلیوری لائیو میپ پر دیکھیں' : 'View Real-Time Delivery Tracker'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
