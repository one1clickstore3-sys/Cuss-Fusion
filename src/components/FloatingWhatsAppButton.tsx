import React, { useState, useRef, useEffect } from 'react';
import { Language } from '../types';
import { 
  WHATSAPP_PHONE_DISPLAY, 
  WHATSAPP_PHONE_RAW,
  getWhatsAppUrl, 
  openWhatsApp 
} from '../lib/whatsapp';
import { 
  MessageCircle, 
  X, 
  Send, 
  Sparkles, 
  ShoppingBag, 
  Building2, 
  Truck, 
  Headphones, 
  ChevronUp, 
  PhoneCall,
  Clock,
  ShieldCheck
} from 'lucide-react';

interface FloatingWhatsAppButtonProps {
  language: Language;
}

export const FloatingWhatsAppButton: React.FC<FloatingWhatsAppButtonProps> = ({
  language,
}) => {
  const isUrdu = language === 'ur';
  const [isOpen, setIsOpen] = useState(false);
  const [customQuery, setCustomQuery] = useState('');
  const [showTooltip, setShowTooltip] = useState(true);
  const menuRef = useRef<HTMLDivElement>(null);

  // Auto-hide initial tooltip after 8 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(false);
    }, 8000);
    return () => clearTimeout(timer);
  }, []);

  // Close menu on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    if (isOpen) {
      document.addEventListener('mousedown', handleClickOutside);
    }
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [isOpen]);

  const quickOptions = [
    {
      id: 'order',
      icon: ShoppingBag,
      title: isUrdu ? 'پانی کا آرڈر دیں' : 'Order ZEYNO Mineral Water',
      subtitle: isUrdu ? '500ml، 1.5L، 19L ہوم و آفس ڈلیوری' : '500ml, 1.5L & 19L Bottles Delivery',
      color: 'hover:border-sky-500 hover:bg-sky-500/10 text-sky-400',
      message: 'Assalam-o-Alaikum, I would like to place an order for ZEYNO Natural Mineral Water for delivery in Peshawar/KP.',
    },
    {
      id: 'branding',
      icon: Sparkles,
      title: isUrdu ? 'کسٹم برانڈنگ اور پرائیویٹ لیبل' : 'Custom Branding / Private Label',
      subtitle: isUrdu ? 'اپنے برانڈ، ریسٹورنٹ یا ہوٹل کا پانی' : 'Turnkey Custom Logo Bottles & Foil Labels',
      color: 'hover:border-yellow-500 hover:bg-yellow-500/10 text-yellow-400',
      message: 'Assalam-o-Alaikum, I am inquiring about CUSS FUSION Custom Private Labeling ("We Bottle Your Brand"). Please share quotation and catalog.',
    },
    {
      id: 'wholesale',
      icon: Building2,
      title: isUrdu ? 'ہول سیل ڈیلرشپ و بلک سپلائی' : 'Wholesale / Dealership Rates',
      subtitle: isUrdu ? 'ڈسٹری بیوشن اور کمرشل نرخ' : 'Bulk Cartons & Regional Distribution',
      color: 'hover:border-purple-500 hover:bg-purple-500/10 text-purple-400',
      message: 'Assalam-o-Alaikum, I want to inquire about wholesale dealership terms and bulk commercial rates for ZEYNO and ELORA waters.',
    },
    {
      id: 'support',
      icon: Truck,
      title: isUrdu ? 'آرڈر ٹریکنگ اور فوری سپورٹ' : 'Track Order / Dispatch Support',
      subtitle: isUrdu ? 'ڈلیوری وین کی معلومات حاصل کریں' : 'Live Delivery Van Status & Customer Care',
      color: 'hover:border-emerald-500 hover:bg-emerald-500/10 text-emerald-400',
      message: 'Assalam-o-Alaikum, I need assistance with my current order delivery status in Peshawar.',
    },
  ];

  const handleSelectOption = (msg: string) => {
    openWhatsApp(msg);
    setIsOpen(false);
  };

  const handleSendCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customQuery.trim()) {
      openWhatsApp('Assalam-o-Alaikum, I would like to talk to CUSS FUSION Sales & Support.');
    } else {
      openWhatsApp(customQuery.trim());
    }
    setCustomQuery('');
    setIsOpen(false);
  };

  return (
    <div 
      ref={menuRef} 
      className="fixed bottom-5 right-5 z-40 flex flex-col items-end print:hidden"
      id="floating-whatsapp-container"
    >
      {/* Quick Action Popup / Chat Drawer */}
      {isOpen && (
        <div 
          className="mb-3 w-80 sm:w-96 bg-slate-900/95 backdrop-blur-xl border border-slate-700/80 rounded-3xl shadow-2xl overflow-hidden text-white animate-in fade-in slide-in-from-bottom-4 duration-200"
          role="dialog"
          aria-label="WhatsApp Sales and Support Menu"
        >
          {/* Header */}
          <div className="bg-gradient-to-r from-emerald-600 via-teal-600 to-emerald-700 p-4 relative text-white">
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="absolute top-3.5 right-3.5 p-1.5 rounded-full bg-black/20 hover:bg-black/40 text-white transition-colors cursor-pointer"
              aria-label="Close WhatsApp Menu"
            >
              <X className="w-4 h-4" />
            </button>

            <div className="flex items-center gap-3">
              <div className="relative">
                <div className="w-11 h-11 rounded-2xl bg-white/10 border border-white/20 flex items-center justify-center shadow-inner">
                  <MessageCircle className="w-6 h-6 text-white" />
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-400 border-2 border-slate-900 rounded-full animate-pulse" />
              </div>

              <div>
                <div className="flex items-center gap-1.5">
                  <h4 className="text-sm font-bold tracking-tight">
                    {isUrdu ? 'کس فیوژن سیلز اور سپورٹ' : 'CUSS FUSION Official Desk'}
                  </h4>
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-200" />
                </div>
                <p className="text-[11px] text-emerald-100/90 font-mono">
                  {WHATSAPP_PHONE_DISPLAY}
                </p>
                <div className="flex items-center gap-1.5 mt-0.5 text-[10px] text-emerald-200">
                  <Clock className="w-3 h-3" />
                  <span>{isUrdu ? 'آن لائن • فوری جواب' : 'Active Now • Typical reply < 5 mins'}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Quick Action Options */}
          <div className="p-3.5 space-y-2 max-h-[320px] overflow-y-auto">
            <div className="text-[10px] font-bold text-slate-400 uppercase tracking-wider px-1">
              {isUrdu ? 'فوری موضوع منتخب کریں:' : 'Select Inquiry Topic:'}
            </div>

            <div className="space-y-1.5">
              {quickOptions.map((opt) => {
                const IconComponent = opt.icon;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => handleSelectOption(opt.message)}
                    className={`w-full p-2.5 rounded-2xl bg-slate-950/60 border border-slate-800 text-left transition-all flex items-center gap-3 cursor-pointer group ${opt.color}`}
                  >
                    <div className="p-2 rounded-xl bg-slate-900 border border-slate-800 shrink-0 group-hover:scale-105 transition-transform">
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="text-xs font-bold text-slate-100 group-hover:text-white truncate">
                        {opt.title}
                      </div>
                      <div className="text-[10px] text-slate-400 truncate">
                        {opt.subtitle}
                      </div>
                    </div>
                    <ChevronUp className="w-3.5 h-3.5 text-slate-500 rotate-90 shrink-0 group-hover:text-white transition-colors" />
                  </button>
                );
              })}
            </div>
          </div>

          {/* Custom Message Input Form */}
          <form onSubmit={handleSendCustom} className="p-3 bg-slate-950/80 border-t border-slate-800">
            <div className="relative flex items-center">
              <input
                type="text"
                value={customQuery}
                onChange={(e) => setCustomQuery(e.target.value)}
                placeholder={isUrdu ? 'اپنا پیغام یہاں لکھیں...' : 'Type custom message...'}
                className="w-full pl-3 pr-10 py-2 rounded-xl bg-slate-900 border border-slate-700 text-xs text-white placeholder:text-slate-500 focus:outline-none focus:border-emerald-500"
              />
              <button
                type="submit"
                className="absolute right-1.5 p-1.5 rounded-lg bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold transition-colors cursor-pointer"
                title="Send to WhatsApp"
              >
                <Send className="w-3.5 h-3.5" />
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Persistent Floating Tooltip Banner (Shown periodically or until dismissed) */}
      {!isOpen && showTooltip && (
        <div className="mb-2.5 hidden sm:flex items-center gap-2 bg-slate-900/90 text-white px-3.5 py-1.5 rounded-full border border-emerald-500/40 shadow-xl backdrop-blur-md text-xs font-medium animate-bounce duration-1000">
          <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
          <span>
            {isUrdu ? 'واٹس ایپ پر فوری رابطہ کریں' : 'Need fast help? Chat on WhatsApp'}
          </span>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              setShowTooltip(false);
            }}
            className="text-slate-400 hover:text-white ml-1 p-0.5 rounded"
            aria-label="Dismiss tooltip"
          >
            <X className="w-3 h-3" />
          </button>
        </div>
      )}

      {/* Main Floating Trigger Button */}
      <button
        id="floating-whatsapp-btn"
        type="button"
        onClick={() => {
          setIsOpen(!isOpen);
          setShowTooltip(false);
        }}
        className="group relative flex items-center gap-2.5 p-3.5 sm:px-4 sm:py-3.5 rounded-full bg-gradient-to-r from-emerald-500 via-emerald-600 to-teal-500 hover:from-emerald-400 hover:to-teal-400 text-white shadow-2xl shadow-emerald-950/80 hover:shadow-emerald-500/40 transform hover:-translate-y-1 transition-all duration-200 cursor-pointer border border-emerald-400/40 focus:outline-none focus:ring-4 focus:ring-emerald-500/30"
        aria-label="Open WhatsApp Quick Action Desk"
      >
        {/* Pulsing ring */}
        <span className="absolute -inset-1 rounded-full bg-emerald-500/30 blur-sm group-hover:bg-emerald-400/50 animate-pulse" />

        <div className="relative flex items-center justify-center">
          <MessageCircle className="w-6 h-6 sm:w-6 sm:h-6 text-white shrink-0 group-hover:rotate-12 transition-transform duration-300" />
          <span className="absolute -top-1 -right-1 flex h-2.5 w-2.5">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-300"></span>
          </span>
        </div>

        {/* Text for desktop */}
        <div className="hidden sm:flex flex-col text-left pr-1 relative">
          <span className="text-[11px] font-bold leading-tight tracking-wide">
            {isUrdu ? 'واٹس ایپ ہیلپ لائن' : 'WhatsApp Support'}
          </span>
          <span className="text-[9px] text-emerald-100 font-mono">
            {WHATSAPP_PHONE_DISPLAY}
          </span>
        </div>
      </button>
    </div>
  );
};
