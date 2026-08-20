import React, { useState } from 'react';
import { CUSTOM_BRANDING_DATA, COMPANY_INFO } from '../data';
import { Language } from '../types';
import { 
  X, 
  Sparkles, 
  Send, 
  CheckCircle2, 
  Building2, 
  Phone, 
  Mail, 
  Package, 
  Calendar, 
  MapPin, 
  FileCheck 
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
  const [bottleSize, setBottleSize] = useState('500ml');
  const [quantity, setQuantity] = useState('50 Cartons');
  const [notes, setNotes] = useState('');
  const [needSamples, setNeedSamples] = useState(true);
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    try {
      confetti({
        particleCount: 80,
        spread: 80,
        origin: { y: 0.6 },
      });
    } catch {}

    const text = encodeURIComponent(
      `Hello Cuss Fusion Pvt Ltd!\n` +
      `New Private Label Branding Request:\n` +
      `• Business Name: ${businessName}\n` +
      `• Contact Person: ${contactPerson}\n` +
      `• Phone: ${phone}\n` +
      `• City: ${city}\n` +
      `• Category: ${businessType}\n` +
      `• Preferred Bottle: ${bottleSize}\n` +
      `• Order Volume: ${quantity}\n` +
      `• Request Sample Box: ${needSamples ? 'Yes, please' : 'No'}\n` +
      `• Instructions: ${notes || 'None'}`
    );

    setTimeout(() => {
      window.open(`https://wa.me/923009876543?text=${text}`, '_blank');
    }, 1000);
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
                {isUrdu ? 'مفت سیمپل باکس اور ڈیجیٹل لیبل ڈیزائن حاصل کریں' : 'Request Free Sample Kit & Digital Mockups'}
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
                {isUrdu ? 'درخواست کامیابی سے موصول ہوئی!' : 'Inquiry Sent Successfully!'}
              </h4>
              <p className="text-xs sm:text-sm text-slate-300 max-w-md mx-auto leading-relaxed">
                {isUrdu 
                  ? 'ہمارا برانڈنگ کنسلٹنٹ آپ کو واٹس ایپ پر 30 منٹ کے اندر 3D ماک اپ اور قیمت کا شیڈول فراہم کرے گا۔'
                  : 'Thank you! Our branding team at CUSS FUSION PVT LTD will review your requirements and share high-res 3D mockups and wholesale contract rates via WhatsApp.'}
              </p>
              <div className="p-4 bg-slate-900/60 rounded-2xl border border-slate-800 max-w-md mx-auto text-left text-xs space-y-1 text-slate-300">
                <p><strong>Business:</strong> {businessName || 'Your Company'}</p>
                <p><strong>Package:</strong> {bottleSize} ({quantity})</p>
                <p><strong>Status:</strong> Route to Plant Manager (Hayatabad)</p>
              </div>
              <button
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs cursor-pointer"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    Business / Event Name *
                  </label>
                  <input
                    type="text"
                    required
                    value={businessName}
                    onChange={(e) => setBusinessName(e.target.value)}
                    placeholder="e.g. Shinwari Palace / Marquee"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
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
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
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
                    placeholder="03XX-XXXXXXX"
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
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
                    className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none"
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
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:border-sky-400 focus:outline-none cursor-pointer"
                  >
                    <option>Restaurant / Cafe</option>
                    <option>Wedding Hall / Marquee</option>
                    <option>Hotel & Resort</option>
                    <option>Corporate Office</option>
                    <option>Hospital / Medical Center</option>
                    <option>Gym / Fitness Center</option>
                    <option>Educational Institute</option>
                    <option>Other Event</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-300 mb-1.5">
                    Bottle Style / Size
                  </label>
                  <select
                    value={bottleSize}
                    onChange={(e) => setBottleSize(e.target.value)}
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:border-sky-400 focus:outline-none cursor-pointer"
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
                    className="w-full px-3 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white focus:border-sky-400 focus:outline-none cursor-pointer"
                  >
                    <option>25 Cartons (Trial batch)</option>
                    <option>50 Cartons (Popular)</option>
                    <option>100 Cartons (Wholesale Tier)</option>
                    <option>250+ Cartons (Mega Commercial)</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-300 mb-1.5">
                  Special Design Notes / Branding Ideas
                </label>
                <textarea
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="e.g. Need gold foil border on dark blue label. Please send physical bottle samples to Hayatabad..."
                  className="w-full px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-white placeholder:text-slate-500 focus:border-sky-400 focus:outline-none resize-none"
                />
              </div>

              <div className="flex items-center gap-2 p-3 bg-slate-900/60 rounded-xl border border-slate-800">
                <input
                  type="checkbox"
                  id="sample-check"
                  checked={needSamples}
                  onChange={(e) => setNeedSamples(e.target.checked)}
                  className="w-4 h-4 rounded text-sky-500 accent-sky-500 cursor-pointer"
                />
                <label htmlFor="sample-check" className="text-xs text-slate-300 cursor-pointer font-medium">
                  Send a free Physical Sample Box with our brand label mockup directly to my address.
                </label>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 rounded-2xl bg-gradient-to-r from-sky-500 to-blue-600 hover:from-sky-400 hover:to-blue-500 text-white font-bold text-sm shadow-xl shadow-sky-950/50 flex items-center justify-center gap-2 transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                <span>Submit Private Label Request & Open WhatsApp</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
