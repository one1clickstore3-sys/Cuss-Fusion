import React, { useState } from 'react';
import { useCart } from '../context/CartContext';
import { Language } from '../types';
import { WHATSAPP_PHONE_DISPLAY, generateCustomerOrderMessage, openWhatsApp } from '../lib/whatsapp';
import { 
  X, 
  Trash2, 
  Plus, 
  Minus, 
  ShoppingBag, 
  ArrowRight, 
  Tag, 
  MessageCircle,
  Sparkles
} from 'lucide-react';

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onProceedToCheckout: () => void;
}

export const CartDrawer: React.FC<CartDrawerProps> = ({
  isOpen,
  onClose,
  language,
  onProceedToCheckout,
}) => {
  const { 
    items, 
    removeItem, 
    updateQuantity, 
    itemCount, 
    subtotal, 
    discount, 
    promoCode, 
    applyPromoCode, 
    removePromoCode, 
    shippingFee, 
    grandTotal 
  } = useCart();
  const isUrdu = language === 'ur';

  const [inputCoupon, setInputCoupon] = useState('');
  const [couponError, setCouponError] = useState<string | null>(null);

  if (!isOpen) return null;

  const handleApplyCoupon = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputCoupon.trim()) return;
    const res = applyPromoCode(inputCoupon);
    if (!res.success) {
      setCouponError(res.message);
    } else {
      setCouponError(null);
      setInputCoupon('');
    }
  };

  const handleQuickWhatsAppOrder = () => {
    if (items.length === 0) return;
    const message = generateCustomerOrderMessage({
      customerName: 'Direct WhatsApp Customer',
      phone: '',
      city: 'Peshawar',
      address: 'Express Delivery in Peshawar',
      items: items.map((i) => ({
        name: i.productName,
        size: i.packagingSize,
        quantity: i.quantity,
        price: i.price,
      })),
      subtotal,
      discount,
      shippingFee,
      grandTotal,
      paymentMethod: 'Cash on Delivery (COD)',
      notes: 'Quick order directly from Cart.',
    });
    openWhatsApp(message);
  };

  return (
    <div className="fixed inset-0 z-50 overflow-hidden bg-slate-950/80 backdrop-blur-sm animate-in fade-in duration-150">
      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-slate-900 border-l border-slate-800 shadow-2xl flex flex-col text-white">
          {/* Header */}
          <div className="p-6 border-b border-slate-800 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400">
                <ShoppingBag className="w-5 h-5" />
              </div>
              <div>
                <h3 className="text-base font-bold font-display">
                  {isUrdu ? 'آپ کا شاپنگ کارٹ' : 'Your Hydration Cart'}
                </h3>
                <span className="text-xs text-slate-400">
                  {itemCount} {itemCount === 1 ? 'item' : 'items'}
                </span>
              </div>
            </div>

            <button
              onClick={onClose}
              className="p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Cart Items List */}
          <div className="flex-1 overflow-y-auto p-6 space-y-4">
            {items.length === 0 ? (
              <div className="h-full flex flex-col items-center justify-center text-center p-8 space-y-4">
                <div className="w-16 h-16 rounded-full bg-slate-800/80 flex items-center justify-center text-slate-500">
                  <ShoppingBag className="w-8 h-8 opacity-40" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-bold text-slate-300">
                    {isUrdu ? 'کارٹ خالی ہے' : 'Your cart is empty'}
                  </h4>
                  <p className="text-xs text-slate-500 max-w-xs">
                    {isUrdu 
                      ? 'زینو منرل واٹر اور ایلورا کی بوتلیں شامل کریں اور پشاور میں فوری ڈلیوری حاصل کریں۔'
                      : 'Explore ZEYNO crystalline bottles or VIP ELORA allocations to add items.'}
                  </p>
                </div>
              </div>
            ) : (
              items.map((item) => (
                <div
                  key={item.id}
                  className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800/80 flex items-center gap-3.5"
                >
                  <img
                    src={item.image}
                    alt={item.productName}
                    className="w-14 h-14 object-contain rounded-xl bg-slate-900 border border-slate-800 p-1 shrink-0"
                    referrerPolicy="no-referrer"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-start justify-between gap-1">
                      <h5 className="text-xs font-bold text-white truncate font-display">
                        {isUrdu && item.urduProductName ? item.urduProductName : item.productName}
                      </h5>
                      <button
                        onClick={() => removeItem(item.id)}
                        className="text-slate-500 hover:text-red-400 p-1 transition-colors"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <p className="text-[11px] text-sky-400 font-medium">{item.packName || item.packagingSize}</p>
                    
                    <div className="flex items-center justify-between mt-2">
                      <div className="flex items-center gap-1.5 bg-slate-900 border border-slate-800 rounded-lg p-0.5">
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity - 1)}
                          className="w-6 h-6 rounded flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                        >
                          <Minus className="w-3 h-3" />
                        </button>
                        <span className="text-xs font-bold font-mono px-1.5 text-white">{item.quantity}</span>
                        <button
                          onClick={() => updateQuantity(item.id, item.quantity + 1)}
                          className="w-6 h-6 rounded flex items-center justify-center text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
                        >
                          <Plus className="w-3 h-3" />
                        </button>
                      </div>

                      <div className="text-right">
                        <span className="text-xs font-bold font-mono text-white">
                          Rs. {item.price * item.quantity}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>

          {/* Footer with Calculations and WhatsApp Direct Action */}
          {items.length > 0 && (
            <div className="p-6 border-t border-slate-800 bg-slate-950/60 space-y-4">
              {/* Promo Code Input */}
              <div>
                {promoCode ? (
                  <div className="flex items-center justify-between p-2.5 rounded-xl bg-emerald-950/50 border border-emerald-500/30 text-emerald-300 text-xs">
                    <span className="flex items-center gap-1.5 font-mono font-bold">
                      <Tag className="w-3.5 h-3.5" />
                      {promoCode} (-Rs. {discount})
                    </span>
                    <button
                      onClick={removePromoCode}
                      className="text-emerald-400 hover:text-emerald-200 text-[11px] font-bold"
                    >
                      Remove
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleApplyCoupon} className="flex gap-2">
                    <input
                      type="text"
                      value={inputCoupon}
                      onChange={(e) => setInputCoupon(e.target.value)}
                      placeholder="Coupon Code (e.g. PESHAWAR10)"
                      className="flex-1 px-3 py-2 bg-slate-900 border border-slate-800 rounded-xl text-xs text-white uppercase focus:outline-none focus:border-sky-500 font-mono"
                    />
                    <button
                      type="submit"
                      className="px-3 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-white transition-colors"
                    >
                      Apply
                    </button>
                  </form>
                )}
                {couponError && <p className="text-[10px] text-red-400 mt-1">{couponError}</p>}
              </div>

              {/* Breakdown */}
              <div className="space-y-1.5 text-xs text-slate-400">
                <div className="flex justify-between">
                  <span>Subtotal:</span>
                  <span className="font-mono text-slate-200">Rs. {subtotal}</span>
                </div>
                {discount > 0 && (
                  <div className="flex justify-between text-emerald-400">
                    <span>Discount:</span>
                    <span className="font-mono">-Rs. {discount}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span>Peshawar Express Dispatch:</span>
                  <span className="font-mono text-slate-200">
                    {shippingFee === 0 ? <span className="text-emerald-400 font-bold">FREE</span> : `Rs. ${shippingFee}`}
                  </span>
                </div>
                <div className="pt-2 border-t border-slate-800 flex justify-between text-sm font-bold text-white">
                  <span>Grand Total:</span>
                  <span className="font-mono text-sky-400 text-base">Rs. {grandTotal}</span>
                </div>
              </div>

              {/* Action Buttons: Fast Checkout & 1-Click WhatsApp Order */}
              <div className="space-y-2 pt-1">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onProceedToCheckout();
                  }}
                  className="w-full py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-sky-900/40 transition-all cursor-pointer"
                  id="cart-proceed-checkout-btn"
                >
                  <span>{isUrdu ? 'آرڈر کی تفصیلات درج کریں (Checkout)' : 'Proceed to Checkout Details'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>

                <button
                  type="button"
                  onClick={handleQuickWhatsAppOrder}
                  className="w-full py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-emerald-950/40 transition-all cursor-pointer"
                  id="cart-quick-whatsapp-order-btn"
                >
                  <MessageCircle className="w-4 h-4" />
                  <span>{isUrdu ? `واٹس ایپ پر فوری بھیجیں (${WHATSAPP_PHONE_DISPLAY})` : `Order directly on WhatsApp (${WHATSAPP_PHONE_DISPLAY})`}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
