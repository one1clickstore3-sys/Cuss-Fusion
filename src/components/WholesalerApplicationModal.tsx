import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { submitApplication } from '../services/applicationsService';
import { Language } from '../types';
import { 
  X, 
  Building2, 
  Phone, 
  Mail, 
  MapPin, 
  CheckCircle2, 
  AlertCircle, 
  ArrowRight,
  Briefcase,
  FileText
} from 'lucide-react';

interface WholesalerApplicationModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onOpenAuth: () => void;
}

export const WholesalerApplicationModal: React.FC<WholesalerApplicationModalProps> = ({
  isOpen,
  onClose,
  language,
  onOpenAuth,
}) => {
  const { user, profile } = useAuth();
  const isUrdu = language === 'ur';

  const [fullName, setFullName] = useState('');
  const [businessName, setBusinessName] = useState('');
  const [phone, setPhone] = useState('');
  const [whatsapp, setWhatsapp] = useState('');
  const [email, setEmail] = useState('');
  const [city, setCity] = useState('Peshawar');
  const [businessAddress, setBusinessAddress] = useState('');
  const [businessType, setBusinessType] = useState('Restaurant / Hotel');
  const [productCategories, setProductCategories] = useState('ZEYNO 500ml, 1.5L & 19L Refills');
  const [estimatedMonthlyPurchase, setEstimatedMonthlyPurchase] = useState('50 - 100 Cartons / Month');
  const [yearsInBusiness, setYearsInBusiness] = useState('3-5 Years');
  const [website, setWebsite] = useState('');
  const [additionalInfo, setAdditionalInfo] = useState('');

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  useEffect(() => {
    if (profile) {
      if (profile.fullName) setFullName(profile.fullName);
      if (profile.email) setEmail(profile.email);
      if (profile.phone) {
        setPhone(profile.phone);
        setWhatsapp(profile.phone);
      }
      if (profile.city) setCity(profile.city);
      if (profile.address) setBusinessAddress(profile.address);
    }
  }, [profile]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!user) {
      setError('Please sign in or register first to submit a verified wholesale application.');
      return;
    }

    setLoading(true);
    setError(null);

    try {
      await submitApplication({
        userId: user.uid,
        userName: fullName.trim(),
        userEmail: email.trim() || user.email || '',
        userPhone: phone.trim(),
        type: 'wholesaler',
        formData: {
          fullName: fullName.trim(),
          businessName: businessName.trim(),
          phone: phone.trim(),
          whatsapp: whatsapp.trim(),
          email: email.trim(),
          city: city.trim(),
          businessAddress: businessAddress.trim(),
          businessType,
          productCategories,
          estimatedMonthlyPurchase,
          yearsInBusiness,
          website: website.trim(),
          additionalInfo: additionalInfo.trim(),
        },
      });

      setSuccess(true);
    } catch (err: any) {
      console.error('Wholesaler application error:', err);
      setError(err.message || 'Failed to submit application to Firestore');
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
          className="absolute top-5 right-5 p-2 rounded-full text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="inline-flex items-center justify-center w-12 h-12 rounded-2xl bg-yellow-500/10 border border-yellow-500/30 text-yellow-400 mb-3">
            <Building2 className="w-6 h-6" />
          </div>
          <h3 className="text-2xl font-bold font-display">
            {isUrdu ? 'ہول سیل ڈسٹری بیوٹر کی درخواست' : 'Apply as Wholesaler & Distributor'}
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            {isUrdu ? 'پشاور اور خیبر پختونخوا کے لیے خصوصی فیکٹری ریٹس اور بڑی سپلائی' : 'Access tiered bulk pricing, direct factory dispatch, and credit terms'}
          </p>
        </div>

        {!user && (
          <div className="mb-5 p-3 rounded-2xl bg-yellow-950/40 border border-yellow-500/30 flex items-center justify-between gap-3 text-xs">
            <span className="text-yellow-200">
              Please sign in before submitting so your application connects with your account.
            </span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onOpenAuth();
              }}
              className="px-3 py-1 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-bold text-xs shrink-0 cursor-pointer"
            >
              Sign In Now
            </button>
          </div>
        )}

        {error && (
          <div className="mb-5 p-3 bg-red-950/80 border border-red-500/50 rounded-xl flex items-center gap-2.5 text-xs text-red-200">
            <AlertCircle className="w-4 h-4 text-red-400 shrink-0" />
            <span>{error}</span>
          </div>
        )}

        {success ? (
          <div className="text-center py-8 space-y-4">
            <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-400 flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-8 h-8" />
            </div>
            <h4 className="text-lg font-bold text-white">Application Successfully Submitted!</h4>
            <p className="text-xs text-slate-400 max-w-md mx-auto">
              Your wholesaler application is now in the Admin Review queue. Our Peshawar commercial team will review your business credentials and approve your wholesale pricing dashboard shortly.
            </p>
            <button
              onClick={onClose}
              className="px-6 py-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-white text-xs font-bold transition-colors cursor-pointer"
            >
              Close Window
            </button>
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
                  placeholder="Haji Abdul Rehman"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:border-yellow-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Business Name *</label>
                <input
                  type="text"
                  required
                  value={businessName}
                  onChange={(e) => setBusinessName(e.target.value)}
                  placeholder="Khyber Food & Beverage Mart"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:border-yellow-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Phone Number *</label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="0300 1234567"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white font-mono focus:border-yellow-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">WhatsApp Number</label>
                <input
                  type="tel"
                  value={whatsapp}
                  onChange={(e) => setWhatsapp(e.target.value)}
                  placeholder="0300 1234567"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white font-mono focus:border-yellow-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Official Email</label>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="trade@khyberfoods.pk"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:border-yellow-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">City / Region</label>
                <input
                  type="text"
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  placeholder="Peshawar / Mardan / Nowshera"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:border-yellow-500"
                />
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Warehouse / Shop Address *</label>
                <input
                  type="text"
                  required
                  value={businessAddress}
                  onChange={(e) => setBusinessAddress(e.target.value)}
                  placeholder="Shop #14, Wholesale Market, Board Bazaar, Peshawar"
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:border-yellow-500"
                />
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Business Type</label>
                <select
                  value={businessType}
                  onChange={(e) => setBusinessType(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:border-yellow-500"
                >
                  <option value="Restaurant / Hotel">Restaurant / Hotel / Banquet</option>
                  <option value="Wholesale Distributor">Wholesale Distributor / Cash & Carry</option>
                  <option value="Supermarket / Grocery">Supermarket / Grocery Chain</option>
                  <option value="Hospital / Corporate Clinic">Hospital / Corporate Institution</option>
                  <option value="School / College">Educational Institution</option>
                </select>
              </div>

              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Estimated Monthly Volume</label>
                <select
                  value={estimatedMonthlyPurchase}
                  onChange={(e) => setEstimatedMonthlyPurchase(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:border-yellow-500"
                >
                  <option value="20 - 50 Cartons / Month">20 - 50 Cartons / Month</option>
                  <option value="50 - 150 Cartons / Month">50 - 150 Cartons / Month</option>
                  <option value="150 - 500 Cartons / Month">150 - 500 Cartons / Month</option>
                  <option value="500+ Bulk Trailer">500+ Cartons (Commercial Bulk)</option>
                </select>
              </div>

              <div className="sm:col-span-2">
                <label className="block text-[11px] font-bold text-slate-300 uppercase mb-1">Additional Notes</label>
                <textarea
                  rows={2}
                  value={additionalInfo}
                  onChange={(e) => setAdditionalInfo(e.target.value)}
                  placeholder="Special delivery schedules, private branding requirements, etc."
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white focus:border-yellow-500"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading || !user}
              className="w-full mt-2 py-3 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-bold text-xs flex items-center justify-center gap-2 transition-all cursor-pointer shadow-lg disabled:opacity-50"
            >
              {loading ? (
                <span className="inline-block w-4 h-4 border-2 border-slate-950 border-t-transparent rounded-full animate-spin"></span>
              ) : (
                <>
                  <span>Submit Wholesaler Application</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
          </form>
        )}
      </div>
    </div>
  );
};
