import React from 'react';
import { LogoBrand } from './LogoBrand';
import { COMPANY_INFO } from '../data';
import { Language } from '../types';
import { getWhatsAppUrl, WHATSAPP_PHONE_DISPLAY } from '../lib/whatsapp';
import { 
  X, 
  ShieldCheck, 
  Building2, 
  MapPin, 
  Phone, 
  Mail, 
  Award, 
  CheckCircle2, 
  Factory, 
  ExternalLink,
  Sparkles,
  Layers
} from 'lucide-react';

interface CompanyProfileModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onOpenBranding: () => void;
  onOpenZeyno: () => void;
  onOpenElora: () => void;
}

export const CompanyProfileModal: React.FC<CompanyProfileModalProps> = ({
  isOpen,
  onClose,
  language,
  onOpenBranding,
  onOpenZeyno,
  onOpenElora,
}) => {
  if (!isOpen) return null;
  const isUrdu = language === 'ur';

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="bg-slate-950 rounded-[2.5rem] w-full max-w-2xl border border-slate-800 shadow-2xl overflow-hidden text-slate-200 max-h-[90vh] flex flex-col"
        role="dialog"
        aria-modal="true"
      >
        {/* Modal Header */}
        <div className="p-6 bg-gradient-to-r from-slate-900 via-sky-950/40 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-sky-500/10 border border-sky-500/20 flex items-center justify-center text-sky-400">
              <Building2 className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-display text-white">
                {isUrdu ? 'کَس فیوژن پرائیویٹ لمیٹڈ - برانڈ تعارف' : 'About CUSS FUSION PVT LTD'}
              </h3>
              <p className="text-xs text-slate-400 font-mono">
                Govt Reg No: {COMPANY_INFO.regNo} • Certified Mineral Water Manufacturer
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Content */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto">
          {/* Main Logo & Corporate Identity Card */}
          <div className="bg-slate-900/60 rounded-3xl p-6 border border-slate-800 flex flex-col sm:flex-row items-center gap-6 text-center sm:text-left">
            <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800/80 shadow-inner flex items-center justify-center">
              <LogoBrand size="lg" showRegNo={true} variant="full" />
            </div>
            
            <div className="space-y-2 flex-1">
              <div className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20">
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>SECP Registered Entity (Reg: {COMPANY_INFO.regNo})</span>
              </div>
              <h4 className="text-xl font-bold text-white font-display">
                CUSS FUSION PVT LTD
              </h4>
              <p className="text-xs text-slate-300 leading-relaxed">
                {isUrdu 
                  ? 'کَس فیوژن پرائیویٹ لمیٹڈ پاکستان میں پریمیم کوالٹی منرل واٹر کی مینوفیکچرنگ اور پرائیویٹ لیبل برانڈنگ میں ایک معتبر نام ہے۔ ہم پشاور اور خیبر پختونخوا کے قدرتی چشموں سے جدید ترین ٹیکنالوجی کے ذریعے خالص ترین پانی آپ تک پہنچاتے ہیں۔'
                  : 'CUSS FUSION PVT LTD is an official licensed mineral water bottling & private label contract packaging company based in Peshawar, Khyber Pakhtunkhwa. We produce consumer beverage brands and provide complete turnkey custom-branded water bottling for corporate clients.'}
              </p>
            </div>
          </div>

          {/* Core Brand Offerings */}
          <div className="space-y-3">
            <h5 className="text-xs font-bold text-slate-400 uppercase tracking-wider">
              {isUrdu ? 'ہمارے بنیادی برانڈز اور خدمات:' : 'Our Flagship Brands & Business Divisions:'}
            </h5>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {/* Brand 1: ZEYNO */}
              <div 
                onClick={() => { onClose(); onOpenZeyno(); }}
                className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-sky-500/50 transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-sky-400 font-display">ZEYNO™</span>
                  <span className="text-[9px] bg-sky-500/20 text-sky-300 font-bold px-1.5 py-0.5 rounded">Active</span>
                </div>
                <p className="text-[11px] text-slate-300 font-semibold mb-1">Pure Mineral Water</p>
                <p className="text-[10px] text-slate-400 line-clamp-2">
                  Iconic diamond-cut bottle in 500ml & 1.5L. Bestseller across Peshawar.
                </p>
              </div>

              {/* Brand 2: ELORA */}
              <div 
                onClick={() => { onClose(); onOpenElora(); }}
                className="p-4 rounded-2xl bg-slate-900/40 border border-yellow-500/30 hover:border-yellow-500/60 transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-yellow-400 font-display">ELORA™</span>
                  <span className="text-[9px] bg-yellow-500/20 text-yellow-300 font-bold px-1.5 py-0.5 rounded">Upcoming</span>
                </div>
                <p className="text-[11px] text-slate-300 font-semibold mb-1">The Essence of Purity</p>
                <p className="text-[10px] text-slate-400 line-clamp-2">
                  High alkaline pH 8.8+ luxury reserve in arched royal contoured bottles.
                </p>
              </div>

              {/* Brand 3: Custom Branding */}
              <div 
                onClick={() => { onClose(); onOpenBranding(); }}
                className="p-4 rounded-2xl bg-slate-900/40 border border-slate-800 hover:border-emerald-500/50 transition-all cursor-pointer group"
              >
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-bold text-emerald-400 font-display">We Bottle Your Brand</span>
                  <span className="text-[9px] bg-emerald-500/20 text-emerald-300 font-bold px-1.5 py-0.5 rounded">B2B</span>
                </div>
                <p className="text-[11px] text-slate-300 font-semibold mb-1">Custom Label Services</p>
                <p className="text-[10px] text-slate-400 line-clamp-2">
                  Turnkey private labeling for restaurants, wedding halls, offices & hotels.
                </p>
              </div>
            </div>
          </div>

          {/* Factory & Lab Standards */}
          <div className="bg-slate-900/40 rounded-2xl p-5 border border-slate-800 space-y-3">
            <h5 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Factory className="w-4 h-4 text-sky-400" />
              <span>{isUrdu ? 'مقام اور کوالٹی سرٹیفیکیشنز:' : 'Facility & Quality Standards:'}</span>
            </h5>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-slate-300">
              <div className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>Plot #48-B, Industrial Estate, Hayatabad, Peshawar, KP</span>
              </div>
              <div className="flex items-start gap-2">
                <Phone className="w-4 h-4 text-sky-400 shrink-0 mt-0.5" />
                <span>Direct Hotline: {COMPANY_INFO.whatsapp}</span>
              </div>
            </div>

            <div className="pt-2 border-t border-slate-800/80 flex flex-wrap gap-2">
              {COMPANY_INFO.standards.map((std, i) => (
                <span key={i} className="text-[10px] px-2.5 py-1 rounded-lg bg-slate-950 border border-slate-800 text-slate-300 font-medium">
                  ✓ {std}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Modal Footer */}
        <div className="p-4 bg-slate-900/60 border-t border-slate-800 flex items-center justify-between gap-3">
          <a
            href={getWhatsAppUrl('Hello CUSS FUSION PVT LTD, I would like to inquire about your mineral water products and private labeling.')}
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-colors flex items-center gap-1.5"
          >
            <span>Chat on WhatsApp ({WHATSAPP_PHONE_DISPLAY})</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>

          <button
            onClick={onClose}
            className="px-6 py-2 rounded-xl text-xs font-bold bg-slate-800 hover:bg-slate-700 text-white transition-colors cursor-pointer"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
};
