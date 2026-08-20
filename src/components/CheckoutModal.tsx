import React, { useState, useEffect } from 'react';
import { useCart } from '../context/CartContext';
import { useAuth } from '../context/AuthContext';
import { placeOrder } from '../services/ordersService';
import { getStoredUTM } from '../lib/utm';
import { PESHAWAR_AREAS } from '../data';
import { FirestoreOrder, Language, PaymentMethod } from '../types';
import { 
  X, 
  CheckCircle2, 
  AlertCircle, 
  MapPin, 
  Phone, 
  Mail, 
  User, 
  CreditCard, 
  Truck, 
  ShieldCheck, 
  ArrowRight,
  Sparkles
} from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onOrderSuccess: (order: FirestoreOrder) => void;
  onOpenAuth: () => void;
}

export const CheckoutModal: React.FC<CheckoutModalProps> = ({
  isOpen,
  onClose,
  language,
  onOrderSuccess,
  onOpenAuth,
}) => {
  const { items, subtotal, discount, shippingFee, grandTotal, clearCart } = useCart();
  const { user, profile, isWholesaler } = useAuth();
  const isUrdu = language === 'ur';

  const [customerName, setCustomerName] = useState('');
  const [customerEmail, setCustomerEmail] = useState('');
  const [customerPhone, setCustomerPhone] = useState('');
  const [customerCity, setCustomerCity] = useState('Peshawar');
  const [customerAddress, setCustomerAddress] = useState('');
  const [selectedArea, setSelectedArea] = useState(PESHAWAR_AREAS[0]);
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('cod');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Auto-populate from user profile if logged in
  useEffect(() => {
    if (profile) {
      if (profile.fullName) setCustomerName(profile.fullName);
      if (profile.email) setCustomerEmail(profile.email);
      if (profile.phone) setCustomerPhone(profile.phone);
      if (profile.city) setCustomerCity(profile.city);
      if (profile.address) setCustomerAddress(profile.address);
    }
  }, [profile]);

  if (!isOpen) return null;

  const handlePlaceOrder = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (items.length === 0) {
      setError('Your cart is empty. Please add products before checking out.');
      return;
    }

    if (!customerName.trim() || !customerPhone.trim() || !customerAddress.trim()) {
      setError('Please provide your name, phone number, and delivery address.');
      return;
    }

    setLoading(true);

    try {
      const utmData = getStoredUTM();
      const fullDeliveryAddress = `${customerAddress.trim()}, ${selectedArea}, ${customerCity.trim()}`;

      // Call Firestore Order Placement service
      const createdOrder = await placeOrder({
        customerId: user ? user.uid : 'guest',
        customerName: customerName.trim(),
        customerEmail: customerEmail.trim() || 'guest@cussfusion.com',
        customerPhone: customerPhone.trim(),
        customerCity: customerCity.trim(),
        customerAddress: fullDeliveryAddress,
        items: items.map((i) => ({
          productId: i.productId,
          productName: i.productName,
          packagingSize: i.packagingSize,
          packName: i.packName,
          quantity: i.quantity,
          sku: i.sku,
        })),
        shippingFee,
        discount,
        paymentMethod,
        isWholesaler,
        source: utmData.utm_source,
        utmSource: utmData.utm_source,
        utmMedium: utmData.utm_medium,
        utmCampaign: utmData.utm_campaign,
        utmContent: utmData.utm_content,
        utmTerm: utmData.utm_term,
        referrer: utmData.referrer,
        landingPage: utmData.landingPage,
        referralCode: utmData.referralCode,
      });

      // Clear Cart on successful permanent write
      clearCart();
      onClose();
      onOrderSuccess(createdOrder);
    } catch (err: any) {
      console.error('Checkout error:', err);
      setError(err.message || 'Failed to place order in database. Please check your internet connection and try again.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-6 sm:p-8 text-white max-h-[90vh] overflow-y-auto">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Modal Header */}
        <div className="flex items-center gap-3 mb-6 border-b border-slate-800 pb-4">
          <div className="w-10 h-10 rounded-2xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
            <Truck className="w-5 h-5" />
          </div>
          <div>
            <h3 className="text-xl font-bold font-display">
              {isUrdu ? 'آرڈر چیک آؤٹ اور ڈلیوری تفصیلات' : 'Secure Hydration Checkout'}
            </h3>
            <p className="text-xs text-slate-400">
              {isUrdu ? 'پشاور ڈلیوری وین کے ذریعے محفوظ ترسیل' : 'Direct Dispatch from Cuss Fusion Hayatabad Factory'}
            </p>
          </div>
        </div>

        {/* User Status Bar */}
        {!user && (
          <div className="mb-5 p-3 rounded-2xl bg-sky-950/40 border border-sky-500/30 flex items-center justify-between gap-3 text-xs">
            <span className="text-sky-200">
              {isUrdu ? 'پہلے سے لاگ ان کریں تاکہ آرڈر محفوظ رہے؟' : 'Have an account? Sign in to save orders to your dashboard.'}
            </span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAuth();
              }}
              className="px-3 py-1 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs shrink-0 cursor-pointer"
            >
              Sign In
            </button>
          </div>
        )}

        {/* Error Alert Banner */}
        {error && (
          <div className="mb-5 p-3 bg-red-950/80 border border-red-500/50 rounded-xl flex items-center gap-2.5 text-xs text-red-200">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        <form onSubmit={handlePlaceOrder} className="space-y-6">
          {/* Section 1: Customer Contact Details */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <User className="w-3.5 h-3.5 text-sky-400" />
              <span>{isUrdu ? '1. رابطے کی معلومات:' : '1. Recipient Contact Information'}</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  {isUrdu ? 'پورا نام:' : 'Full Name *'}
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    value={customerName}
                    onChange={(e) => setCustomerName(e.target.value)}
                    placeholder="Muhammad Tariq Khan"
                    className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  {isUrdu ? 'موبائل نمبر (واٹس ایپ):' : 'Phone Number (WhatsApp) *'}
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="tel"
                    required
                    value={customerPhone}
                    onChange={(e) => setCustomerPhone(e.target.value)}
                    placeholder="0300 1234567"
                    className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-sky-500 font-mono"
                  />
                </div>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  {isUrdu ? 'ای میل ایڈریس:' : 'Email Address (for order tracking & receipt)'}
                </label>
                <div className="relative">
                  <Mail className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                  <input
                    type="email"
                    value={customerEmail}
                    onChange={(e) => setCustomerEmail(e.target.value)}
                    placeholder="name@example.com"
                    className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-sky-500"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Section 2: Delivery Address & Peshawar Zone */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <MapPin className="w-3.5 h-3.5 text-sky-400" />
              <span>{isUrdu ? '2. ڈلیوری کا پتہ:' : '2. Delivery Address in Peshawar & KP'}</span>
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  {isUrdu ? 'پشاور ڈلیوری زون:' : 'Peshawar Dispatch Zone *'}
                </label>
                <select
                  value={selectedArea}
                  onChange={(e) => setSelectedArea(e.target.value)}
                  className="w-full px-3 py-2.5 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-sky-500 font-medium"
                >
                  {PESHAWAR_AREAS.map((area) => (
                    <option key={area} value={area}>{area}</option>
                  ))}
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  {isUrdu ? 'شہر:' : 'City'}
                </label>
                <input
                  type="text"
                  value={customerCity}
                  onChange={(e) => setCustomerCity(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-sky-500 font-medium"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-medium text-slate-400 mb-1">
                  {isUrdu ? 'مکمل پتہ (گھر / آفس / پلازہ نمبر):' : 'Street Address / Building / House # *'}
                </label>
                <input
                  type="text"
                  required
                  value={customerAddress}
                  onChange={(e) => setCustomerAddress(e.target.value)}
                  placeholder="House #12, Street 4, Sector G-3"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>
          </div>

          {/* Section 3: Payment Method */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <CreditCard className="w-3.5 h-3.5 text-sky-400" />
              <span>{isUrdu ? '3. ادائیگی کا طریقہ:' : '3. Payment Method'}</span>
            </h4>

            <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
              {[
                { id: 'cod', label: 'Cash on Delivery', icon: '💵', desc: 'Pay when driver delivers' },
                { id: 'bank_transfer', label: 'Bank Transfer', icon: '🏦', desc: 'Meezan / HBL / BOK' },
                { id: 'easypaisa', label: 'EasyPaisa', icon: '📱', desc: '0300-9876543' },
                { id: 'jazzcash', label: 'JazzCash', icon: '⚡', desc: '0300-9876543' },
              ].map((m) => (
                <button
                  type="button"
                  key={m.id}
                  onClick={() => setPaymentMethod(m.id as PaymentMethod)}
                  className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                    paymentMethod === m.id
                      ? 'border-sky-500 bg-sky-500/10 text-white shadow-sm'
                      : 'border-slate-800 bg-slate-950/60 text-slate-400 hover:border-slate-700'
                  }`}
                >
                  <div className="text-lg mb-1">{m.icon}</div>
                  <div className="text-xs font-bold text-white">{m.label}</div>
                  <div className="text-[10px] text-slate-500 line-clamp-1">{m.desc}</div>
                </button>
              ))}
            </div>
          </div>

          {/* Order Summary Box */}
          <div className="p-4 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
            <div className="text-xs font-bold text-slate-300 uppercase tracking-wider mb-2">Order Items:</div>
            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-xs text-slate-400">
                <span className="truncate pr-2">
                  {item.productName} ({item.packagingSize}) x{item.quantity}
                </span>
                <span className="font-mono text-white shrink-0">Rs. {item.price * item.quantity}</span>
              </div>
            ))}

            <div className="pt-2 mt-2 border-t border-slate-800 space-y-1 text-xs">
              <div className="flex justify-between text-slate-400">
                <span>Subtotal:</span>
                <span className="font-mono text-slate-200">Rs. {subtotal}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-emerald-400">
                  <span>Discount:</span>
                  <span className="font-mono">-Rs. {discount}</span>
                </div>
              )}
              <div className="flex justify-between text-slate-400">
                <span>Peshawar Van Delivery:</span>
                <span className="font-mono text-slate-200">
                  {shippingFee === 0 ? <span className="text-emerald-400 font-bold">FREE</span> : `Rs. ${shippingFee}`}
                </span>
              </div>
              <div className="pt-1 flex justify-between text-sm font-bold text-white">
                <span>Total Due:</span>
                <span className="font-mono text-sky-400 text-base">Rs. {grandTotal}</span>
              </div>
            </div>
          </div>

          {/* Place Order CTA */}
          <button
            type="submit"
            disabled={loading}
            className="w-full py-3.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-sky-900/40 transition-all cursor-pointer disabled:opacity-50"
            id="checkout-confirm-place-order-btn"
          >
            {loading ? (
              <span className="flex items-center gap-2">
                <span className="inline-block w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
                <span>Connecting to Firestore Database...</span>
              </span>
            ) : (
              <>
                <span>{isUrdu ? 'آرڈر تصدیق اور جمع کرائیں (Place Order)' : `Confirm Order (Rs. ${grandTotal})`}</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </form>
      </div>
    </div>
  );
};
