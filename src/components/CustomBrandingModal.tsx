import React, { useState } from 'react';
import { Language } from '../types';
import { 
  WHATSAPP_PHONE_DISPLAY, 
  generatePrivateLabelInquiryMessage, 
  openWhatsApp 
} from '../lib/whatsapp';
import { 
  X, 
  Sparkles, 
  CheckCircle2, 
  MessageCircle,
  Building2, 
  Phone, 
  MapPin, 
  Layers 
} from 'lucide-react';
import confetti from 'canvas-confetti';

interface CustomBrandingModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const CustomBrandingModal: React.FC<CustomBrandingModalProps> = ({
  isOpen,
  onClose,
  language,
}) => {
  if (!isOpen) return null;
  const isUrdu = language === 'ur';

  const [businessName, setBusinessName] = useState('');
  const [contactPerson, setContactPerson] = useState('');
  const [phone, setPhone] = useState('');
  const [city, setCity] = useState('Peshawar');
  const [businessType, setBusinessType] = useState('Restaurant / Cafe');
  const [bottleSize, setBottleSize] = useState('500ml Standard Dining');
  const [capColor, setCapColor] = useState('Classic Sky Blue');
  const [labelType, setLabelType] = useState('Waterproof Metallic Foil');
  const [quantity, setQuantity] = useState('50 Cartons (Popular)');
  const [notes, setNotes] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!businessName.trim() || !contactPerson.trim() || !phone.trim()) {
      alert('Please fill in your business name, contact person, and WhatsApp number.');
      return;
    }

    try {
      confetti({
        particleCount: 70,
        spread: 80,
        origin: { y: 0.6 },
      });
    } catch {}

    const waMessage = generatePrivateLabelInquiryMessage({
      brandName: businessName.trim(),
      contactPerson: contactPerson.trim(),
      phone: phone.trim(),
      bottleSize,
      capColor,
      labelType,
      monthlyVolume: quantity,
      deliveryCity: city.trim(),
      notes: `Sector: ${businessType}.\n${notes ? `Notes: ${notes.trim()}` : ''}`,
    });

    openWhatsApp(waMessage);
    setIsSubmitted(true);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div 
        className="bg-slate-950 rounded-[2.5rem] w-full max-w-2xl border border-slate-800 shadow-2xl overflow-hidden text-slate-200 max-h-[90vh] flex flex-col"
        role="dialog"
        aria-modal="true"
      >
        {/* Header */}
        <div className="p-6 bg-gradient-to-r from-slate-900 via-sky-950/40 to-slate-900 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-2xl bg-yellow-500/10 border border-yellow-500/20 flex items-center justify-center text-yellow-400">
              <Sparkles className="w-5 h-5" />
            </div>
            <div>
              <h3 className="text-lg font-bold font-display text-white">
                {isUrdu ? 'کسٹم برانڈنگ اور پرائیویٹ لیبل انکوائری' : 'Custom Branding & Private Label Request'}
              </h3>
              <p className="text-xs text-slate-400">
                {isUrdu 
                  ? `ہم آپ کا برانڈ بوتل بند کرتے ہیں • رابطہ: ${WHATSAPP_PHONE_DISPLAY}` 
                  : `Turnkey bottle blowing, custom foil labeling & filling via WhatsApp (${WHATSAPP_PHONE_DISPLAY})`}
              </p>
            </div>
          </div>

          <button
            onClick={onClose}
            className="p-2.5 rounded-full bg-slate-800/80 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 sm:p-8 space-y-6 overflow-y-auto">
          {isSubmitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-16 h-16 rounded-full bg-emerald-500/20 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <h4 className="text-2xl font-bold text-white font-display">
                {isUrdu ? 'درخواست واٹس ایپ پر ارسال ہو گئی!' : 'Branding Request Opened in WhatsApp!'}
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                {isUrdu 
                  ? `براہ کرم واٹس ایپ پر Send کا بٹن دبائیں تاکہ ہمارے پرائیویٹ لیبل کنسلٹنٹ کو آپ کا آرڈر موصول ہو۔` 
                  : `Please tap Send on WhatsApp to deliver your private label specs directly to our Hayatabad factory manager.`}
              </p>
              <div className="p-4 bg-slate-900/60 rounded-2xl border border-slate-800 max-w-md mx-auto text-left text-xs space-y-1 text-slate-300">
                <p><strong>Brand / Business:</strong> {businessName || 'Your Company'}</p>
                <p><strong>Bottle Size:</strong> {bottleSize}</p>
                <p><strong>Cap & Label:</strong> {capColor} / {labelType}</p>
                <p><strong>Target Volume:</strong> {quantity}</p>
              </div>
              <div className="flex justify-center gap-3 pt-2">
                <button
                  onClick={() => setIsSubmitted(false)}
                  className="px-4 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white font-bold text-xs cursor-pointer"
                >
                  Edit Details
                </button>
                <button
                  onClick={onClose}
                  className="px-6 py-2.5 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-bold text-xs cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    Brand / Business Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Shinwari Palace / Grand Marquee"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:border-yellow-400 focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    Contact Person Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={contactPerson}
                    onChange={(e) => setContactPerson(e.target.value)}
                    placeholder="e.g. Asfandyar Khan"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:border-yellow-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    WhatsApp / Mobile Number *
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="0302 9443537"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:border-yellow-400 focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    City / Location
                  </label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    placeholder="Peshawar, Mardan, Swat, Islamabad..."
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:border-yellow-400 focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    Business Sector
                  </label>
                  <select
                    value={businessType}
                    onChange={(e) => setBusinessType(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:border-yellow-400 focus:outline-none cursor-pointer"
                  >
                    <option>Restaurant / Cafe</option>
                    <option>Wedding Hall / Marquee</option>
                    <option>Hotel & Resort</option>
                    <option>Corporate Office</option>
                    <option>Hospital / Medical Center</option>
                    <option>Gym / Fitness Center</option>
                    <option>Educational Institute</option>
                    <option>Other Custom Venture</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    Bottle Style / Size
                  </label>
                  <select
                    value={bottleSize}
                    onChange={(e) => setBottleSize(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:border-yellow-400 focus:outline-none cursor-pointer"
                  >
                    <option>330ml Mini Executive</option>
                    <option>500ml Standard Dining</option>
                    <option>750ml Premium Event</option>
                    <option>1.5 Ltr Family Table</option>
                    <option>19 Ltr Bulk Dispenser</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    Expected Volume
                  </label>
                  <select
                    value={quantity}
                    onChange={(e) => setQuantity(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:border-yellow-400 focus:outline-none cursor-pointer"
                  >
                    <option>25 Cartons (Trial batch)</option>
                    <option>50 Cartons (Popular)</option>
                    <option>100 Cartons (Wholesale Tier)</option>
                    <option>250+ Cartons (Mega Commercial)</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    Custom Cap Color
                  </label>
                  <select
                    value={capColor}
                    onChange={(e) => setCapColor(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:border-yellow-400 focus:outline-none"
                  >
                    <option>Classic Sky Blue</option>
                    <option>Premium Matte Black</option>
                    <option>Luxury Metallic Gold</option>
                    <option>Royal Navy Blue</option>
                    <option>Crystal Clear White</option>
                    <option>Emerald Green</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    Label Finish / Material
                  </label>
                  <select
                    value={labelType}
                    onChange={(e) => setLabelType(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:border-yellow-400 focus:outline-none"
                  >
                    <option>Waterproof Metallic Foil</option>
                    <option>High Gloss BOPP Film</option>
                    <option>Matte Soft-Touch Velvet</option>
                    <option>Transparent Ultra-Clear Label</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  Design Notes / Specific Requirements
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="Tell us if you have existing logo vectors or need our design department to create custom artwork..."
                  className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:border-yellow-400 focus:outline-none"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 shadow-lg shadow-yellow-900/30 transition-all cursor-pointer"
                id="branding-submit-whatsapp-btn"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Submit Private Label Details to WhatsApp ({WHATSAPP_PHONE_DISPLAY})</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
