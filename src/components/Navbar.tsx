import React, { useState } from 'react';
import { LogoBrand } from './LogoBrand';
import { Language, UserProfile } from '../types';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { 
  Sun, 
  Moon, 
  Globe, 
  Fingerprint, 
  Truck, 
  CalendarCheck, 
  Sliders, 
  Menu, 
  X, 
  ShieldCheck,
  Sparkles,
  Wifi,
  WifiOff,
  ShoppingBag,
  User,
  Building2,
  Lock
} from 'lucide-react';

interface NavbarProps {
  language: Language;
  setLanguage: (lang: Language) => void;
  isDarkMode: boolean;
  setIsDarkMode: (val: boolean) => void;
  user: UserProfile;
  onOpenBiometric: () => void;
  onOpenAccessibility: () => void;
  onOpenSubscription: () => void;
  onOpenTracker: () => void;
  onOpenCompanyProfile?: () => void;
  onOpenBranding?: () => void;
  onOpenCart?: () => void;
  onOpenAuth?: () => void;
  onOpenAccount?: () => void;
  onOpenAdmin?: () => void;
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
  user: userProp,
  onOpenBiometric,
  onOpenAccessibility,
  onOpenSubscription,
  onOpenTracker,
  onOpenCompanyProfile,
  onOpenBranding,
  onOpenCart,
  onOpenAuth,
  onOpenAccount,
  onOpenAdmin,
  onOpenWholesaler,
  onOpenMarketer,
  isDataSaver,
  setIsDataSaver,
}) => {
  const { user, profile, isAdmin, isWholesaler, isMarketer } = useAuth();
  const { itemCount } = useCart();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isUrdu = language === 'ur';

  const navLinks = [
    { href: '#products-section', en: 'Our Waters', ur: 'ہمارے منرل واٹرز' },
    { href: '#branding-section', en: 'Custom Branding', ur: 'پرائیویٹ لیبلنگ' },
    { href: '#elora-launch', en: 'Elora Launch', ur: 'ایلورا لانچ' },
    { href: '#factory-section', en: 'The Factory', ur: 'فیکٹری و پیوریفیکیشن' },
    { href: '#subscription-section', en: 'Subscription', ur: 'سبسکرپشن' },
    { href: '#minerals-section', en: 'Health Science', ur: 'طبی سائنس' },
  ];

  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800 transition-colors">
      {/* Top Banner with Registration & Purity Guarantee */}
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
            {isAdmin && (
              <button
                onClick={onOpenAdmin}
                className="flex items-center gap-1.5 px-2 py-0.5 rounded bg-purple-500/20 text-purple-300 border border-purple-500/40 font-bold hover:bg-purple-500/30 transition-colors cursor-pointer"
              >
                <ShieldCheck className="w-3 h-3 text-purple-400" />
                <span>Admin Hub</span>
              </button>
            )}

            {isWholesaler && (
              <button
                onClick={onOpenWholesaler}
                className="hidden md:flex items-center gap-1.5 px-2 py-0.5 rounded bg-yellow-500/20 text-yellow-300 border border-yellow-500/40 font-bold hover:bg-yellow-500/30 transition-colors cursor-pointer"
              >
                <Building2 className="w-3 h-3 text-yellow-400" />
                <span>Wholesale Portal</span>
              </button>
            )}

            <div className="hidden lg:flex items-center gap-2 text-slate-400">
              <div className="w-2 h-2 rounded-full bg-emerald-500"></div>
              <span>Plant & Cleanroom Operational</span>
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
          {/* Main Logo from Reference Image 2: CUSS FUSION PVT LTD */}
          <div className="flex items-center">
            <LogoBrand 
              size="md" 
              showRegNo={false} 
              variant="horizontal" 
              onClick={onOpenCompanyProfile} 
              className="hover:opacity-95 transition-opacity"
            />
          </div>

          {/* Desktop Navigation Links */}
          <nav className="hidden lg:flex items-center gap-6 text-sm font-medium" aria-label="Main Navigation">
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

          {/* Utility Buttons & Sleek Controls */}
          <div className="flex items-center gap-2 sm:gap-3">
            {/* Custom Branding Quick Action */}
            <button
              onClick={onOpenBranding}
              className="hidden xl:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold bg-yellow-500/10 hover:bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 transition-all cursor-pointer"
              title="We Bottle Your Brand"
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>{isUrdu ? 'برانڈنگ سروس' : 'Private Label'}</span>
            </button>

            {/* Shopping Cart Button with Dynamic Badge */}
            <button
              onClick={onOpenCart}
              className="relative p-2.5 rounded-xl text-slate-200 bg-slate-900/90 hover:bg-slate-800 border border-slate-800 hover:border-sky-500/50 transition-all cursor-pointer shadow-sm"
              title="View Shopping Cart"
              id="nav-cart-btn"
            >
              <ShoppingBag className="w-4 h-4 text-sky-400" />
              {itemCount > 0 && (
                <span className="absolute -top-1.5 -right-1.5 bg-sky-500 text-slate-950 font-mono font-bold text-[10px] w-5 h-5 rounded-full flex items-center justify-center border-2 border-slate-950 shadow-md">
                  {itemCount}
                </span>
              )}
            </button>

            {/* Live Shipment Badge */}
            <button
              onClick={onOpenTracker}
              className="hidden sm:flex items-center gap-2 px-3.5 py-1.5 rounded-xl text-xs font-semibold bg-slate-900/80 hover:bg-slate-800 text-sky-300 border border-slate-800 hover:border-sky-500/40 transition-all cursor-pointer shadow-sm"
              id="nav-live-tracker-btn"
            >
              <Truck className="w-3.5 h-3.5 text-sky-400 animate-pulse" />
              <span>{isUrdu ? 'لائیو ٹریکر' : 'Live Shipment'}</span>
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

            {/* User Account / Sign In CTA */}
            {user ? (
              <button
                onClick={onOpenAccount}
                className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-sky-500/40 text-slate-200 transition-all cursor-pointer"
                id="nav-user-account-btn"
                title="Open Account Dashboard"
              >
                <div className="w-6 h-6 rounded-full bg-sky-500/20 text-sky-400 font-bold flex items-center justify-center text-[10px]">
                  {profile?.fullName ? profile.fullName.charAt(0).toUpperCase() : 'U'}
                </div>
                <span className="text-xs font-semibold hidden md:inline truncate max-w-[90px]">
                  {profile?.fullName?.split(' ')[0] || 'Account'}
                </span>
              </button>
            ) : (
              <button
                onClick={onOpenAuth}
                className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-slate-900 hover:bg-slate-800 border border-slate-800 text-sky-400 hover:text-white font-bold text-xs transition-all cursor-pointer"
                id="nav-signin-btn"
              >
                <User className="w-3.5 h-3.5" />
                <span>{isUrdu ? 'لاگ ان' : 'Sign In'}</span>
              </button>
            )}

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

            {/* Deliveries Quick CTA */}
            <button
              onClick={onOpenSubscription}
              className="hidden md:flex items-center gap-1.5 px-4 py-2 rounded-xl text-xs font-bold bg-sky-600 hover:bg-sky-500 text-white transition-all shadow-md shadow-sky-900/30 cursor-pointer"
              id="nav-subscription-btn"
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>{isUrdu ? 'ماہانہ پلان' : 'Subscriptions'}</span>
            </button>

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
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCart && onOpenCart();
              }}
              className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl text-xs font-bold bg-sky-600 text-white"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>View Shopping Cart ({itemCount})</span>
            </button>
            {user ? (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAccount && onOpenAccount();
                }}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-bold bg-slate-900 text-sky-400 border border-slate-800"
              >
                <User className="w-4 h-4" />
                <span>My Account ({profile?.fullName || 'Customer'})</span>
              </button>
            ) : (
              <button
                onClick={() => {
                  setMobileMenuOpen(false);
                  onOpenAuth && onOpenAuth();
                }}
                className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-bold bg-slate-900 text-sky-400 border border-slate-800"
              >
                <User className="w-4 h-4" />
                <span>Sign In / Register</span>
              </button>
            )}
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
                onOpenBranding && onOpenBranding();
              }}
              className="w-full flex items-center justify-center gap-2 py-2 rounded-xl text-xs font-bold bg-yellow-500/10 text-yellow-400 border border-yellow-500/30"
            >
              <Sparkles className="w-4 h-4" />
              <span>We Bottle Your Brand (Private Label)</span>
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
              <span>{isUrdu ? 'ماہانہ سبسکرپشن منتخب کریں' : 'Manage Monthly Deliveries'}</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
