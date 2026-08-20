import React, { useState, useEffect } from 'react';
import { Language, UserProfile, FirestoreOrder } from './types';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FactoryStory } from './components/FactoryStory';
import { ProductsShowcase } from './components/ProductsShowcase';
import { CustomBrandingSection } from './components/CustomBrandingSection';
import { HealthBenefits } from './components/HealthBenefits';
import { SubscriptionTracker } from './components/SubscriptionTracker';
import { LiveShipmentModal } from './components/LiveShipmentModal';
import { BiometricModal } from './components/BiometricModal';
import { AccessibilityModal } from './components/AccessibilityModal';
import { CompanyProfileModal } from './components/CompanyProfileModal';
import { CustomBrandingModal } from './components/CustomBrandingModal';
import { ZeynoShowcaseModal } from './components/ZeynoShowcaseModal';
import { EloraShowcaseModal } from './components/EloraShowcaseModal';
import { FloatingWhatsAppButton } from './components/FloatingWhatsAppButton';
import { Footer } from './components/Footer';

// Production Firebase Commerce Modals
import { useCart } from './context/CartContext';
import { useAuth } from './context/AuthContext';
import { initUTMTracking } from './lib/utm';
import { CartDrawer } from './components/CartDrawer';
import { CheckoutModal } from './components/CheckoutModal';
import { OrderConfirmationModal } from './components/OrderConfirmationModal';
import { AuthModal } from './components/AuthModal';
import { CustomerAccountModal } from './components/CustomerAccountModal';
import { WholesalerApplicationModal } from './components/WholesalerApplicationModal';
import { MarketerApplicationModal } from './components/MarketerApplicationModal';
import { WholesalerDashboardModal } from './components/WholesalerDashboardModal';
import { MarketerDashboardModal } from './components/MarketerDashboardModal';
import { AdminDashboardModal } from './components/AdminDashboardModal';

