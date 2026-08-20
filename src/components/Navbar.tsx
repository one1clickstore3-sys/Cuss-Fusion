import React, { useState } from 'react';
import { LogoBrand } from './LogoBrand';
import { Language, UserProfile } from '../types';
import { useCart } from '../context/CartContext';
import { useMedia } from '../context/MediaContext';
import { WHATSAPP_PHONE_DISPLAY, getWhatsAppUrl } from '../lib/whatsapp';
import { 
  Sun, 
  Moon, 
  Globe, 
  Truck, 
  CalendarCheck, 
  Sliders, 
  Menu, 
  X, 
  Sparkles,
  Wifi,
  WifiOff,
  ShoppingBag,
  Building2,
  PhoneCall,
  MessageCircle,
  Users,
  Camera
} from 'lucide-react';

interface NavbarProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  user?: UserProfile;
  onOpenBiometric?: () => void;
  onOpenAccessibility: () => void;
  onOpenSubscription: () => void;
  onOpenTracker: () => void;
  onOpenCompanyProfile?: () => void;
  onOpenBranding?: () => void;
  onOpenCart?: () => void;
  onOpenWholesaler?: () => void;
  onOpenMarketer?: () => void;
  isDataSaver: boolean;
  setIsDataSaver: (val: boolean) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  language,
  setLanguage,
  isDarkMode,
  setIsDarkMode,
  onOpenAccessibility,
  onOpenSubscription,
  onOpenTracker,
  onOpenCompanyProfile,
  onOpenBranding,
  onOpenCart,
  onOpenWholesaler,
  onOpenMarketer,
  isDataSaver,
  setIsDataSaver,
}) => {
  const { itemCount } = useCart();
  const { openMediaModal } = useMedia();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isUrdu = language === 'ur';

  const navLinks = [
    { href: '#products-section', en: 'Our Waters', ur: 'ہمارے منرل واٹرز' },
    { href: '#branding-section', en: 'Custom Branding', ur: 'پرائیویٹ لیبلنگ' },
    { href: '#elora-launch', en: 'Elora Launch', ur: 'ایلورا لانچ' },
    { href: '#gallery-section', en: 'Photo Gallery', ur: 'فوٹو گیلری' },
    { href: '#factory-section', en: 'The Factory', ur: 'فیکٹری و پیوریفیکیشن' },
    { href: '#subscription-section', en: 'Subscription', ur: 'سبسکرپشن' },
    { href: '#minerals-section', en: 'Health Science', ur: 'طبی سائنس' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 transition-colors">
      {/* Top Banner with Registration & Direct WhatsApp Helpline */}
      <div className="bg-gradient-to-r from-slate-950 via-sky-950/60 to-slate-950 text-slate-300 text-xs py-1.5 px-4 sm:px-8 border-b border-slate-800/80">
        <div className="max-w-7xl mx-auto flex items-center justify-between gap-4">
          <div className="flex items-center gap-2.5 font-medium text-[11px]">
            <button
              onClick={onOpenCompanyProfile}
              className="bg-sky-500/10 hover:bg-sky-500/20 border border-sky-500/30 text-sky-400 px-2 py-0.5 rounded font-mono font-bold tracking-wider transition-colors cursor-pointer flex items-center gap-1.5"
              title="Click to view full SECP Registration & Profile"
            >
              <span>REG NO: 0293431</span>
              <span className="text-[9px] bg-sky-500/30 text-sky-200 px-1 rounded">Info</span>
            </button>
            <span className="hidden sm:inline text-slate-400">
              {isUrdu 
                ? 'پشاور اور خیبر پختونخوا: زینو (ZEYNO) منرل واٹر • عنقریب ایلورا (ELORA) • کسٹم پرائیویٹ لیبلنگ' 
                : 'Peshawar & KP: ZEYNO Mineral Water • Upcoming ELORA • Turnkey Custom Private Labeling'}
            </span>
          </div>

          <div className="flex items-center gap-3 text-[11px]">
            {/* Direct WhatsApp Call/Order Header CTA */}
            <a
              href={getWhatsAppUrl('Assalam-o-Alaikum CUSS FUSION, I want to inquire about mineral water orders / services.')}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 font-bold transition-all cursor-pointer shadow-sm"
              title="Click to Chat on WhatsApp: +92 302 9443537"
            >
              <MessageCircle className="w-3 h-3 text-emerald-400 animate-pulse" />
              <span>WhatsApp: {WHATSAPP_PHONE_DISPLAY}</span>
            </a>

            <div className="hidden lg:flex items-center gap-2 text-slate-400">
              <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
              <span>Cleanroom Active</span>
            </div>
            <span className="opacity-40 hidden lg:inline">|</span>
            <button
              onClick={() => setIsDataSaver(!isDataSaver)}
              className="flex items-center gap-1 opacity-90 hover:opacity-100 transition-opacity bg-slate-900 hover:bg-slate-800 border border-slate-800 px-2 py-0.5 rounded text-slate-300 cursor-pointer"
              title="Toggle Low-Bandwidth Data Saver Mode"
              id="toggle-data-saver-top"
            >
              {isDataSaver ? <WifiOff className="w-3 h-3 text-amber-300" /> : <Wifi className="w-3 h-3 text-emerald-400" />}
              <span className="hidden md:inline">{isDataSaver ? 'Data Saver: ON' : 'Data Saver'}</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          {/* Main Logo: CUSS FUSION PVT LTD */}
          <div className="flex items-center">
            <LogoBrand 
              size="md" 
              showRegNo={false} 
              variant="horizontal" 
              allowEdit={true}
              onClick={onOpenCompanyProfile} 
              className="hover:opacity-95 transition-opacity"
            />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-5 xl:gap-6 text-sm font-medium" aria-label="Main Navigation">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-slate-300 hover:text-white transition-colors py-1 relative hover:after:w-full after:w-0 after:h-0.5 after:bg-sky-400 after:absolute after:bottom-0 after:left-0 after:transition-all text-xs xl:text-sm"
              >
                {isUrdu ? link.ur : link.en}
              </a>
            ))}
          </nav>

          {/* Utility Buttons & Role Portals via WhatsApp */}
          <div className="flex items-center gap-2 sm:gap-2.5">
            {/* Edit Photos / Media Studio Button */}
            <button
              onClick={() => openMediaModal('logo')}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-sky-500/10 hover:bg-sky-500/20 text-sky-300 border border-sky-500/30 transition-all cursor-pointer"
              title="Change Logo, Bottle Photos & Gallery"
              id="nav-media-studio-btn"
            >
              <Camera className="w-3.5 h-3.5 text-sky-400" />
              <span>{isUrdu ? 'فوٹو اسٹوڈیو' : 'Photo Studio'}</span>
            </button>
            {/* Wholesaler Inquiries Button */}
            <button
              onClick={onOpenWholesaler}
              className="hidden lg:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-amber-500/10 hover:bg-amber-500/20 text-amber-300 border border-amber-500/30 transition-all cursor-pointer"
              title="Wholesale & Dealership via WhatsApp"
              id="nav-wholesaler-btn"
            >
              <Building2 className="w-3.5 h-3.5 text-amber-400" />
              <span>{isUrdu ? 'تھوک ڈیلرشپ' : 'Wholesale'}</span>
            </button>

            {/* Marketer Inquiries Button */}
            <button
              onClick={onOpenMarketer}
              className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-purple-500/10 hover:bg-purple-500/20 text-purple-300 border border-purple-500/30 transition-all cursor-pointer"
              title="Become an Affiliate / Marketer via WhatsApp"
              id="nav-marketer-btn"
            >
              <Users className="w-3.5 h-3.5 text-purple-400" />
              <span>{isUrdu ? 'مارکیٹر پارٹنر' : 'Marketer'}</span>
            </button>

            {/* Custom Branding Quick Action */}
            <button
              onClick={onOpenBranding}
              className="hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 transition-all cursor-pointer"
              title="We Bottle Your Brand"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isUrdu ? 'برانڈنگ سروس' : 'Private Label'}</span>
            </button>

            {/* Shopping Cart Button with Dynamic Badge */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-xl text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-sky-500/50 transition-all cursor-pointer shadow-sm"
              title="View Shopping Cart & Order on WhatsApp"
              id="nav-cart-btn"
            >
              <ShoppingBag className="w-4 h-4 text-sky-400" />
              {itemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-sky-500 text-slate-950 font-mono font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-slate-950 shadow-md animate-bounce">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Live Shipment Badge */}
            <button
              onClick={onOpenTracker}
              className="hidden md:flex items-center gap-2 px-3 py-1.5 rounded-xl text-xs font-semibold bg-slate-900/80 hover:bg-slate-800 text-sky-300 border border-slate-800 hover:border-sky-500/40 transition-all cursor-pointer shadow-sm"
              id="nav-live-tracker-btn"
            >
              <Truck className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
              <span>{isUrdu ? 'ٹریکر' : 'Live Shipment'}</span>
              <span className="flex h-2 w-2 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-sky-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-sky-500"></span>
              </span>
            </button>

            {/* Language Switcher */}
            <button
              onClick={() => setLanguage(language === 'en' ? 'ur' : 'en')}
              className="flex items-center gap-1.5 px-2.5 py-1.5 rounded-xl text-xs font-bold text-slate-300 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition-colors cursor-pointer"
              title="Toggle English / اردو"
              id="nav-language-toggle"
            >
              <Globe className="w-3.5 h-3.5 text-sky-400" />
              <span>{language === 'en' ? 'اردو' : 'EN'}</span>
            </button>

            {/* Accessibility Settings */}
            <button
              onClick={onOpenAccessibility}
              className="p-2 rounded-xl text-slate-300 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition-colors cursor-pointer"
              title="Accessibility & Display Settings"
              aria-label="Accessibility Settings"
              id="nav-accessibility-btn"
            >
              <Sliders className="w-4 h-4" />
            </button>

            {/* Dark/Light Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              className="p-2 rounded-xl text-slate-300 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 transition-colors cursor-pointer"
              title={isDarkMode ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
              aria-label="Toggle Theme"
              id="nav-dark-mode-toggle"
            >
              {isDarkMode ? <Sun className="w-4 h-4 text-yellow-400" /> : <Moon className="w-4 h-4 text-sky-300" />}
            </button>

            {/* Direct WhatsApp Quick Order CTA */}
            <a
              href={getWhatsAppUrl('Assalam-o-Alaikum, I would like to place an order for ZEYNO / ELORA Mineral Water in Peshawar.')}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:flex items-center gap-1.5 px-3.5 py-2 rounded-xl text-xs font-bold bg-emerald-600 hover:bg-emerald-500 text-white transition-all shadow-md shadow-emerald-950/40 cursor-pointer"
              id="nav-whatsapp-order-btn"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>{isUrdu ? 'واٹس ایپ آرڈر' : 'WhatsApp Order'}</span>
            </a>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="lg:hidden p-2 rounded-xl text-slate-300 bg-slate-900 border border-slate-800"
              aria-label="Open Mobile Menu"
              id="mobile-menu-toggle-btn"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden border-t border-slate-800 bg-slate-950/95 backdrop-blur-md px-4 py-4 space-y-3 animate-in fade-in duration-150">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileMenuOpen(false)}
              className="block px-3 py-2 rounded-xl text-sm font-semibold text-slate-200 hover:bg-slate-900 hover:text-sky-400"
            >
              {isUrdu ? link.ur : link.en}
            </a>
          ))}
          <div className="pt-2 border-t border-slate-800 flex flex-col gap-2">
            {/* WhatsApp Direct Order Button */}
            <a
              href={getWhatsAppUrl('Assalam-o-Alaikum CUSS FUSION, I want to place a mineral water order via WhatsApp.')}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-emerald-600 text-white shadow-lg"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Order via WhatsApp ({WHATSAPP_PHONE_DISPLAY})</span>
            </a>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                openMediaModal('logo');
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-sky-500/20 text-sky-300 border border-sky-500/40"
            >
              <Camera className="w-4 h-4 text-sky-400" />
              <span>📸 Edit Logo, Bottle Photos & Gallery</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCart && onOpenCart();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-sky-600 text-white"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>View Shopping Cart ({itemCount} items)</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenWholesaler && onOpenWholesaler();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-amber-500/10 text-amber-300 border border-amber-500/30"
            >
              <Building2 className="w-4 h-4" />
              <span>Wholesaler & Dealership Inquiries</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenMarketer && onOpenMarketer();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-purple-500/10 text-purple-300 border border-purple-500/30"
            >
              <Users className="w-4 h-4" />
              <span>Become a Marketer / Affiliate</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenBranding && onOpenBranding();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-yellow-500/10 text-yellow-400 border border-yellow-500/30"
            >
              <Sparkles className="w-4 h-4" />
              <span>We Bottle Your Brand (Private Label)</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCompanyProfile && onOpenCompanyProfile();
              }}
              className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-bold bg-slate-900 text-slate-200 border border-slate-800"
            >
              <span>About CUSS FUSION PVT LTD (Reg: 0293431)</span>
            </button>

            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenTracker();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-slate-900 text-sky-400 border border-slate-800"
            >
              <Truck className="w-4 h-4 text-sky-400" />
              <span>{isUrdu ? 'لائیو ڈلیوری ٹریک کریں' : 'Track Current Shipment'}</span>
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSubscription();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-slate-800 text-white"
            >
              <CalendarCheck className="w-4 h-4" />
              <span>{isUrdu ? 'ماہانہ سبسکرپشن منتخب کریں' : 'Monthly Deliveries'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
