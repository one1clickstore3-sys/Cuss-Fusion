import React, { useState } from 'react';
import { Language } from '../types';
import { PURIFICATION_STEPS, COMPANY_INFO } from '../data';
import { useMedia } from '../context/MediaContext';
import { 
  Building2, 
  Sparkles, 
  Microscope, 
  ShieldAlert, 
  Award, 
  Cpu, 
  Layers, 
  Waves, 
  Flame, 
  CheckCircle,
  FlaskConical,
  Camera
} from 'lucide-react';

interface FactoryStoryProps {
  language: Language;
}

export const FactoryStory: React.FC<FactoryStoryProps> = ({ language }) => {
  const isUrdu = language === 'ur';
  const { mediaState, openMediaModal } = useMedia();
  const [activeStep, setActiveStep] = useState<number>(0);

  return (
    <section id="factory-section" className="py-16 lg:py-24 bg-slate-950 border-t border-slate-800/80 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-sky-500/10 text-sky-400 border border-sky-500/20 mb-3">
            <Building2 className="w-3.5 h-3.5" />
            <span>{isUrdu ? 'فیکٹری اور پیوریفیکیشن کا تعارف' : 'Our Industrial Bottling Facility'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-display tracking-tight">
            {isUrdu ? (
              <span className="font-urdu leading-relaxed">
                کَس فیوژن انڈسٹری: جدید ترین ٹیکنالوجی اور مکمل پاکیزگی
              </span>
            ) : (
              <>
                Engineered Purity at <span className="text-sky-400">CUSS FUSION PVT LTD</span>
              </>
            )}
          </h2>

          <p className="mt-4 text-sm sm:text-base text-slate-400 leading-relaxed">
            {isUrdu ? (
              <span className="font-urdu text-base leading-loose">
                پشاور انڈسٹریل اسٹیٹ حیات آباد میں واقع ہماری اسٹیٹ آف دی آرٹ واٹر پیوریفیکیشن فیکٹری، 
                عالمی ادارہ صحت (WHO) اور پاکستان اسٹینڈرڈز اینڈ کوالٹی کنٹرول اتھارٹی (PSQCA) کے سخت ترین معیار کے مطابق کام کرتی ہے۔ 
                پانی نکالنے سے لے کر بوتل بندی تک، پورا عمل 100٪ انسانی چھوئے بغیر خودکار مشینوں سے انجام پاتا ہے۔
              </span>
            ) : (
              <>
                Located in the Industrial Estate of Peshawar, CUSS FUSION PVT LTD (Reg No: 0293431) operates 
                one of Khyber Pakhtunkhwa's most sophisticated automated mineral water purification facilities. 
                Equipped with multi-stage Reverse Osmosis, pharmaceutical-grade micron filtration, and dual UV-Ozone sterilization.
              </>
            )}
          </p>
        </div>

        {/* Factory Visual Banner & Key Operational Metrics */}
        <div className="relative rounded-[2rem] overflow-hidden mb-16 border border-slate-800 shadow-2xl bg-slate-950 group">
          <div className="h-72 sm:h-96 w-full relative">
            <img
              src={mediaState.factoryImage || "/src/assets/images/factory_facility_1787208979102.jpg"}
              alt="CUSS FUSION Bottling Plant Peshawar"
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover opacity-70 group-hover:scale-103 transition-transform duration-700"
              loading="lazy"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/60 to-transparent" />
            <div className="absolute top-4 left-4 sm:top-6 sm:left-6 flex flex-wrap gap-2">
              <span className="bg-slate-900/90 backdrop-blur-md text-white text-xs font-mono font-bold px-3 py-1 rounded-full border border-slate-700">
                Peshawar Plant #01 • Class 10,000 Cleanroom
              </span>
              <span className="bg-emerald-600/90 text-white text-xs font-bold px-3 py-1 rounded-full">
                PSQCA CM/L-1842 Verified
              </span>
            </div>

            {/* Quick Edit Photo Button */}
            <button
              type="button"
              onClick={() => openMediaModal('factory')}
              className="absolute top-4 right-4 sm:top-6 sm:right-6 px-3 py-1.5 rounded-xl bg-slate-900/90 hover:bg-sky-600 text-slate-300 hover:text-white border border-slate-700 text-xs font-bold flex items-center gap-1.5 backdrop-blur-md shadow-lg transition-all cursor-pointer z-10"
              title="Change Plant / Cleanroom Photo"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>{isUrdu ? 'تصویر تبدیل کریں' : 'Change Facility Photo'}</span>
            </button>

            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-4 text-white">
                <div className="bg-slate-900/80 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl border border-slate-800">
                  <p className="text-[11px] text-sky-400 font-medium">{isUrdu ? 'روزانہ پیداواری صلاحیت' : 'Daily Output Capacity'}</p>
                  <p className="text-lg sm:text-2xl font-bold font-display text-white">50,000+ Litres</p>
                </div>
                <div className="bg-slate-900/80 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl border border-slate-800">
                  <p className="text-[11px] text-sky-400 font-medium">{isUrdu ? 'پیوریفیکیشن کے مراحل' : 'Purification Stages'}</p>
                  <p className="text-lg sm:text-2xl font-bold font-display text-white">9 Precision Stages</p>
                </div>
                <div className="bg-slate-900/80 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl border border-slate-800">
                  <p className="text-[11px] text-sky-400 font-medium">{isUrdu ? 'انسان کے بغیر آٹومیشن' : 'Automation Level'}</p>
                  <p className="text-lg sm:text-2xl font-bold font-display text-white">100% Touch-Free</p>
                </div>
                <div className="bg-slate-900/80 backdrop-blur-md p-3.5 sm:p-4 rounded-2xl border border-slate-800">
                  <p className="text-[11px] text-sky-400 font-medium">{isUrdu ? 'لیبارٹری کوالٹی ٹیسٹ' : 'In-House Quality Lab'}</p>
                  <p className="text-lg sm:text-2xl font-bold font-display text-white">24/7 Continuous</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Interactive 7-Step Purification Pipeline */}
        <div>
          <div className="text-center mb-8">
            <h3 className="text-xl sm:text-2xl font-bold text-white font-display">
              {isUrdu ? 'پیوریفیکیشن کے 7 مرحلہ وار اصول' : 'Our 7-Step Scientific Purification Protocol'}
            </h3>
            <p className="text-xs sm:text-sm text-slate-400 mt-1">
              {isUrdu ? 'ہر مرحلے پر کلک کر کے تفصیلات ملاحظہ فرمائیں' : 'Click on any step below to explore how pure water is transformed into ZEYNO and ALOURA'}
            </p>
          </div>

          {/* Steps Timeline Selector */}
          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2 mb-6">
            {PURIFICATION_STEPS.map((step, idx) => (
              <button
                key={step.step}
                onClick={() => setActiveStep(idx)}
                className={`p-3 rounded-2xl text-left transition-all border cursor-pointer ${
                  activeStep === idx
                    ? 'bg-sky-600 text-white border-sky-500 shadow-lg shadow-sky-900/40 scale-[1.02]'
                    : 'bg-slate-900/60 text-slate-400 border-slate-800 hover:bg-slate-900 hover:text-white'
                }`}
              >
                <div className="flex items-center justify-between mb-1">
                  <span className={`text-[10px] font-mono font-bold px-1.5 py-0.5 rounded ${
                    activeStep === idx ? 'bg-white/20 text-white' : 'bg-slate-800 text-slate-400'
                  }`}>
                    STEP {step.step}
                  </span>
                  {activeStep === idx && <Sparkles className="w-3 h-3 text-yellow-300" />}
                </div>
                <p className="text-xs font-bold line-clamp-1 leading-snug">
                  {isUrdu ? step.urduName : step.name}
                </p>
              </button>
            ))}
          </div>

          {/* Active Step Details Panel */}
          <div className="bg-slate-900/40 rounded-[2rem] p-6 sm:p-8 border border-slate-800 shadow-2xl backdrop-blur-sm transition-all">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
              <div className="md:col-span-8 space-y-3">
                <div className="inline-flex items-center gap-2 text-xs font-mono font-bold text-sky-400">
                  <span>STAGE {PURIFICATION_STEPS[activeStep].step} OF 07</span>
                  <span>•</span>
                  <span>CUSS FUSION QUALITY PROTOCOL</span>
                </div>
                <h4 className="text-xl sm:text-2xl font-bold text-white font-display">
                  {isUrdu ? PURIFICATION_STEPS[activeStep].urduName : PURIFICATION_STEPS[activeStep].name}
                </h4>
                <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
                  {isUrdu ? PURIFICATION_STEPS[activeStep].urduDesc : PURIFICATION_STEPS[activeStep].desc}
                </p>
                <div className="flex flex-wrap items-center gap-3 pt-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-400 bg-emerald-950/60 px-3 py-1 rounded-xl border border-emerald-800">
                    <CheckCircle className="w-3.5 h-3.5" />
                    {isUrdu ? '100% کوالٹی ٹیسٹڈ' : 'Lab Tested for Every Batch'}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-sky-400 bg-sky-950/60 px-3 py-1 rounded-xl border border-sky-800">
                    <FlaskConical className="w-3.5 h-3.5" />
                    {isUrdu ? 'معدنی توازن محفوظ' : 'Retains Vital Minerals'}
                  </span>
                </div>
              </div>

              <div className="md:col-span-4 bg-slate-950/80 p-5 rounded-2xl border border-slate-800 text-center space-y-2">
                <div className="w-12 h-12 rounded-2xl bg-sky-500/10 text-sky-400 mx-auto flex items-center justify-center border border-sky-500/20">
                  <Microscope className="w-6 h-6" />
                </div>
                <h5 className="text-sm font-bold text-white">Peshawar In-House Testing</h5>
                <p className="text-xs text-slate-400">
                  Every 30 minutes, samples undergo spectrophotometer turbidity and chemical composition tests.
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* Corporate Trust Badges */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-wrap items-center justify-between gap-4 text-xs font-semibold text-slate-400">
          <span className="flex items-center gap-1.5">
            <Award className="w-4 h-4 text-yellow-500" />
            Pakistan Standards & Quality Control Authority (PSQCA)
          </span>
          <span className="flex items-center gap-1.5">
            <ShieldAlert className="w-4 h-4 text-sky-400" />
            Pakistan Council of Research in Water Resources (PCRWR)
          </span>
          <span className="flex items-center gap-1.5">
            <CheckCircle className="w-4 h-4 text-emerald-400" />
            Khyber Pakhtunkhwa Food Safety Authority Registered
          </span>
        </div>
      </div>
    </section>
  );
};