export default function App() {
  // Global State - Default to Sleek Interface Dark Theme
  const [language, setLanguage] = useState<Language>('en');
  const [isDarkMode, setIsDarkMode] = useState<boolean>(true);
  const [fontScale, setFontScale] = useState<'sm' | 'md' | 'lg' | 'xl'>('md');
  const [isHighContrast, setIsHighContrast] = useState<boolean>(false);
  const [isDataSaver, setIsDataSaver] = useState<boolean>(false);

  // Cart Context
  const { isCartOpen, setIsCartOpen } = useCart();
  const { user: authUser } = useAuth();

  // Modals state
  const [isTrackerOpen, setIsTrackerOpen] = useState<boolean>(false);
  const [isBiometricOpen, setIsBiometricOpen] = useState<boolean>(false);
  const [isAccessibilityOpen, setIsAccessibilityOpen] = useState<boolean>(false);
  const [isCompanyProfileOpen, setIsCompanyProfileOpen] = useState<boolean>(false);
  const [isCustomBrandingOpen, setIsCustomBrandingOpen] = useState<boolean>(false);
  const [isZeynoModalOpen, setIsZeynoModalOpen] = useState<boolean>(false);
  const [isEloraModalOpen, setIsEloraModalOpen] = useState<boolean>(false);

  // E-Commerce & Role Dashboard Modals
  const [isCheckoutOpen, setIsCheckoutOpen] = useState<boolean>(false);
  const [isConfirmationOpen, setIsConfirmationOpen] = useState<boolean>(false);
  const [confirmedOrder, setConfirmedOrder] = useState<FirestoreOrder | null>(null);
  const [isAuthOpen, setIsAuthOpen] = useState<boolean>(false);
  const [isAccountOpen, setIsAccountOpen] = useState<boolean>(false);
  const [isWholesalerAppOpen, setIsWholesalerAppOpen] = useState<boolean>(false);
  const [isMarketerAppOpen, setIsMarketerAppOpen] = useState<boolean>(false);
  const [isWholesalerDashOpen, setIsWholesalerDashOpen] = useState<boolean>(false);
  const [isMarketerDashOpen, setIsMarketerDashOpen] = useState<boolean>(false);
  const [isAdminDashOpen, setIsAdminDashOpen] = useState<boolean>(false);

  // Initialize UTM Attribution Tracker
  useEffect(() => {
    initUTMTracking();
  }, []);

  // Authenticated User State with Peshawar Address & Cloud Sync
  const [user, setUser] = useState<UserProfile>({
    name: 'Hamza Khan',
    email: 'hamza.k@cussfusion.com',
    phone: '+92 333 9182736',
    address: 'House #14, Street 9, Sector K-2',
    area: 'Hayatabad, Peshawar',
    isBiometricEnabled: true,
    biometricType: 'fingerprint',
    activeSubscriptionId: 'sub-family',
    cloudSyncEnabled: true,
    lastSyncedAt: 'Just now',
    waterGoalLiters: 3.2,
  });

  // Dark mode effect
  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [isDarkMode]);

  // High contrast effect
  useEffect(() => {
    if (isHighContrast) {
      document.documentElement.classList.add('contrast-125');
    } else {
      document.documentElement.classList.remove('contrast-125');
    }
  }, [isHighContrast]);

  // Font scale effect class
  const getFontScaleClass = () => {
    switch (fontScale) {
      case 'sm':
        return 'text-sm';
      case 'lg':
        return 'text-lg';
      case 'xl':
        return 'text-xl';
      default:
        return 'text-base';
    }
  };

  const handleOrderZeyno = () => {
    const el = document.getElementById('products-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleJoinEloraWaitlist = () => {
    const el = document.getElementById('elora-launch');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOpenSubscription = () => {
    const el = document.getElementById('subscription-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  const handleOrderSuccess = (order: FirestoreOrder) => {
    setConfirmedOrder(order);
    setIsConfirmationOpen(true);
  };

  return (
    <div
      className={`min-h-screen bg-slate-50 dark:bg-slate-950 text-slate-900 dark:text-slate-100 transition-colors duration-200 ${getFontScaleClass()} ${
        isDataSaver ? 'data-saver-mode' : ''
      }`}
      dir={language === 'ur' ? 'rtl' : 'ltr'}
    >
      {/* Navigation Header with Logo Modal & Branding triggers */}
      <Navbar
        language={language}
        setLanguage={setLanguage}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        user={user}
        onOpenBiometric={() => setIsBiometricOpen(true)}
        onOpenAccessibility={() => setIsAccessibilityOpen(true)}
        onOpenSubscription={handleOpenSubscription}
        onOpenTracker={() => setIsTrackerOpen(true)}
        onOpenCompanyProfile={() => setIsCompanyProfileOpen(true)}
        onOpenBranding={() => setIsCustomBrandingOpen(true)}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenAuth={() => setIsAuthOpen(true)}
        onOpenAccount={() => {
          if (authUser) {
            setIsAccountOpen(true);
          } else {
            setIsAuthOpen(true);
          }
        }}
        onOpenAdmin={() => setIsAdminDashOpen(true)}
        onOpenWholesaler={() => setIsWholesalerDashOpen(true)}
        onOpenMarketer={() => setIsMarketerDashOpen(true)}
        isDataSaver={isDataSaver}
        setIsDataSaver={setIsDataSaver}
      />

      {/* Main Content Sections */}
      <main>
        {/* 1. Hero Section */}
        <Hero
          language={language}
          onOrderZeyno={handleOrderZeyno}
          onJoinEloraWaitlist={handleJoinEloraWaitlist}
          onOpenTracker={() => setIsTrackerOpen(true)}
          onOpenBranding={() => setIsCustomBrandingOpen(true)}
        />

        {/* 2. Factory Story & Purification Pipeline */}
        <FactoryStory language={language} />

        {/* 3. Products Showcase (ZEYNO active & ELORA upcoming) */}
        <ProductsShowcase
          language={language}
          onSelectSubscription={() => handleOpenSubscription()}
          onOpenZeynoModal={() => setIsZeynoModalOpen(true)}
          onOpenEloraModal={() => setIsEloraModalOpen(true)}
          onOpenCart={() => setIsCartOpen(true)}
        />

        {/* 4. Turnkey Private Label & Custom Branding Service (Reference Image 1) */}
        <CustomBrandingSection
          language={language}
          onOpenInquiryModal={() => setIsCustomBrandingOpen(true)}
        />

        {/* 5. Certified Health & Mineral Science with Hydration Calculator */}
        <HealthBenefits language={language} />

        {/* 6. Smart Subscription Manager & Scheduled Delivery Calendar */}
        <SubscriptionTracker
          language={language}
          onOpenShipmentTracker={() => setIsTrackerOpen(true)}
        />
      </main>

      {/* Corporate Footer */}
      <Footer
        language={language}
        onOpenShipmentTracker={() => setIsTrackerOpen(true)}
        onOpenSubscription={handleOpenSubscription}
      />

      {/* ========================================================
          PRODUCTION E-COMMERCE & FIREBASE DASHBOARDS
         ======================================================== */}
      {/* Shopping Cart Drawer */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        language={language}
        onProceedToCheckout={() => setIsCheckoutOpen(true)}
      />

      {/* Checkout Modal */}
      <CheckoutModal
        isOpen={isCheckoutOpen}
        onClose={() => setIsCheckoutOpen(false)}
        language={language}
        onOrderSuccess={handleOrderSuccess}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      {/* Order Confirmation */}
      <OrderConfirmationModal
        isOpen={isConfirmationOpen}
        onClose={() => setIsConfirmationOpen(false)}
        language={language}
        order={confirmedOrder}
        onOpenCustomerAccount={() => setIsAccountOpen(true)}
        onOpenLiveTracker={() => setIsTrackerOpen(true)}
      />

      {/* Customer Auth (Login/Register/Forgot) */}
      <AuthModal
        isOpen={isAuthOpen}
        onClose={() => setIsAuthOpen(false)}
        language={language}
        onOpenWholesalerApp={() => setIsWholesalerAppOpen(true)}
        onOpenMarketerApp={() => setIsMarketerAppOpen(true)}
      />

      {/* Customer Account Dashboard */}
      <CustomerAccountModal
        isOpen={isAccountOpen}
        onClose={() => setIsAccountOpen(false)}
        language={language}
        onOpenWholesalerApp={() => setIsWholesalerAppOpen(true)}
        onOpenMarketerApp={() => setIsMarketerAppOpen(true)}
        onOpenWholesalerDashboard={() => setIsWholesalerDashOpen(true)}
        onOpenMarketerDashboard={() => setIsMarketerDashOpen(true)}
        onOpenAdminDashboard={() => setIsAdminDashOpen(true)}
      />

      {/* Wholesaler Application */}
      <WholesalerApplicationModal
        isOpen={isWholesalerAppOpen}
        onClose={() => setIsWholesalerAppOpen(false)}
        language={language}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      {/* Marketer Application */}
      <MarketerApplicationModal
        isOpen={isMarketerAppOpen}
        onClose={() => setIsMarketerAppOpen(false)}
        language={language}
        onOpenAuth={() => setIsAuthOpen(true)}
      />

      {/* Wholesaler Commercial Portal */}
      <WholesalerDashboardModal
        isOpen={isWholesalerDashOpen}
        onClose={() => setIsWholesalerDashOpen(false)}
        language={language}
        onOpenCart={() => setIsCartOpen(true)}
      />

      {/* Marketer Affiliate Portal */}
      <MarketerDashboardModal
        isOpen={isMarketerDashOpen}
        onClose={() => setIsMarketerDashOpen(false)}
        language={language}
      />

      {/* Enterprise Admin Command Center */}
      <AdminDashboardModal
        isOpen={isAdminDashOpen}
        onClose={() => setIsAdminDashOpen(false)}
        language={language}
      />

      {/* ========================================================
          EXISTING BRAND MODALS
         ======================================================== */}
      <LiveShipmentModal
        isOpen={isTrackerOpen}
        onClose={() => setIsTrackerOpen(false)}
        language={language}
      />

      <BiometricModal
        isOpen={isBiometricOpen}
        onClose={() => setIsBiometricOpen(false)}
        language={language}
        user={user}
        setUser={setUser}
      />

      <AccessibilityModal
        isOpen={isAccessibilityOpen}
        onClose={() => setIsAccessibilityOpen(false)}
        language={language}
        isDarkMode={isDarkMode}
        setIsDarkMode={setIsDarkMode}
        fontScale={fontScale}
        setFontScale={setFontScale}
        isHighContrast={isHighContrast}
        setIsHighContrast={setIsHighContrast}
        isDataSaver={isDataSaver}
        setIsDataSaver={setIsDataSaver}
      />

      {/* Company Identity Modal (Reference Image 2: CUSS FUSION PVT LTD) */}
      <CompanyProfileModal
        isOpen={isCompanyProfileOpen}
        onClose={() => setIsCompanyProfileOpen(false)}
        language={language}
      />

      {/* Custom Branding & Private Label Modal (Reference Image 1: We Bottle Your Brand) */}
      <CustomBrandingModal
        isOpen={isCustomBrandingOpen}
        onClose={() => setIsCustomBrandingOpen(false)}
        language={language}
      />

      {/* ZEYNO Showcase Modal (Reference Image 3: ZEYNO Natural Mineral Water Bottles) */}
      <ZeynoShowcaseModal
        isOpen={isZeynoModalOpen}
        onClose={() => setIsZeynoModalOpen(false)}
        language={language}
        onOrderNow={() => {
          setIsZeynoModalOpen(false);
          handleOrderZeyno();
        }}
      />

      {/* ELORA Showcase Modal (Reference Image 4: ELORA The Essence of Purity) */}
      <EloraShowcaseModal
        isOpen={isEloraModalOpen}
        onClose={() => setIsEloraModalOpen(false)}
        language={language}
      />

      {/* Floating WhatsApp Quick Action Button for Instant Sales & Support */}
      <FloatingWhatsAppButton language={language} />
    </div>
  );
}


