import React, { useState } from 'react';
import { Language } from '../types';
import { PRODUCTS_DATA } from '../data';
import { 
  HeartPulse, 
  Activity, 
  Droplets, 
  Sparkles, 
  Scale, 
  Calculator, 
  ShieldCheck, 
  Check, 
  Smile, 
  SunMedium, 
  Dumbbell
} from 'lucide-react';

interface HealthBenefitsProps {
  language: Language;
}

export const HealthBenefits: React.FC<HealthBenefitsProps> = ({ language }) => {
  const isUrdu = language === 'ur';

  // Calculator State
  const [weightKg, setWeightKg] = useState<number>(70);
  const [activityLevel, setActivityLevel] = useState<'light' | 'moderate' | 'intense'>('moderate');
  const [isSummerClimate, setIsSummerClimate] = useState<boolean>(true);

  // Daily water requirement calculation
  const calculateDailyHydration = () => {
    let baseLiters = (weightKg * 35) / 1000;
    if (activityLevel === 'moderate') baseLiters += 0.6;
    if (activityLevel === 'intense') baseLiters += 1.2;
    if (isSummerClimate) baseLiters += 0.5; // Peshawar warm weather
    return Math.max(1.8, Math.round(baseLiters * 10) / 10);
  };

  const dailyLiters = calculateDailyHydration();
  const zeynoBottles = Math.ceil(dailyLiters / 0.5);

  const zeyno = PRODUCTS_DATA[0];

  return (
    <section id="minerals-section" className="py-16 lg:py-24 bg-slate-950 border-t border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 mb-3">
            <HeartPulse className="w-3.5 h-3.5" />
            <span>{isUrdu ? 'طبی فوائد اور منرل تجزیہ' : 'Certified Mineral Science & Health'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-display">
            {isUrdu ? (
              <span className="font-urdu leading-relaxed">
                ہر گھونٹ میں قدرتی معدنیات اور جسمانی تندرستی
              </span>
            ) : (
              <>
                The Science of Pure Mineral Health
              </>
            )}
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-400">
            {isUrdu ? (
              <span className="font-urdu leading-loose">
                کَس فیوژن کا منرل واٹر جسم کے ضروری نمکیات کو متوازن رکھتا ہے، 
                خون کے دباؤ کو اعتدال میں لاتا ہے اور گردوں و ہڈیوں کو صحت مند بناتا ہے۔
              </span>
            ) : (
              <>
                Every bottle from CUSS FUSION PVT LTD preserves essential natural electrolytes 
                while purging toxic contaminants, meeting strict international WHO standards.
              </>
            )}
          </p>
        </div>

        {/* 2-Column Grid: Mineral Table & Interactive Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
          {/* Left Column: Mineral Composition Table */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-slate-900/40 rounded-[2rem] p-6 sm:p-8 border border-slate-800 shadow-2xl backdrop-blur-sm">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h3 className="text-lg font-bold text-white font-display">
                    {isUrdu ? 'زینو منرل تجزیاتی رپورٹ (PCRWR تصدیق شدہ)' : 'ZEYNO Certified Mineral Profile'}
                  </h3>
                  <p className="text-xs text-slate-400">
                    Tested per 1000 ml • Ideal Daily Physiological Balance
                  </p>
                </div>
                <span className="text-xs font-mono font-bold text-sky-400 bg-sky-500/10 border border-sky-500/20 px-3 py-1 rounded-xl">
                  TDS: 142 mg/L
                </span>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs text-slate-300">
                  <thead className="text-[11px] uppercase tracking-wider text-slate-500 border-b border-slate-800">
                    <tr>
                      <th className="py-2.5 font-bold">Essential Mineral</th>
                      <th className="py-2.5 font-bold">Concentration</th>
                      <th className="py-2.5 font-bold">Health & Wellness Impact</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800">
                    {zeyno.mineralProfile.map((m) => (
                      <tr key={m.mineral} className="hover:bg-slate-800/40 transition-colors">
                        <td className="py-3 font-semibold text-white">{m.mineral}</td>
                        <td className="py-3 font-mono font-bold text-sky-400">{m.amount}</td>
                        <td className="py-3 text-slate-400">{m.benefit}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800 flex flex-wrap items-center justify-between text-[11px] text-slate-400">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  Heavy Metals (Lead, Arsenic, Cadmium): <strong className="text-emerald-400">0.00% (Not Detected)</strong>
                </span>
                <span className="font-mono text-slate-500">PSQCA CM/L-1842 Compliant</span>
              </div>
            </div>

            {/* Health Pillars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 text-center space-y-1 backdrop-blur-sm">
                <Smile className="w-6 h-6 text-sky-400 mx-auto" />
                <h4 className="text-xs font-bold text-white">Radiant Skin</h4>
                <p className="text-[11px] text-slate-400">Bioactive silica boosts natural collagen elasticity.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 text-center space-y-1 backdrop-blur-sm">
                <Activity className="w-6 h-6 text-emerald-400 mx-auto" />
                <h4 className="text-xs font-bold text-white">Digestive Ease</h4>
                <p className="text-[11px] text-slate-400">Natural bicarbonates soothe gastric acidity.</p>
              </div>

              <div className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 text-center space-y-1 backdrop-blur-sm">
                <Dumbbell className="w-6 h-6 text-yellow-400 mx-auto" />
                <h4 className="text-xs font-bold text-white">Muscle Recovery</h4>
                <p className="text-[11px] text-slate-400">Magnesium & Potassium stave off cramps.</p>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive Daily Hydration Calculator */}
          <div className="lg:col-span-5 bg-slate-900/40 text-white rounded-[2rem] p-6 sm:p-8 shadow-2xl border border-slate-800 backdrop-blur-sm">
            <div className="flex items-center gap-2 mb-4">
              <Calculator className="w-5 h-5 text-sky-400" />
              <h3 className="text-lg font-bold font-display text-white">
                {isUrdu ? 'روزانہ پانی کی ضرورت کا کیلکولیٹر' : 'Personal Daily Hydration Calculator'}
              </h3>
            </div>

            <p className="text-xs text-slate-400 mb-6">
              {isUrdu 
                ? 'اپنے جسمانی وزن اور سرگرمی کے مطابق روزانہ درکار زینو منرل واٹر کا حساب لگائیں۔'
                : 'Calculate your exact physiological water replenishment tailored to Peshawar climate & lifestyle.'}
            </p>

            {/* Inputs */}
            <div className="space-y-4">
              {/* Body Weight Slider */}
              <div>
                <div className="flex justify-between text-xs font-semibold mb-1">
                  <span className="text-slate-300">{isUrdu ? 'جسمانی وزن (کلوگرام):' : 'Body Weight (kg):'}</span>
                  <span className="font-mono text-sky-400 font-bold">{weightKg} kg</span>
                </div>
                <input
                  type="range"
                  min="40"
                  max="130"
                  step="1"
                  value={weightKg}
                  onChange={(e) => setWeightKg(Number(e.target.value))}
                  className="w-full accent-sky-500 cursor-pointer"
                />
              </div>

              {/* Activity Level */}
              <div>
                <label className="block text-xs font-semibold mb-1.5 text-slate-300">
                  {isUrdu ? 'روزانہ کی جسمانی سرگرمی:' : 'Daily Activity Level:'}
                </label>
                <div className="grid grid-cols-3 gap-2">
                  <button
                    type="button"
                    onClick={() => setActivityLevel('light')}
                    className={`py-2 px-1 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      activityLevel === 'light'
                        ? 'bg-sky-500/20 border-sky-400 text-white'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    Light / Desk
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivityLevel('moderate')}
                    className={`py-2 px-1 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      activityLevel === 'moderate'
                        ? 'bg-sky-500/20 border-sky-400 text-white'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    Moderate Walk
                  </button>
                  <button
                    type="button"
                    onClick={() => setActivityLevel('intense')}
                    className={`py-2 px-1 rounded-xl text-xs font-semibold border transition-all cursor-pointer ${
                      activityLevel === 'intense'
                        ? 'bg-sky-500/20 border-sky-400 text-white'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    Gym / Athlete
                  </button>
                </div>
              </div>

              {/* Climate Toggle */}
              <div className="flex items-center justify-between pt-1">
                <span className="text-xs text-slate-300 flex items-center gap-1.5">
                  <SunMedium className="w-4 h-4 text-yellow-400" />
                  {isUrdu ? 'پشاور کا گرم موسم / آؤٹ ڈور' : 'Warm Climate (Peshawar Summer)'}
                </span>
                <button
                  type="button"
                  onClick={() => setIsSummerClimate(!isSummerClimate)}
                  className={`w-11 h-6 flex items-center rounded-full p-1 cursor-pointer transition-colors ${
                    isSummerClimate ? 'bg-yellow-500' : 'bg-slate-800'
                  }`}
                >
                  <div
                    className={`bg-white w-4 h-4 rounded-full shadow-md transform transition-transform ${
                      isSummerClimate ? 'translate-x-5' : 'translate-x-0'
                    }`}
                  />
                </button>
              </div>

              {/* Calculated Result Card */}
              <div className="mt-6 pt-4 border-t border-slate-800 bg-slate-950/60 rounded-2xl p-4 text-center space-y-2 border border-slate-800/80">
                <p className="text-[11px] text-sky-400 uppercase font-semibold tracking-wider">
                  {isUrdu ? 'آپ کا تجویز کردہ روزانہ ہائیڈریشن ٹارگٹ:' : 'Recommended Daily Hydration Target:'}
                </p>
                <div className="flex items-baseline justify-center gap-1">
                  <span className="text-4xl font-bold text-white font-display">{dailyLiters}</span>
                  <span className="text-sm font-medium text-slate-400">Liters / Day</span>
                </div>
                <div className="flex items-center justify-center gap-2 text-xs text-yellow-400 font-semibold pt-1">
                  <Droplets className="w-4 h-4 text-sky-400" />
                  <span>
                    Equivalent to approx. <strong className="text-white">{zeynoBottles} bottles</strong> of ZEYNO 500ml.
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
