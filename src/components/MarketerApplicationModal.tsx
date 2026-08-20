import React, { useState } from 'react';
import { Language } from '../types';
import { 
  WHATSAPP_PHONE_DISPLAY, 
  generateMarketerInquiryMessage, 
  openWhatsApp 
} from '../lib/whatsapp';
import { 
  X, 
  Sparkles, 
  Phone, 
  Mail, 
  Globe, 
  CheckCircle2, 
  MessageCircle,
  Users,
  Share2
} from 'lucide-react';

interface MarketerApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const MarketerApplicationModal: React.FC<MarketerApplicationModalProps> = ({
  isOpen,
  onClose,
  language,
}) => {
  const isUrdu = language === 'ur';

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [email, setEmail] = useState('');
  const [cityCountry, setCityCountry] = useState('Peshawar, Pakistan');
  const [channels, setChannels] = useState('TikTok & Instagram Reels');
  const [socialHandle, setSocialHandle] = useState('');
  const [audienceSize, setAudienceSize] = useState('10K - 50K Followers');
  const [strategyNotes, setStrategyNotes] = useState('');

  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    if (!fullName.trim() || !phone.trim()) {
      alert('Please provide your full name and phone/WhatsApp number.');
      return;
    }

    const marketingDetails = socialHandle.trim() 
      ? `${channels} (Handle: ${socialHandle.trim()})`
      : channels;

    const waMessage = generateMarketerInquiryMessage({
      fullName: fullName.trim(),
      phone: phone.trim(),
      email: email.trim() || undefined,
      city: cityCountry.trim(),
      experience: 'Affiliate Marketing & Brand Promotion',
      marketingChannels: marketingDetails,
      targetAudienceOrReach: audienceSize,
      notes: strategyNotes.trim() || 'Excited to promote ZEYNO and ELORA waters and earn recurring sales commissions.',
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
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 text-purple-400 mb-3">
            <Users className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold font-display">
            {isUrdu ? 'مارکیٹر اور انفلوانسر الحاق پارٹنرشپ' : 'Join as Marketer & Affiliate Partner'}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {isUrdu 
              ? `زینو اور ایلورا کی تشہیر کریں اور کمیشن حاصل کریں • رابطہ بذریعہ واٹس ایپ: ${WHATSAPP_PHONE_DISPLAY}` 
              : `Earn lucrative commissions promoting pure mineral hydration across your network via WhatsApp (${WHATSAPP_PHONE_DISPLAY})`}
          </p>
        </div>

        {/* Info Banner */}
        <div className="mb-5 p-3.5 rounded-2xl bg-purple-950/30 border border-purple-500/30 flex items-center gap-3 text-xs text-purple-200">
          <MessageCircle className="w-5 h-5 text-purple-400 shrink-0" />
          <span>
            {isUrdu
              ? `تفصیلات جمع کرانے پر یہ درخواست براہ راست CUSS FUSION کے واٹس ایپ (${WHATSAPP_PHONE_DISPLAY}) پر ارسال ہوگی۔`
              : `Your marketer application will be instantly compiled and sent to CUSS FUSION Management on WhatsApp (${WHATSAPP_PHONE_DISPLAY}).`}
          </span>
        </div>

        {submitted ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-bold text-white">Marketer Application Opened in WhatsApp!</h4>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Please tap <strong>Send</strong> in WhatsApp to deliver your marketing proposal. Our marketing coordinator will assign your partner code and commission terms.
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
                className="px-6 py-2 rounded-xl bg-purple-600 hover:bg-purple-500 text-white text-xs font-bold transition-colors cursor-pointer"
              >
                Done
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 text-xs">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Full Name *</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Shahid Afridi"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:border-purple-500"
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
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white font-mono focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Email Address (Optional)</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="marketer@gmail.com"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">City / Region</label>
                <input
                  type="text"
                  value={cityCountry}
                  onChange={(e) => setCityCountry(e.target.value)}
                  placeholder="Peshawar / Islamabad / Mardan"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:border-purple-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Primary Promotion Channel</label>
                <select
                  value={channels}
                  onChange={(e) => setChannels(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:border-purple-500 font-medium"
                >
                  <option value="TikTok & Instagram Reels">TikTok & Instagram Reels</option>
                  <option value="Facebook Pages & Groups">Facebook Pages & Groups</option>
                  <option value="Direct Sales / Corporate B2B Agent">Direct Sales / Corporate B2B Agent</option>
                  <option value="Gyms, Fitness & Sports Clubs">Gyms, Fitness & Sports Clubs</option>
                  <option value="Restaurants & Catering Network">Restaurants & Catering Network</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Profile Handle / Social Link</label>
                <input
                  type="text"
                  value={socialHandle}
                  onChange={(e) => setSocialHandle(e.target.value)}
                  placeholder="@yourhandle or profile URL"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:border-purple-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Audience Size / Monthly Reach</label>
                <select
                  value={audienceSize}
                  onChange={(e) => setAudienceSize(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:border-purple-500 font-medium"
                >
                  <option value="5K - 25K Followers / Local Network">5K - 25K Followers / Local Network</option>
                  <option value="25K - 100K Followers">25K - 100K Followers</option>
                  <option value="100K - 500K Followers">100K - 500K Followers</option>
                  <option value="500K+ Mega Creator / Agency">500K+ Mega Creator / Marketing Agency</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Strategy / Experience Notes</label>
                <textarea
                  rows={2}
                  value={strategyNotes}
                  onChange={(e) => setStrategyNotes(e.target.value)}
                  placeholder="How do you plan to market ZEYNO and ELORA mineral waters to your network?"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:border-purple-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="w-full mt-2 py-3 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg shadow-purple-950/40"
              id="marketer-submit-whatsapp-btn"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Submit Marketer Details via WhatsApp ({WHATSAPP_PHONE_DISPLAY})</span>
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
