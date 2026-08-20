import React, { useState } from 'react';
import { Language } from '../types';
import { CUSTOM_BRANDING_DATA } from '../data';
import { 
  PenTool, 
  Layers, 
  Factory, 
  Truck, 
  ShieldCheck, 
  Droplets, 
  Sparkles, 
  Flag, 
  CheckCircle2, 
  Send, 
  ArrowRight,
  Calculator,
  UtensilsCrossed,
  PartyPopper,
  Building2,
  Hotel,
  HeartPulse,
  Dumbbell,
  RefreshCw,
  ExternalLink
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface CustomBrandingSectionProps {
  language: Language;
  onOpenBrandingModal: () => void;
}

export const CustomBrandingSection: React.FC<CustomBrandingSectionProps> = ({
  language,
  onOpenBrandingModal,
}) => {
  const isUrdu = language === 'ur';

  // Interactive Live Customizer State
  const [selectedIndustry, setSelectedIndustry] = useState(CUSTOM_BRANDING_DATA.targetBusinesses[0].id);
  const [selectedBottleSize, setSelectedBottleSize] = useState('500ml');
  const [customBrandName, setCustomBrandName] = useState('My Brand');
  const [customTagline, setCustomTagline] = useState('Pure Mineral Water');
  const [labelTheme, setLabelTheme] = useState<'navy' | 'black' | 'emerald' | 'gold' | 'royal-blue'>('royal-blue');
  const [orderCartons, setOrderCartons] = useState(50);
  const [quoteSuccess, setQuoteSuccess] = useState(false);

  // Approximate cost calculator (Wholesale volume tier)
  const baseRatePerCarton = selectedBottleSize === '330ml' ? 780 : selectedBottleSize === '500ml' ? 840 : selectedBottleSize === '750ml' ? 950 : selectedBottleSize === '1.5 Ltr' ? 480 : 300;
  const discountPercent = orderCartons >= 200 ? 20 : orderCartons >= 100 ? 12 : orderCartons >= 50 ? 5 : 0;
  const estimatedTotal = Math.round(orderCartons * baseRatePerCarton * (1 - discountPercent / 100));

  const handleApplySample = (biz: typeof CUSTOM_BRANDING_DATA.targetBusinesses[0]) => {
    setSelectedIndustry(biz.id);
    setCustomBrandName(biz.exampleName);
    if (biz.id === 'wedding') {
      setCustomTagline('Celebrating Together • Pure Refreshment');
      setLabelTheme('gold');
      setSelectedBottleSize('500ml');
    } else if (biz.id === 'restaurant') {
      setCustomTagline('Finest Dining Mineral Water');
      setLabelTheme('navy');
      setSelectedBottleSize('500ml');
    } else if (biz.id === 'hotel') {
      setCustomTagline('Luxury Guest Hydration');
      setLabelTheme('royal-blue');
      setSelectedBottleSize('330ml');
    } else if (biz.id === 'corporate') {
      setCustomTagline('Powering Productivity');
      setLabelTheme('black');
      setSelectedBottleSize('500ml');
    } else if (biz.id === 'hospital') {
      setCustomTagline('Safe & Sterile Patient Care');
      setLabelTheme('emerald');
      setSelectedBottleSize('500ml');
    } else {
      setCustomTagline('Elite Sports Hydration');
      setLabelTheme('navy');
      setSelectedBottleSize('750ml');
    }
  };

  const getLabelBackground = () => {
    switch (labelTheme) {
      case 'navy': return 'from-[#0f2c59] to-[#0284c7] text-white';
      case 'black': return 'from-slate-900 to-slate-950 text-amber-200 border-amber-500/40';
      case 'emerald': return 'from-emerald-900 to-teal-800 text-white';
      case 'gold': return 'from-amber-700 via-yellow-600 to-amber-800 text-yellow-100';
      case 'royal-blue': return 'from-blue-900 via-sky-800 to-blue-950 text-white';
    }
  };

  const generateWhatsAppInquiryUrl = () => {
    const text = encodeURIComponent(
      `Hello Cuss Fusion Pvt Ltd (Reg No: 0293431)!\n\n` +
      `I want to inquire about your Custom Bottling & Private Labeling Services:\n` +
      `• Brand Name: ${customBrandName}\n` +
      `• Tagline: ${customTagline}\n` +
      `• Industry: ${selectedIndustry}\n` +
      `• Bottle Size: ${selectedBottleSize}\n` +
      `• Estimated Order: ${orderCartons} Cartons\n` +
      `• Label Color: ${labelTheme}\n\n` +
      `Please provide formal quote & free digital mockup design!`
    );
    return `https://wa.me/923009876543?text=${text}`;
  };

  const handleSendQuote = (e: React.FormEvent) => {
    e.preventDefault();
    setQuoteSuccess(true);
    try {
      confetti({
        particleCount: 70,
        spread: 70,
        origin: { y: 0.7 },
      });
    } catch {}
    setTimeout(() => {
      window.open(generateWhatsAppInquiryUrl(), '_blank');
    }, 800);
  };

  return (
    <section id="branding-section" className="py-16 lg:py-24 bg-slate-950 text-slate-200 relative overflow-hidden border-t border-slate-800/80">
      {/* Background Accent Gradients */}
      <div className="absolute top-0 right-1/4 w-[600px] h-[300px] bg-sky-500/5 blur-3xl pointer-events-none rounded-full" />
      <div className="absolute bottom-10 left-10 w-96 h-96 bg-yellow-500/5 blur-3xl pointer-events-none rounded-full" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Main Section Header Matching Reference Image 1 */}
        <div className="text-center max-w-4xl mx-auto mb-16 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full text-[11px] font-bold uppercase tracking-wider bg-sky-500/10 border border-sky-500/20 text-sky-400">
            <Sparkles className="w-3.5 h-3.5 text-yellow-400" />
            <span>{isUrdu ? 'پرائیویٹ لیبلنگ و کسٹم برانڈنگ' : 'Private Label & Contract Packaging'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-black text-white font-display uppercase tracking-tight">
            {isUrdu ? (
              <span className="font-urdu leading-relaxed text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-sky-200 to-yellow-400">
                {CUSTOM_BRANDING_DATA.urduTitle}
              </span>
            ) : (
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-sky-400 via-white to-sky-300">
                {CUSTOM_BRANDING_DATA.title}
              </span>
            )}
          </h2>

          <p className="text-sm sm:text-base font-bold text-sky-300 uppercase tracking-wider">
            {isUrdu ? CUSTOM_BRANDING_DATA.urduSubtitle : CUSTOM_BRANDING_DATA.subtitle}
          </p>

          <div className="p-3 bg-yellow-500/10 border border-yellow-500/30 rounded-2xl max-w-2xl mx-auto">
            <p className="text-xs sm:text-sm font-bold text-yellow-400 uppercase tracking-wide">
              ★ {isUrdu ? CUSTOM_BRANDING_DATA.urduTargetOffer : CUSTOM_BRANDING_DATA.targetOffer}
            </p>
          </div>

          <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
            {isUrdu ? CUSTOM_BRANDING_DATA.urduDescription : CUSTOM_BRANDING_DATA.description}
          </p>
        </div>

        {/* 4 Core Services Grid from Reference Image 1 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {CUSTOM_BRANDING_DATA.services.map((service, index) => {
            const IconComponent = index === 0 ? PenTool : index === 1 ? Layers : index === 2 ? Factory : Truck;
            return (
              <div
                key={service.id}
                className="bg-slate-900/40 border border-slate-800 rounded-3xl p-6 hover:border-sky-500/40 transition-all backdrop-blur-sm flex flex-col justify-between group"
              >
                <div className="space-y-4">
                  <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400 group-hover:scale-110 transition-transform">
                    <IconComponent className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-[10px] font-mono font-bold text-sky-400 uppercase tracking-wider">
                      Service 0{index + 1}
                    </span>
                    <h4 className="text-base font-bold text-white font-display mt-0.5">
                      {isUrdu ? service.urduTitle : service.title}
                    </h4>
                  </div>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {isUrdu ? service.urduDesc : service.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottle Sizes & Geometries Visual Strip from Reference Image 1 */}
        <div className="bg-slate-900/60 border border-slate-800 rounded-[2.5rem] p-6 sm:p-8 mb-16 shadow-2xl">
          <div className="text-center mb-8">
            <h3 className="text-lg sm:text-xl font-bold text-white font-display">
              {isUrdu ? 'دستیاب بوتل سائزز اور اسٹائلز' : 'DIFFERENT BOTTLE STYLES & SIZES'}
            </h3>
            <p className="text-xs text-slate-400 mt-1">
              Select your ideal volume for dining, banquets, executive boardrooms, or bulk dispensers
            </p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-3 sm:gap-4">
            {CUSTOM_BRANDING_DATA.bottleSizes.map((b) => (
              <button
                key={b.size}
                onClick={() => setSelectedBottleSize(b.size)}
                className={`p-4 rounded-2xl border text-center transition-all cursor-pointer flex flex-col items-center justify-between ${
                  selectedBottleSize === b.size
                    ? 'border-sky-500 bg-sky-500/15 text-white shadow-lg shadow-sky-950/50'
                    : 'border-slate-800 bg-slate-950/50 text-slate-400 hover:border-slate-700'
                }`}
              >
                {b.popular && (
                  <span className="text-[9px] bg-yellow-500 text-slate-950 font-bold px-1.5 py-0.5 rounded-full mb-1">
                    TOP CHOICE
                  </span>
                )}
                <div className="my-3 flex items-center justify-center h-16">
                  {/* Bottle Silhouette SVG */}
                  <svg 
                    viewBox="0 0 40 100" 
                    className={`transition-transform ${selectedBottleSize === b.size ? 'scale-110 text-sky-400' : 'text-slate-600'}`}
                    style={{ height: b.size.includes('19') ? '60px' : b.size.includes('5') ? '54px' : b.size.includes('2') ? '48px' : b.size.includes('1.5') ? '44px' : '36px' }}
                    fill="currentColor"
                  >
                    {b.size.includes('19') ? (
                      <path d="M12 5h16v10h4c3 0 6 3 6 6v65c0 5-4 9-9 9H11c-5 0-9-4-9-9V21c0-3 3-6 6-6h4V5z M14 30h12v40H14z" />
                    ) : (
                      <path d="M15 5h10v10h2c2 0 4 2 4 4l1 65c0 5-3 9-8 9H16c-5 0-8-4-8-9l1-65c0-2 2-4 4-4h2V5z M13 32h14v28H13z" />
                    )}
                  </svg>
                </div>
                <div>
                  <p className="text-xs font-bold text-white">{b.size}</p>
                  <p className="text-[10px] text-slate-400 line-clamp-1">{b.recommended}</p>
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Live Interactive Customizer & 3D Bottle Studio */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start mb-16">
          {/* Controls Column */}
          <div className="lg:col-span-7 bg-slate-900/40 border border-slate-800 rounded-[2.5rem] p-6 sm:p-8 backdrop-blur-sm space-y-6">
            <div>
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold font-mono text-sky-400 uppercase">Live Bottle Customizer</span>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/30 px-2 py-0.5 rounded font-bold">
                  Instant Mockup Generator
                </span>
              </div>
              <h3 className="text-2xl font-bold text-white font-display mt-1">
                {isUrdu ? 'اپنے برانڈ کی بوتل ڈیزائن کریں اور فوری قیمت جانیں' : 'Configure Your Custom Branded Bottle'}
              </h3>
            </div>

            {/* Step 1: Industry Preset Buttons */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-2">
                1. Select Your Business Category:
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                {CUSTOM_BRANDING_DATA.targetBusinesses.map((biz) => (
                  <button
                    key={biz.id}
                    onClick={() => handleApplySample(biz)}
                    className={`p-2.5 rounded-xl border text-xs font-semibold text-left transition-all cursor-pointer flex items-center gap-2 ${
                      selectedIndustry === biz.id
                        ? 'border-sky-500 bg-sky-500/10 text-white font-bold'
                        : 'border-slate-800 bg-slate-950/40 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span>{biz.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Custom Text Fields */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  2. Brand / Business Name on Bottle:
                </label>
                <input
                  type="text"
                  value={customBrandName}
                  onChange={(e) => setCustomBrandName(e.target.value)}
                  placeholder="e.g. Grand Palace Wedding Hall"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none font-semibold"
                />
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  3. Tagline / Subtext on Label:
                </label>
                <input
                  type="text"
                  value={customTagline}
                  onChange={(e) => setCustomTagline(e.target.value)}
                  placeholder="e.g. Pure Refreshment • Est. 2026"
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
                />
              </div>
            </div>

            {/* Step 3: Label Color Palette */}
            <div>
              <label className="block text-xs font-bold text-slate-300 mb-2">
                4. Label Theme Palette:
              </label>
              <div className="flex flex-wrap gap-2">
                {[
                  { id: 'royal-blue', name: 'Royal Blue & Silver', bg: 'bg-blue-700' },
                  { id: 'navy', name: 'Signature Navy', bg: 'bg-slate-900 border border-slate-700' },
                  { id: 'gold', name: 'Luxury Gold & Bronze', bg: 'bg-amber-600' },
                  { id: 'black', name: 'Executive Matte Black', bg: 'bg-black border border-slate-700' },
                  { id: 'emerald', name: 'Botanical Emerald', bg: 'bg-emerald-700' },
                ].map((color) => (
                  <button
                    key={color.id}
                    onClick={() => setLabelTheme(color.id as any)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-medium flex items-center gap-2 border cursor-pointer ${
                      labelTheme === color.id
                        ? 'border-sky-400 bg-slate-800 text-white font-bold'
                        : 'border-slate-800 bg-slate-950 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <span className={`w-3.5 h-3.5 rounded-full ${color.bg}`} />
                    <span>{color.name}</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Batch Size & Volume Slider */}
            <div className="p-4 bg-slate-950/60 rounded-2xl border border-slate-800 space-y-3">
              <div className="flex justify-between items-center text-xs">
                <span className="font-bold text-slate-300">5. Order Quantity (Cartons):</span>
                <span className="font-mono font-bold text-sky-400 text-sm">{orderCartons} Cartons</span>
              </div>
              <input
                type="range"
                min="15"
                max="500"
                step="5"
                value={orderCartons}
                onChange={(e) => setOrderCartons(Number(e.target.value))}
                className="w-full accent-sky-500 cursor-pointer"
              />
              <div className="flex justify-between text-[10px] text-slate-500 font-mono">
                <span>Min: 15 Cartons</span>
                <span>100 Cartons (12% Off)</span>
                <span>200+ Cartons (20% Off)</span>
              </div>
            </div>
          </div>

          {/* Real-time Preview & Instant Quote Card */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            {/* 3D Bottle Mockup Card */}
            <div className="bg-slate-900/60 border border-slate-800 rounded-[2.5rem] p-6 sm:p-8 backdrop-blur-sm flex flex-col items-center text-center relative overflow-hidden shadow-2xl">
              <div className="absolute top-4 left-4 text-[10px] font-mono bg-slate-950 px-2 py-1 rounded border border-slate-800 text-slate-400">
                Preview: {selectedBottleSize}
              </div>

              {/* Realistic Bottle Container */}
              <div className="my-4 relative w-48 h-80 flex items-center justify-center">
                {/* Bottle Cap */}
                <div className="absolute top-0 w-12 h-6 bg-gradient-to-r from-slate-400 via-white to-slate-400 rounded-t-lg border-b border-slate-700 shadow-md"></div>
                
                {/* Bottle Neck & Body Frame */}
                <div className="w-36 h-72 bg-gradient-to-b from-sky-300/15 via-white/10 to-sky-400/20 rounded-3xl border border-sky-400/30 backdrop-blur-xs flex items-center justify-center relative shadow-2xl overflow-hidden">
                  {/* Subtle Light Reflections */}
                  <div className="absolute left-2 top-0 w-3 h-full bg-white/20 blur-[2px] rounded-full pointer-events-none"></div>
                  
                  {/* Water level wave */}
                  <div className="absolute bottom-0 w-full h-[88%] bg-sky-500/10 pointer-events-none"></div>

                  {/* Dynamic Custom Label */}
                  <div className={`w-32 py-4 px-2 rounded-xl bg-gradient-to-br ${getLabelBackground()} shadow-2xl border flex flex-col items-center justify-center text-center relative z-10 transition-all duration-300`}>
                    <div className="w-6 h-6 rounded-full bg-white/20 flex items-center justify-center text-white mb-1 shadow-inner">
                      <Droplets className="w-3.5 h-3.5 text-cyan-200" />
                    </div>
                    <span className="text-[11px] font-extrabold font-display leading-tight uppercase tracking-wider line-clamp-2">
                      {customBrandName || 'YOUR BRAND'}
                    </span>
                    <span className="text-[8px] opacity-90 tracking-tight mt-0.5 line-clamp-1">
                      {customTagline || 'Custom Mineral Water'}
                    </span>
                    <div className="mt-2 pt-1 border-t border-white/20 w-full flex items-center justify-between text-[7px] font-mono opacity-80">
                      <span>{selectedBottleSize}</span>
                      <span>PSQCA Tested</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Instant Quote Breakdown */}
              <div className="w-full bg-slate-950/80 rounded-2xl p-4 border border-slate-800 text-left space-y-2">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Total Volume ({orderCartons} Cartons):</span>
                  <span className="text-white font-bold">{orderCartons * (selectedBottleSize === '500ml' ? 24 : 12)} Bottles</span>
                </div>
                <div className="flex justify-between items-center text-xs">
                  <span className="text-slate-400">Volume Tier Discount:</span>
                  <span className="text-emerald-400 font-bold">{discountPercent}% OFF</span>
                </div>
                <div className="pt-2 border-t border-slate-800 flex justify-between items-baseline">
                  <span className="text-xs font-bold text-slate-300 uppercase">Estimated Batch Cost:</span>
                  <span className="text-xl font-black text-white font-display">
                    Rs. {estimatedTotal.toLocaleString()}
                  </span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="w-full flex flex-col gap-2 mt-4">
                <a
                  href={generateWhatsAppInquiryUrl()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full py-3.5 rounded-xl font-bold bg-emerald-600 hover:bg-emerald-500 text-white text-xs flex items-center justify-center gap-2 shadow-lg shadow-emerald-950/40 transition-all cursor-pointer"
                  id="branding-whatsapp-quote-btn"
                >
                  <Send className="w-3.5 h-3.5" />
                  <span>{isUrdu ? 'واٹس ایپ پر فوری کوٹیشن اور ڈیزائن مانگیں' : 'Request Free Mockup & Quote on WhatsApp'}</span>
                </a>

                <button
                  onClick={onOpenBrandingModal}
                  className="w-full py-2.5 rounded-xl font-bold bg-slate-800 hover:bg-slate-700 text-slate-300 hover:text-white text-xs flex items-center justify-center gap-2 border border-slate-700 transition-all cursor-pointer"
                >
                  <span>{isUrdu ? 'تفصیلی کارپوریٹ انکوائری فارم' : 'Corporate Proposal & Sample Box'}</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Quality Badges Matching Reference Image 1 */}
        <div className="bg-gradient-to-r from-slate-900 via-sky-950/40 to-slate-900 rounded-3xl p-6 sm:p-8 border border-slate-800 text-center space-y-6">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {CUSTOM_BRANDING_DATA.guarantees.map((g, idx) => (
              <div key={idx} className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex flex-col items-center text-center">
                <CheckCircle2 className="w-5 h-5 text-sky-400 mb-2" />
                <p className="text-[11px] sm:text-xs font-bold text-white uppercase tracking-wider">
                  {isUrdu ? g.urdu : g.title}
                </p>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-800/80">
            <p className="text-xs sm:text-sm font-extrabold text-sky-300 font-display tracking-widest uppercase">
              {isUrdu ? CUSTOM_BRANDING_DATA.urduSlogan : CUSTOM_BRANDING_DATA.slogan}
            </p>
            <p className="text-[11px] sm:text-xs text-slate-400 mt-1">
              {isUrdu ? CUSTOM_BRANDING_DATA.urduSubSlogan : CUSTOM_BRANDING_DATA.subSlogan}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};
