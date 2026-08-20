import React, { useState } from 'react';
import { Language } from '../types';
import { 
  WHATSAPP_PHONE_DISPLAY, 
  generateWholesalerInquiryMessage, 
  openWhatsApp 
} from '../lib/whatsapp';
import { 
  X, 
  Building2, 
  Phone, 
  MapPin, 
  CheckCircle2, 
  MessageCircle,
  Briefcase,
  Layers
} from 'lucide-react';

interface WholesalerApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const WholesalerApplicationModal: React.FC<WholesalerApplicationModalProps> = ({
  isOpen,
  onClose,
  language,
}) => {
  const isUrdu = language === 'ur';

  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Peshawar');
  const [businessAddress, setBusinessAddress] = useState('');
  const [businessType, setBusinessType] = useState('Restaurant / Hotel / Banquet');
  const [productCategories, setProductCategories] = useState('ZEYNO 500ml, 1.5L & 19L Refills');
  const [estimatedMonthlyPurchase, setEstimatedMonthlyPurchase] = useState('50 - 150 Cartons / Month');
  const [additionalInfo, setAdditionalInfo] = useState('');

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim() || !businessName.trim() || !phone.trim()) {
      alert('Please provide your name, business name, and phone number.');
      return;
    }

    const waMessage = generateWholesalerInquiryMessage({
      businessName: businessName.trim(),
      contactPerson: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      city: city.trim(),
      businessType,
      productsInterested: productCategories,
      estimatedMonthlyVolume: estimatedMonthlyPurchase,
      notes: `${businessAddress ? `Address: ${businessAddress.trim()}.\n` : ''}${additionalInfo.trim() || 'Requesting wholesale price list and distributor terms.'}`,
    });

    openWhatsApp(waMessage);
    setSubmitted(true);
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

        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-amber-500/10 border border-amber-500/30 text-amber-400 mb-3">
            <Building2 className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold font-display">
            {isUrdu ? 'ہول سیل ڈیلرشپ و بلک سپلائی' : 'B2B Wholesale & Dealership Inquiries'}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {isUrdu 
              ? `براہ راست فیکٹری سپلائی ریٹس بذریعہ واٹس ایپ: ${WHATSAPP_PHONE_DISPLAY}` 
              : `Direct bulk factory rates, credit terms, and van dispatches via WhatsApp (${WHATSAPP_PHONE_DISPLAY})`}
          </p>
        </div>

        {/* Info Banner */}
        <div className="mb-5 p-3.5 rounded-2xl bg-amber-950/30 border border-amber-500/30 flex items-center gap-3 text-xs text-amber-200">
          <MessageCircle className="w-5 h-5 text-amber-400 shrink-0" />
          <span>
            {isUrdu
              ? `تفصیلات جمع کرانے پر یہ درخواست براہ راست CUSS FUSION کے واٹس ایپ (${WHATSAPP_PHONE_DISPLAY}) پر فارورڈ ہوگی۔`
              : `Submitting this form immediately routes your B2B proposal to CUSS FUSION's commercial desk on WhatsApp (${WHATSAPP_PHONE_DISPLAY}).`}
          </span>
        </div>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-bold text-white">Wholesale Application Opened in WhatsApp!</h4>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Your details have been compiled. Simply tap <strong>Send</strong> in WhatsApp to finalize your B2B inquiry with our commercial management.
            </p>
            <div className="flex justify-center gap-3 pt-2">
              <button
                onClick={() => setSubmitted(false)}
                className="px-4 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Edit Details
              </button>
              <button
                onClick={onClose}
                className="px-6 py-2 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 text-xs font-bold transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Contact Person / Owner *</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Haji Abdul Rehman"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Business / Shop Name *</label>
                <input
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Khyber Food & Beverage Mart"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">WhatsApp / Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0302 9443537"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white font-mono focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Official Email (Optional)</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="trade@company.pk"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">City / Region</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Peshawar / Mardan / Charsadda"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Business Type</label>
                <select
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:border-amber-500 font-medium"
                >
                  <option value="Restaurant / Hotel / Banquet">Restaurant / Hotel / Banquet</option>
                  <option value="Wholesale Distributor">Wholesale Distributor / Cash & Carry</option>
                  <option value="Supermarket / Grocery">Supermarket / Grocery Chain</option>
                  <option value="Hospital / Corporate Institution">Hospital / Corporate Institution</option>
                  <option value="Private School / College">Educational Institution</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Warehouse / Shop Address</label>
                <input
                  type="text"
                  value={businessAddress}
                  onChange={(e) => setBusinessAddress(e.target.value)}
                  placeholder="Shop #14, Wholesale Market, Board Bazaar, Peshawar"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:border-amber-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Products of Interest</label>
                <select
                  value={productCategories}
                  onChange={(e) => setProductCategories(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:border-amber-500 font-medium"
                >
                  <option value="ZEYNO 500ml & 1.5L Bottles">ZEYNO 500ml & 1.5L Bottles</option>
                  <option value="ZEYNO 19L Commercial Bottles">ZEYNO 19L Dispenser Bottles</option>
                  <option value="ELORA Luxury Water Allocation">Upcoming ELORA Luxury Water</option>
                  <option value="Full Product Line (Retail & Bulk)">Full Product Line (Retail & Bulk)</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Estimated Monthly Volume</label>
                <select
                  value={estimatedMonthlyPurchase}
                  onChange={(e) => setEstimatedMonthlyPurchase(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:border-amber-500 font-medium"
                >
                  <option value="20 - 50 Cartons / Month">20 - 50 Cartons / Month</option>
                  <option value="50 - 150 Cartons / Month">50 - 150 Cartons / Month</option>
                  <option value="150 - 500 Cartons / Month">150 - 500 Cartons / Month</option>
                  <option value="500+ Cartons (Commercial Trailer)">500+ Cartons (Bulk Supply)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Additional Notes</label>
                <textarea
                  rows={2}
                  value={additionalInfo}
                  onChange={(e) => setAdditionalInfo(e.target.value)}
                  placeholder="Special delivery schedules, credit terms request, private branding needs, etc."
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:border-amber-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-amber-950/40"
              id="wholesaler-submit-whatsapp-btn"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Submit Wholesaler Details via WhatsApp ({WHATSAPP_PHONE_DISPLAY})</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
