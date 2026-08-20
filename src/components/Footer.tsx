import React from 'react';
import { Language } from '../types';
import { LogoBrand } from './LogoBrand';
import { COMPANY_INFO } from '../data';
import { useMedia } from '../context/MediaContext';
import { 
  MapPin, 
  Phone, 
  Mail, 
  ShieldCheck, 
  Award, 
  MessageSquare, 
  ExternalLink, 
  Heart,
  Droplets,
  Clock,
  Camera,
  Sparkles
} from 'lucide-react';

interface FooterProps {
  language: Language;
  onOpenShipmentTracker: () => void;
  onOpenSubscription: () => void;
}

export const Footer: React.FC<FooterProps> = ({
  language,
  onOpenShipmentTracker,
  onOpenSubscription,
}) => {
  const { openMediaModal } = useMedia();
  const isUrdu = language === 'ur';

  return (
    <footer className="bg-slate-950 text-slate-400 border-t border-slate-800 transition-colors">
      {/* Top Banner with Direct WhatsApp Hotline */}
      <div className="bg-slate-900/60 border-b border-slate-800 text-white py-6 px-4 backdrop-blur-sm">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4 text-center md:text-left">
          <div>
            <span className="text-[10px] uppercase font-mono font-bold bg-sky-500/10 text-sky-400 border border-sky-500/20 px-2.5 py-1 rounded-full">
              Instant Doorstep Dispatch
            </span>
            <h3 className="text-lg sm:text-xl font-bold font-display mt-2 text-white">
              {isUrdu 
                ? 'پشاور بھر میں منرل واٹر ڈلیوری کے لیے ابھی رابطہ کریں' 
                : 'Need Express Water Delivery Anywhere in Peshawar Today?'}
            </h3>
          </div>

          <div className="flex items-center gap-3">
            <a
              href={`https://wa.me/${COMPANY_INFO.whatsapp.replace(/[^0-9]/g, '')}?text=Hello%20Cuss%20Fusion,%20I%20want%20to%20order%20Zeyno%20Mineral%20Water`}
              target="_blank"
              rel="noopener noreferrer"
              className="px-5 py-2.5 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center gap-2 shadow-lg shadow-emerald-950 transition-all cursor-pointer"
            >
              <MessageSquare className="w-4 h-4 fill-white" />
              <span>WhatsApp Direct: {COMPANY_INFO.whatsapp}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Links */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8 lg:gap-10">
          {/* Column 1: Brand Info & Reg Details */}
          <div className="lg:col-span-2 space-y-4">
            <div className="inline-block bg-slate-900/60 p-3 rounded-2xl border border-slate-800">
              <LogoBrand size="sm" variant="horizontal" showRegNo={true} allowEdit={true} />
            </div>

            <p className="text-xs text-slate-400 leading-relaxed max-w-sm">
              {isUrdu ? (
                <span className="font-urdu leading-loose">
                  کَس فیوژن پرائیویٹ لمیٹڈ (رجسٹریشن نمبر: 0293431)۔ 
                  خیبر پختونخوا کا جدید ترین منرل واٹر پلانٹ جو زینو (ZEYNO) اور عنقریب ایلورا (ELORA) تیار کرتا ہے۔
                </span>
              ) : (
                <>
                  CUSS FUSION PVT LTD (REG NO: 0293431) is dedicated to elevating everyday health and athletic vitality through certified mineral waters, zero-contact bottling, and scheduled smart deliveries.
                </>
              )}
            </p>

            <div className="space-y-1.5 text-xs text-slate-400">
              <p className="flex items-start gap-2">
                <MapPin className="w-4 h-4 text-yellow-500 shrink-0 mt-0.5" />
                <span>{COMPANY_INFO.location}</span>
              </p>
              <p className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-sky-400 shrink-0" />
                <span>Hotline: {COMPANY_INFO.phone}</span>
              </p>
              <p className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>{COMPANY_INFO.email}</span>
              </p>
            </div>
          </div>

          {/* Column 2: Waters */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Our Mineral Waters</h4>
            <ul className="space-y-2 text-xs text-slate-400">
              <li>
                <a href="#products-section" className="hover:text-sky-400 transition-colors">
                  ZEYNO 19L Dispenser Bottles
                </a>
              </li>
              <li>
                <a href="#products-section" className="hover:text-sky-400 transition-colors">
                  ZEYNO 1.5L Family Carton (6-pack)
                </a>
              </li>
              <li>
                <a href="#products-section" className="hover:text-sky-400 transition-colors">
                  ZEYNO 500ml Everyday (24-pack)
                </a>
              </li>
              <li>
                <a href="#products-section" className="hover:text-yellow-400 transition-colors flex items-center gap-1 font-semibold text-yellow-400">
                  <span>ELORA Luxury Alkaline</span>
                  <span className="text-[9px] bg-yellow-500/20 text-yellow-300 px-1.5 py-0.2 rounded">SOON</span>
                </a>
              </li>
              <li>
                <a href="#minerals-section" className="hover:text-sky-400 transition-colors">
                  Water Quality & Mineral Labs
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Peshawar Delivery Zones */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Peshawar Delivery Hubs</h4>
            <ul className="space-y-1.5 text-xs text-slate-400">
              <li>Hayatabad (All Phases 1 - 7)</li>
              <li>University Road & Islamia Campus</li>
              <li>Saddar & Peshawar Cantonment</li>
              <li>Gulbahar, Hashtnagri & Nishtarabad</li>
              <li>Warsak Road & Ring Road</li>
              <li>Daily 2-Hour Express Route</li>
            </ul>
          </div>

          {/* Column 4: Certifications & Quality Guarantee */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-white">Certifications & Standards</h4>
            <div className="space-y-2 text-xs text-slate-400">
              <div className="p-3 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-1">
                <p className="font-bold text-white flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  PSQCA CM/L-1842
                </p>
                <p className="text-[11px] text-slate-400">Pakistan Standards Authority license.</p>
              </div>

              <div className="p-3 rounded-2xl bg-slate-900/40 border border-slate-800 space-y-1">
                <p className="font-bold text-white flex items-center gap-1.5">
                  <Award className="w-3.5 h-3.5 text-yellow-400" />
                  PCRWR Lab Tested
                </p>
                <p className="text-[11px] text-slate-400">Verified Total Dissolved Solids & purity.</p>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>
            © {new Date().getFullYear()} <strong className="text-slate-300">CUSS FUSION PVT LTD</strong> (Reg: 0293431). All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <button
              onClick={() => openMediaModal('logo')}
              className="text-sky-400 hover:text-sky-300 font-semibold flex items-center gap-1 cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Photo & Logo Studio</span>
            </button>
            <span>•</span>
            <button onClick={onOpenSubscription} className="hover:text-slate-300 cursor-pointer">
              Manage Subscription
            </button>
            <span>•</span>
            <button onClick={onOpenShipmentTracker} className="hover:text-slate-300 cursor-pointer">
              Live Fleet Status
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};
