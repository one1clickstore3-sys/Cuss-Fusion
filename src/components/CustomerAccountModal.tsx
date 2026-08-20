import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { subscribeToCustomerOrders } from '../services/ordersService';
import { getUserApplication } from '../services/applicationsService';
import { FirestoreOrder, Application, Language } from '../types';
import { 
  X, 
  User, 
  ShoppingBag, 
  Calendar, 
  MapPin, 
  Phone, 
  Mail, 
  LogOut, 
  Building2, 
  Sparkles, 
  CheckCircle2, 
  Clock, 
  Truck, 
  AlertCircle,
  Edit2,
  Save,
  ChevronDown,
  ChevronUp,
  ShieldCheck
} from 'lucide-react';

interface CustomerAccountModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onOpenWholesalerApp: () => void;
  onOpenMarketerApp: () => void;
  onOpenWholesalerDashboard: () => void;
  onOpenMarketerDashboard: () => void;
  onOpenAdminDashboard: () => void;
}

export const CustomerAccountModal: React.FC<CustomerAccountModalProps> = ({
  isOpen,
  onClose,
  language,
  onOpenWholesalerApp,
  onOpenMarketerApp,
  onOpenWholesalerDashboard,
  onOpenMarketerDashboard,
  onOpenAdminDashboard,
}) => {
  const { user, profile, logout, updateUserProfile, isAdmin, isWholesaler, isMarketer } = useAuth();
  const isUrdu = language === 'ur';

  const [activeTab, setActiveTab] = useState<'orders' | 'profile' | 'partners'>('orders');
  const [orders, setOrders] = useState<FirestoreOrder[]>([]);
  const [loadingOrders, setLoadingOrders] = useState<boolean>(true);
  const [selectedOrder, setSelectedOrder] = useState<FirestoreOrder | null>(null);
  const [userApp, setUserApp] = useState<Application | null>(null);

  // Profile Edit State
  const [isEditing, setIsEditing] = useState<boolean>(false);
  const [editName, setEditName] = useState('');
  const [editPhone, setEditPhone] = useState('');
  const [editCity, setEditCity] = useState('');
  const [editAddress, setEditAddress] = useState('');
  const [saveSuccess, setSaveSuccess] = useState(false);

  useEffect(() => {
    if (profile) {
      setEditName(profile.fullName || '');
      setEditPhone(profile.phone || '');
      setEditCity(profile.city || '');
      setEditAddress(profile.address || '');
    }
  }, [profile]);

  useEffect(() => {
    if (user) {
      setLoadingOrders(true);
      const unsubscribe = subscribeToCustomerOrders(user.uid, (data) => {
        setOrders(data);
        setLoadingOrders(false);
      });

      getUserApplication(user.uid).then((app) => setUserApp(app));

      return () => unsubscribe();
    }
  }, [user]);

  if (!isOpen || !user) return null;

  const handleSaveProfile = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      await updateUserProfile({
        fullName: editName,
        phone: editPhone,
        city: editCity,
        address: editAddress,
      });
      setIsEditing(false);
      setSaveSuccess(true);
      setTimeout(() => setSaveSuccess(false), 3000);
    } catch (err) {
      console.error('Error saving profile:', err);
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'delivered':
        return 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40';
      case 'shipped':
      case 'out_for_delivery':
        return 'bg-sky-500/20 text-sky-300 border-sky-500/40';
      case 'confirmed':
      case 'processing':
        return 'bg-indigo-500/20 text-indigo-300 border-indigo-500/40';
      case 'cancelled':
        return 'bg-red-500/20 text-red-300 border-red-500/40';
      default:
        return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40';
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-3xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-6 sm:p-8 text-white max-h-[90vh] overflow-y-auto flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-sky-500/10 border border-sky-500/30 flex items-center justify-center text-sky-400 font-bold text-lg font-display">
              {profile?.fullName ? profile.fullName.charAt(0).toUpperCase() : 'U'}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold font-display">{profile?.fullName || 'Valued Customer'}</h3>
                <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase border ${
                  profile?.accountType === 'admin' ? 'bg-purple-500/20 text-purple-300 border-purple-500/40' :
                  profile?.accountType === 'wholesaler' ? 'bg-yellow-500/20 text-yellow-300 border-yellow-500/40' :
                  profile?.accountType === 'marketer' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/40' :
                  'bg-slate-800 text-slate-300 border-slate-700'
                }`}>
                  {profile?.accountType || 'Customer'}
                </span>
              </div>
              <p className="text-xs text-slate-400 font-mono">{user.email}</p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {isAdmin && (
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenAdminDashboard();
                }}
                className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs flex items-center gap-1.5 cursor-pointer shadow-sm"
              >
                <ShieldCheck className="w-3.5 h-3.5" />
                <span>Admin Hub</span>
              </button>
            )}

            <button
              onClick={() => {
                logout();
                onClose();
              }}
              className="p-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-red-400 transition-colors"
              title="Sign Out"
            >
              <LogOut className="w-4 h-4" />
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Top Metric Cards */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Total Orders</span>
            <span className="text-lg font-bold text-white font-mono">{orders.length}</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Lifetime Spent</span>
            <span className="text-lg font-bold text-sky-400 font-mono">
              Rs. {orders.reduce((sum, o) => sum + (o.total || 0), 0)}
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Account Status</span>
            <span className="text-xs font-bold text-emerald-400 uppercase font-mono block mt-1">
              {profile?.accountStatus || 'Active'}
            </span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">City Hub</span>
            <span className="text-xs font-bold text-slate-300 block mt-1 truncate">
              {profile?.city || 'Peshawar'}
            </span>
          </div>
        </div>

        {/* Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-800 mb-6">
          <button
            onClick={() => setActiveTab('orders')}
            className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 ${
              activeTab === 'orders'
                ? 'border-sky-500 text-sky-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Order History ({orders.length})
          </button>

          <button
            onClick={() => setActiveTab('profile')}
            className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 ${
              activeTab === 'profile'
                ? 'border-sky-500 text-sky-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Profile & Address
          </button>

          <button
            onClick={() => setActiveTab('partners')}
            className={`pb-3 px-4 text-xs font-bold transition-all border-b-2 ${
              activeTab === 'partners'
                ? 'border-sky-500 text-sky-400'
                : 'border-transparent text-slate-400 hover:text-slate-200'
            }`}
          >
            Partner Programs
          </button>
        </div>

        {/* Tab 1: Orders List */}
        {activeTab === 'orders' && (
          <div className="space-y-4">
            {loadingOrders ? (
              <div className="text-center py-12 text-slate-500 text-xs">
                <span className="inline-block w-5 h-5 border-2 border-sky-400 border-t-transparent rounded-full animate-spin mb-2"></span>
                <p>Loading your orders from Firestore...</p>
              </div>
            ) : orders.length === 0 ? (
              <div className="text-center py-12 text-slate-500 space-y-2">
                <ShoppingBag className="w-10 h-10 mx-auto opacity-30" />
                <p className="text-sm font-semibold text-slate-300">No orders placed yet</p>
                <p className="text-xs text-slate-500">Your future water deliveries and orders will appear here.</p>
              </div>
            ) : (
              orders.map((order) => (
                <div
                  key={order.orderId}
                  className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 hover:border-slate-700 transition-all space-y-3"
                >
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800/80 pb-3">
                    <div className="flex items-center gap-3">
                      <span className="text-xs font-mono font-bold text-sky-400">
                        {order.orderNumber}
                      </span>
                      <span className="text-[11px] text-slate-400">
                        {new Date(order.createdAt).toLocaleDateString(undefined, { 
                          year: 'numeric', month: 'short', day: 'numeric', hour: '2-digit', minute: '2-digit' 
                        })}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      <span className={`text-[10px] font-bold uppercase px-2.5 py-0.5 rounded-full border ${getStatusColor(order.orderStatus)}`}>
                        {order.orderStatus}
                      </span>
                      <span className="text-xs font-bold font-mono text-white">
                        Rs. {order.total}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    {order.items.map((item, i) => (
                      <div key={i} className="flex justify-between text-xs text-slate-400">
                        <span>• {item.productName} ({item.packagingSize}) x{item.quantity}</span>
                        <span className="font-mono text-slate-200">Rs. {item.subtotal}</span>
                      </div>
                    ))}
                  </div>

                  <div className="pt-2 border-t border-slate-800/60 flex items-center justify-between text-[11px] text-slate-500">
                    <span className="truncate pr-2">📍 {order.customerAddress}</span>
                    <span className="shrink-0 font-medium text-slate-400">Payment: {order.paymentMethod.toUpperCase()}</span>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 2: Profile Settings */}
        {activeTab === 'profile' && (
          <form onSubmit={handleSaveProfile} className="space-y-4 max-w-lg">
            {saveSuccess && (
              <div className="p-3 bg-emerald-950/80 border border-emerald-500/50 rounded-xl flex items-center gap-2 text-xs text-emerald-200">
                <CheckCircle2 className="w-4 h-4 text-emerald-400" />
                <span>Profile details saved to Cloud Firestore!</span>
              </div>
            )}

            <div>
              <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                Full Name:
              </label>
              <input
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-sky-500"
              />
            </div>

            <div>
              <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                Phone Number (WhatsApp):
              </label>
              <input
                type="tel"
                value={editPhone}
                onChange={(e) => setEditPhone(e.target.value)}
                className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-sky-500 font-mono"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                  City:
                </label>
                <input
                  type="text"
                  value={editCity}
                  onChange={(e) => setEditCity(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-sky-500"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-300 uppercase tracking-wider mb-1">
                  Default Address:
                </label>
                <input
                  type="text"
                  value={editAddress}
                  onChange={(e) => setEditAddress(e.target.value)}
                  className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-sky-500"
                />
              </div>
            </div>

            <button
              type="submit"
              className="py-2.5 px-6 rounded-xl bg-sky-600 hover:bg-sky-500 text-white font-bold text-xs flex items-center gap-2 cursor-pointer shadow-md"
            >
              <Save className="w-3.5 h-3.5" />
              <span>Save Changes</span>
            </button>
          </form>
        )}

        {/* Tab 3: Partner Programs */}
        {activeTab === 'partners' && (
          <div className="space-y-4">
            {/* Wholesaler Card */}
            <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-yellow-500/10 text-yellow-400 flex items-center justify-center">
                    <Building2 className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white font-display">Wholesaler & Commercial Distributor</h4>
                    <p className="text-[11px] text-slate-400">Unlock bulk factory pricing (up to 30% discount) and carton tiers</p>
                  </div>
                </div>

                {isWholesaler ? (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenWholesalerDashboard();
                    }}
                    className="px-3 py-1.5 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-bold text-xs cursor-pointer"
                  >
                    Open Portal
                  </button>
                ) : userApp?.type === 'wholesaler' && userApp.status === 'pending' ? (
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-yellow-500/20 text-yellow-300 border border-yellow-500/40">
                    Application Pending
                  </span>
                ) : (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenWholesalerApp();
                    }}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-yellow-400 border border-yellow-500/30 font-bold text-xs cursor-pointer"
                  >
                    Apply Now
                  </button>
                )}
              </div>
            </div>

            {/* Marketer Card */}
            <div className="p-5 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2.5">
                  <div className="w-8 h-8 rounded-xl bg-emerald-500/10 text-emerald-400 flex items-center justify-center">
                    <Sparkles className="w-4 h-4" />
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-white font-display">Influencer & Marketer Affiliate</h4>
                    <p className="text-[11px] text-slate-400">Earn commissions on tracked orders via your custom referral link</p>
                  </div>
                </div>

                {isMarketer ? (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenMarketerDashboard();
                    }}
                    className="px-3 py-1.5 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-bold text-xs cursor-pointer"
                  >
                    Open Portal
                  </button>
                ) : userApp?.type === 'marketer' && userApp.status === 'pending' ? (
                  <span className="text-[11px] font-bold px-2.5 py-1 rounded-lg bg-yellow-500/20 text-yellow-300 border border-yellow-500/40">
                    Application Pending
                  </span>
                ) : (
                  <button
                    onClick={() => {
                      onClose();
                      onOpenMarketerApp();
                    }}
                    className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-emerald-400 border border-emerald-500/30 font-bold text-xs cursor-pointer"
                  >
                    Apply Now
                  </button>
                )}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
