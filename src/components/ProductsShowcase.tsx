import React, { useState } from 'react';
import { Language, ProductItem } from '../types';
import { PRODUCTS_DATA } from '../data';
import { useCart } from '../context/CartContext';
import { useMedia } from '../context/MediaContext';
import { 
  Droplet, 
  Sparkles, 
  Check, 
  ShoppingBag, 
  CalendarPlus, 
  ShieldCheck, 
  Flame, 
  Star, 
  ArrowRight, 
  TrendingUp, 
  Clock, 
  Send, 
  CheckCircle2,
  Camera
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface ProductsShowcaseProps {
  language: Language;
  onSelectSubscription: (productName: string, packSize: string) => void;
  onOpenZeynoModal?: () => void;
  onOpenEloraModal?: () => void;
  onOpenCart?: () => void;
}

export const ProductsShowcase: React.FC<ProductsShowcaseProps> = ({
  language,
  onSelectSubscription,
  onOpenZeynoModal,
  onOpenEloraModal,
  onOpenCart,
}) => {
  const { addItem } = useCart();
  const { mediaState, openMediaModal } = useMedia();
  const isUrdu = language === 'ur';
  const [selectedZeynoSize, setSelectedZeynoSize] = useState<number>(3); // default 19L
  const [selectedEloraSize, setSelectedEloraSize] = useState<number>(0);
  
  // VIP Waitlist State
  const [waitlistEmail, setWaitlistEmail] = useState('');
  const [waitlistPhone, setWaitlistPhone] = useState('');
  const [waitlistName, setWaitlistName] = useState('');
  const [waitlistSubmitted, setWaitlistSubmitted] = useState(false);
  const [waitlistError, setWaitlistError] = useState('');

  // Quick Order Modal/Notification
  const [orderToast, setOrderToast] = useState<string | null>(null);

  const zeynoProduct = PRODUCTS_DATA.find((p) => p.id === 'zeyno') || PRODUCTS_DATA[0];
  const eloraProduct = PRODUCTS_DATA.find((p) => p.id === 'elora') || PRODUCTS_DATA[1];

  const handleQuickOrder = (product: ProductItem, sizeIndex: number) => {
    addItem(product, sizeIndex, 1);
    const size = product.packagingTypes[sizeIndex];
    setOrderToast(
      isUrdu
        ? `${product.urduName} (${size.size}) شاپنگ کارٹ میں شامل کر دیا گیا!`
        : `${product.name} (${size.size} - Rs. ${size.price}) added to your Hydration Cart!`
    );
    try {
      confetti({
        particleCount: 40,
        spread: 60,
        origin: { y: 0.8 },
      });
    } catch {
      // Confetti fallback
    }
    setTimeout(() => setOrderToast(null), 4000);
  };

  const handleWaitlistSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!waitlistName || (!waitlistEmail && !waitlistPhone)) {
      setWaitlistError(isUrdu ? 'براہ کرم اپنا نام اور فون/ای میل درج کریں' : 'Please provide your name and phone number or email');
      return;
    }

    setWaitlistError('');
    setWaitlistSubmitted(true);
    try {
      confetti({
        particleCount: 90,
        spread: 80,
        origin: { y: 0.6 },
      });
    } catch {
      // Confetti fallback
    }
  };

  return (
    <section id="products-section" className="py-16 lg:py-24 bg-slate-950 transition-colors">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest bg-sky-500/10 border border-sky-500/20 text-sky-400 mb-3">
            <Droplet className="w-3.5 h-3.5 text-sky-400" />
            <span>{isUrdu ? 'کَس فیوژن برانڈ لائن اپ' : 'CUSS FUSION Mineral Water Lineup'}</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-bold text-white font-display">
            {isUrdu ? (
              <span className="font-urdu leading-relaxed">
                ہماری مصنوعات: زینو (ZEYNO) اور عنقریب ایلورا (ELORA)
              </span>
            ) : (
              <>
                Pure Hydration Perfected for Every Lifestyle
              </>
            )}
          </h2>

          <p className="mt-3 text-sm sm:text-base text-slate-400">
            {isUrdu ? (
              <span className="font-urdu leading-loose">
                پشاور کی مارکیٹ میں مقبول ترین زینو منرل واٹر ابھی آرڈر کریں، 
                اور عنقریب لانچ ہونے والی لگژری ایلورا واٹر کی پہلی لاٹ میں اپنی جگہ محفوظ کریں۔
              </span>
            ) : (
              <>
                From everyday family vitality to elite alkaline bio-hydration, explore our current active 
                market leader and our next-generation upcoming luxury release.
              </>
            )}
          </p>
        </div>

        {/* Floating Express Order Toast */}
        {orderToast && (
          <div className="fixed bottom-6 right-6 z-50 bg-slate-900 text-white px-5 py-3.5 rounded-2xl shadow-2xl border border-sky-400 flex items-center gap-3 animate-in fade-in slide-in-from-bottom duration-200 max-w-md">
            <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
            <p className="text-xs sm:text-sm font-semibold">{orderToast}</p>
          </div>
        )}

        {/* 2-Column Product Feature Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-10">
          {/* ========================================================
              PRODUCT 1: ZEYNO (Current Active Bestseller in Peshawar - Ref Image 3)
             ======================================================== */}
          <div className="rounded-[2.5rem] bg-slate-900/40 border border-slate-800 p-6 sm:p-8 backdrop-blur-sm flex flex-col justify-between relative overflow-hidden shadow-2xl group">
            <div className="absolute top-0 right-0 bg-gradient-to-l from-sky-600 to-sky-700 text-white text-[10px] font-bold uppercase tracking-wider px-4 py-1.5 rounded-bl-2xl shadow-sm flex items-center gap-1.5">
              <TrendingUp className="w-3.5 h-3.5" />
              <span>{isUrdu ? 'پشاور میں تیز ترین فروخت' : 'Bestselling in Peshawar'}</span>
            </div>

            <div>
              {/* Product Header & Image */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center mb-6">
                <div 
                  onClick={onOpenZeynoModal}
                  className="sm:col-span-5 aspect-4/3 rounded-2xl overflow-hidden bg-slate-950 border border-slate-800 relative cursor-pointer group/img"
                  title="Click to view ZEYNO Bottle Details & Mineral Profile"
                >
                  <img
                    src={mediaState.zeynoImage || zeynoProduct.image}
                    alt="ZEYNO Natural Mineral Water"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-sky-900/20 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-sky-600 text-white text-[10px] font-bold px-2.5 py-1 rounded-full shadow">
                      View Specs ↗
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openMediaModal('zeyno');
                    }}
                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-slate-900/90 text-sky-400 border border-slate-700 hover:bg-sky-500 hover:text-slate-950 transition-all opacity-0 group-hover/img:opacity-100 shadow-md cursor-pointer z-10"
                    title="Change ZEYNO Bottle Photo"
                  >
                    <Camera className="w-3.5 h-3.5" />
                  </button>
                  <div className="absolute bottom-2 left-2 bg-slate-900/90 text-white text-[10px] font-mono px-2 py-0.5 rounded backdrop-blur-xs border border-slate-800">
                    TDS: 142 mg/L
                  </div>
                </div>

                <div className="sm:col-span-7 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-wider text-sky-400 uppercase font-mono">
                      Product #1 • Active In Market
                    </span>
                    <button
                      onClick={onOpenZeynoModal}
                      className="text-[10px] text-sky-300 underline font-semibold hover:text-white cursor-pointer"
                    >
                      Bottle Specs
                    </button>
                  </div>
                  <h3 className="text-2xl font-bold text-white font-display">
                    {isUrdu ? zeynoProduct.urduName : zeynoProduct.name}
                  </h3>
                  <p className="text-xs text-sky-300 font-semibold">
                    {isUrdu ? zeynoProduct.urduTagline : zeynoProduct.tagline}
                  </p>
                  <p className="text-xs text-slate-400 leading-relaxed">
                    {isUrdu ? zeynoProduct.urduDescription : zeynoProduct.description}
                  </p>
                </div>
              </div>

              {/* Key Benefits List */}
              <div className="bg-slate-950/60 rounded-2xl p-4 mb-6 border border-slate-800 space-y-2">
                <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider">
                  {isUrdu ? 'زینو منرل واٹر کے اہم فوائد:' : 'Key Purity & Health Highlights:'}
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-400">
                  {zeynoProduct.keyBenefits.map((b, i) => (
                    <div key={i} className="flex items-start gap-1.5">
                      <Check className="w-3.5 h-3.5 text-sky-400 shrink-0 mt-0.5" />
                      <span>{isUrdu ? b.ur : b.en}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Packaging & Bottle Size Selector */}
              <div className="mb-6">
                <label className="block text-xs font-bold text-slate-300 mb-2">
                  {isUrdu ? 'پیکجنگ اور سائز منتخب کریں:' : 'Select Packaging & Bottle Size:'}
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                  {zeynoProduct.packagingTypes.map((pack, idx) => (
                    <button
                      key={pack.size}
                      onClick={() => setSelectedZeynoSize(idx)}
                      className={`p-3 rounded-2xl text-left border transition-all cursor-pointer ${
                        selectedZeynoSize === idx
                          ? 'border-sky-500 bg-sky-500/10 text-white font-bold shadow-sm'
                          : 'border-slate-800 bg-slate-950/50 text-slate-400 hover:border-slate-700'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <span className="text-xs font-bold">{pack.size}</span>
                        {pack.popular && (
                          <span className="text-[9px] bg-yellow-500 text-slate-950 font-bold px-1 rounded">HOT</span>
                        )}
                      </div>
                      <p className="text-[10px] text-slate-400 mt-0.5 line-clamp-1">{pack.pack}</p>
                      <p className="text-xs font-extrabold text-sky-400 mt-1">Rs. {pack.price}</p>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Price and Action CTAs */}
            <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-3">
              <div>
                <span className="text-[10px] text-slate-400 uppercase font-semibold">Selected Pack Price</span>
                <p className="text-2xl font-bold text-white font-display">
                  Rs. {zeynoProduct.packagingTypes[selectedZeynoSize].price}
                  <span className="text-xs font-normal text-slate-400 ml-1">
                    ({zeynoProduct.packagingTypes[selectedZeynoSize].size})
                  </span>
                </p>
              </div>

              <div className="flex items-center gap-2 w-full sm:w-auto">
                <button
                  onClick={() => handleQuickOrder(zeynoProduct, selectedZeynoSize)}
                  className="flex-1 sm:flex-none px-5 py-3 rounded-2xl font-bold bg-sky-600 hover:bg-sky-500 text-white text-xs flex items-center justify-center gap-1.5 shadow-md shadow-sky-900/30 transition-all cursor-pointer"
                  id="zeyno-quick-order-btn"
                >
                  <ShoppingBag className="w-3.5 h-3.5" />
                  <span>{isUrdu ? 'فوری آرڈر' : 'Order Now'}</span>
                </button>
                <button
                  onClick={() => onSelectSubscription(zeynoProduct.name, zeynoProduct.packagingTypes[selectedZeynoSize].size)}
                  className="flex-1 sm:flex-none px-5 py-3 rounded-2xl font-bold bg-slate-800 hover:bg-slate-700 text-white text-xs flex items-center justify-center gap-1.5 border border-slate-700 transition-all cursor-pointer"
                  id="zeyno-subscribe-btn"
                >
                  <CalendarPlus className="w-3.5 h-3.5 text-sky-400" />
                  <span>{isUrdu ? 'ماہانہ سبسکرائب' : 'Subscribe Monthly'}</span>
                </button>
              </div>
            </div>
          </div>

          {/* ========================================================
              PRODUCT 2: ELORA (Upcoming Luxury Launch - Ref Image 4)
             ======================================================== */}
          <div id="elora-launch" className="rounded-[2.5rem] bg-slate-900/40 border border-yellow-500/30 p-6 sm:p-8 backdrop-blur-sm flex flex-col justify-between relative overflow-hidden shadow-2xl">
            {/* Top Gold Ribbon */}
            <div className="absolute top-0 right-0 bg-yellow-500/10 border-b border-l border-yellow-500/20 text-yellow-400 text-[10px] font-bold uppercase tracking-wider px-4 py-1.5 rounded-bl-2xl shadow-md flex items-center gap-1.5">
              <Sparkles className="w-3.5 h-3.5 animate-spin" />
              <span>{isUrdu ? 'عنقریب لانچ: اگلی نسل کا منرل واٹر' : 'UPCOMING NEXT-GEN LAUNCH'}</span>
            </div>

            <div>
              {/* Product Header & Image */}
              <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-center mb-6">
                <div 
                  onClick={onOpenEloraModal}
                  className="sm:col-span-5 aspect-4/3 rounded-2xl overflow-hidden bg-slate-950 border border-yellow-500/30 relative cursor-pointer group/img"
                  title="Click to view ELORA Arched Label & VIP Allocation"
                >
                  <img
                    src={mediaState.eloraImage || eloraProduct.image}
                    alt="ELORA Luxury Alkaline Mineral Water"
                    referrerPolicy="no-referrer"
                    className="w-full h-full object-cover group-hover/img:scale-105 transition-transform duration-300"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-yellow-950/20 opacity-0 group-hover/img:opacity-100 transition-opacity flex items-center justify-center">
                    <span className="bg-yellow-500 text-slate-950 text-[10px] font-bold px-2.5 py-1 rounded-full shadow">
                      View VIP ↗
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      openMediaModal('elora');
                    }}
                    className="absolute top-2 right-2 p-1.5 rounded-lg bg-slate-900/90 text-yellow-400 border border-slate-700 hover:bg-yellow-500 hover:text-slate-950 transition-all opacity-0 group-hover/img:opacity-100 shadow-md cursor-pointer z-10"
                    title="Change ELORA Bottle Photo"
                  >
                    <Camera className="w-3.5 h-3.5" />
                  </button>
                  <div className="absolute bottom-2 left-2 bg-yellow-500 text-slate-950 text-[10px] font-bold px-2 py-0.5 rounded">
                    pH 8.8+ ALKALINE
                  </div>
                </div>

                <div className="sm:col-span-7 space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold tracking-widest text-yellow-400 uppercase font-mono">
                      Product #2 • Launching Soon
                    </span>
                    <button
                      onClick={onOpenEloraModal}
                      className="text-[10px] text-yellow-300 underline font-semibold hover:text-white cursor-pointer"
                    >
                      VIP Reserve
                    </button>
                  </div>
                  <h3 className="text-2xl font-bold text-white font-luxury tracking-wide">
                    {eloraProduct.name}
                  </h3>
                  <p className="text-xs text-yellow-300 font-medium">
                    {isUrdu ? eloraProduct.urduTagline : eloraProduct.tagline}
                  </p>
                  <p className="text-xs text-slate-300 leading-relaxed">
                    {isUrdu ? eloraProduct.urduDescription : eloraProduct.description}
                  </p>
                </div>
              </div>

              {/* ELORA Superiority Highlights */}
              <div className="bg-slate-950/60 rounded-2xl p-4 mb-6 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between">
                  <h4 className="text-xs font-bold text-yellow-400 uppercase tracking-wider">
                    {isUrdu ? 'ایلورا کی نمایاں خوبیاں:' : 'Why ELORA is Revolutionary:'}
                  </h4>
                  <span className="text-[10px] text-yellow-400 font-mono bg-yellow-500/10 px-2 py-0.5 rounded border border-yellow-500/20">
                    2x Cellular Bio-Absorption
                  </span>
                </div>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-300">
                  {eloraProduct.keyBenefits.map((b, i) => (
                    <div key={i} className="flex items-start gap-1.5">
                      <Sparkles className="w-3.5 h-3.5 text-yellow-400 shrink-0 mt-0.5" />
                      <span>{isUrdu ? b.ur : b.en}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* VIP Waitlist Form */}
              <div className="bg-yellow-500/5 border border-yellow-500/20 rounded-2xl p-4 sm:p-5 mb-4">
                <div className="flex items-center justify-between mb-2">
                  <div className="flex items-center gap-2">
                    <Star className="w-4 h-4 text-yellow-400 fill-yellow-400" />
                    <h5 className="text-sm font-bold text-white font-display">
                      {isUrdu ? 'ایلورا VIP لانچ لسٹ میں شامل ہوں' : 'Join the Exclusive ELORA VIP Launch List'}
                    </h5>
                  </div>
                  <span className="text-[10px] bg-yellow-500 text-slate-950 font-bold px-2 py-0.5 rounded">
                    25% Launch Discount
                  </span>
                </div>

                <p className="text-xs text-slate-300 mb-3">
                  {isUrdu 
                    ? 'سب سے پہلے ایلورا کا تجربہ کریں۔ پری رجسٹر کرنے والے صارفین کو پہلی سپلائی پر 25 فیصد ڈسکاؤنٹ اور ترجیحی ڈلیوری ملے گی۔'
                    : 'Be the first in Peshawar to receive the maiden bottling batch. Enjoy 25% launch savings and complimentary luxury glassware.'}
                </p>

                {waitlistSubmitted ? (
                  <div className="bg-emerald-950/80 border border-emerald-500/50 rounded-2xl p-3 text-center space-y-1">
                    <CheckCircle2 className="w-6 h-6 text-emerald-400 mx-auto" />
                    <p className="text-xs font-bold text-emerald-300">
                      {isUrdu ? 'مبارک ہو! آپ کا نام ایلورا VIP لسٹ میں شامل ہو گیا ہے۔' : 'Reserved! You are on the ELORA VIP Priority List.'}
                    </p>
                    <p className="text-[11px] text-slate-300">
                      Passcode: <strong className="font-mono text-yellow-400">ELORA-VIP-2026</strong> (Check WhatsApp/Email on launch day).
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleWaitlistSubmit} className="space-y-2.5">
                    {waitlistError && (
                      <p className="text-[11px] text-red-400 font-semibold">{waitlistError}</p>
                    )}
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
                      <input
                        type="text"
                        placeholder={isUrdu ? 'آپ کا نام' : 'Your Full Name'}
                        value={waitlistName}
                        onChange={(e) => setWaitlistName(e.target.value)}
                        className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:border-yellow-400 focus:outline-none"
                        required
                      />
                      <input
                        type="tel"
                        placeholder={isUrdu ? 'واٹس ایپ / فون نمبر' : 'Phone / WhatsApp'}
                        value={waitlistPhone}
                        onChange={(e) => setWaitlistPhone(e.target.value)}
                        className="px-3.5 py-2.5 rounded-xl bg-slate-950 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:border-yellow-400 focus:outline-none"
                        required
                      />
                      <button
                        type="submit"
                        className="px-4 py-2.5 rounded-xl bg-gradient-to-r from-yellow-500 to-amber-600 text-slate-950 font-bold text-xs hover:opacity-90 transition-opacity flex items-center justify-center gap-1 cursor-pointer"
                        id="elora-join-waitlist-btn"
                      >
                        <Send className="w-3.5 h-3.5" />
                        <span>{isUrdu ? 'ابھی ریزرو کریں' : 'Reserve Spot'}</span>
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>

            {/* Launch Status Banner */}
            <div className="pt-4 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
              <span className="flex items-center gap-1.5 font-mono text-yellow-400">
                <Clock className="w-3.5 h-3.5" />
                Target Launch: Autumn 2026
              </span>
              <button
                onClick={onOpenEloraModal}
                className="text-yellow-400 hover:text-white text-[11px] font-bold underline cursor-pointer"
              >
                {isUrdu ? 'ایلورا پریمیم تفصیلات اور ماڈل دیکھیں' : 'View Full Bottle Profile & VIP Form ↗'}
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

