import React, { useEffect } from 'react';
import { FirestoreOrder, Language } from '../types';
import { WHATSAPP_PHONE_DISPLAY, getWhatsAppUrl } from '../lib/whatsapp';
import { 
  X, 
  CheckCircle2, 
  Truck, 
  MessageCircle, 
  ShoppingBag,
  ExternalLink
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface OrderConfirmationModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  order: FirestoreOrder | null;
  onOpenLiveTracker: () => void;
}

export const OrderConfirmationModal: React.FC<OrderConfirmationModalProps> = ({
  isOpen,
  onClose,
  language,
  order,
  onOpenLiveTracker,
}) => {
  const isUrdu = language === 'ur';

  useEffect(() => {
    if (isOpen && order) {
      try {
        confetti({
          particleCount: 80,
          spread: 80,
          origin: { y: 0.6 },
        });
      } catch (e) {}
    }
  }, [isOpen, order]);

  if (!isOpen || !order) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-6 sm:p-8 text-white">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Success Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 mb-3 shadow-lg shadow-emerald-950">
            <CheckCircle2 className="w-8 h-8" />
          </div>
          <h3 className="text-2xl font-bold font-display text-white">
            {isUrdu ? 'آرڈر واٹس ایپ پر ارسال ہو گیا!' : 'Order Dispatched to WhatsApp!'}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {isUrdu 
              ? `آپ کا آرڈر CUSS FUSION ڈسپیچ کو واٹس ایپ (${WHATSAPP_PHONE_DISPLAY}) پر فارورڈ کر دیا گیا ہے۔` 
              : `Your order details have been compiled and sent to WhatsApp helpline (${WHATSAPP_PHONE_DISPLAY}).`}
          </p>

          <div className="mt-4 inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-300 font-mono text-sm font-bold">
            <span>Order #:</span>
            <span className="text-white">{order.orderNumber}</span>
          </div>
        </div>

        {/* Order Details Summary */}
        <div className="space-y-4 text-xs">
          {/* Products Breakdown */}
          <div className="bg-slate-950 p-4 rounded-2xl border border-slate-800 space-y-2">
            <div className="font-bold text-slate-300 uppercase tracking-wider text-[11px] mb-1">
              Selected Hydration Items:
            </div>
            {order.items.map((item, idx) => (
              <div key={idx} className="flex justify-between items-center text-slate-300">
                <span className="truncate pr-2">
                  • {item.productName} ({item.packagingSize}) x{item.quantity}
                </span>
                <span className="font-mono text-white font-bold">Rs. {item.subtotal}</span>
              </div>
            ))}
            <div className="pt-2 border-t border-slate-800 flex justify-between font-bold text-sm text-white">
              <span>Total Amount ({order.paymentMethod.toUpperCase()}):</span>
              <span className="font-mono text-emerald-400">Rs. {order.total}</span>
            </div>
          </div>

          {/* Delivery & Contact Details */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 bg-slate-950/60 p-4 rounded-2xl border border-slate-800">
            <div>
              <span className="text-[10px] text-slate-500 block uppercase font-bold">Customer</span>
              <span className="font-semibold text-slate-200">{order.customerName}</span>
              <span className="block text-slate-400 font-mono">{order.customerPhone}</span>
            </div>
            <div>
              <span className="text-[10px] text-slate-500 block uppercase font-bold">Delivery Destination</span>
              <span className="font-semibold text-slate-200 block truncate">{order.customerAddress}</span>
              <span className="text-emerald-400 font-medium">Estimated: Today within 2-4 hrs</span>
            </div>
          </div>

          {/* WhatsApp Notification Notice */}
          <div className="p-3.5 bg-emerald-950/40 border border-emerald-500/30 rounded-2xl flex items-center gap-2.5 text-emerald-300">
            <MessageCircle className="w-5 h-5 text-emerald-400 shrink-0" />
            <span>
              If you didn't press send in WhatsApp yet, tap below or chat directly on <strong>{WHATSAPP_PHONE_DISPLAY}</strong>.
            </span>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="mt-6 flex flex-col sm:flex-row items-center gap-3">
          <button
            type="button"
            onClick={() => {
              onClose();
              onOpenLiveTracker();
            }}
            className="w-full sm:w-1/2 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-sky-300 font-bold text-xs flex items-center justify-center gap-2 transition-colors cursor-pointer border border-slate-700"
          >
            <Truck className="w-4 h-4" />
            <span>Track Delivery Van</span>
          </button>

          <a
            href={getWhatsAppUrl(`Assalam-o-Alaikum, checking status for Order #${order.orderNumber}`)}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-1/2 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs flex items-center justify-center gap-2 shadow-md shadow-emerald-950 transition-colors cursor-pointer"
          >
            <MessageCircle className="w-4 h-4" />
            <span>Chat on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
};
