import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { useCart } from '../context/CartContext';
import { getProducts } from '../services/productsService';
import { subscribeToCustomerOrders } from '../services/ordersService';
import { ProductItem, FirestoreOrder, Language } from '../types';
import { 
  X, 
  Building2, 
  ShoppingBag, 
  PackageCheck, 
  Truck, 
  Percent, 
  ShieldCheck, 
  Plus, 
  CheckCircle2, 
  CreditCard,
  FileSpreadsheet
} from 'lucide-react';

interface WholesalerDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
  onOpenCart: () => void;
}

export const WholesalerDashboardModal: React.FC<WholesalerDashboardModalProps> = ({
  isOpen,
  onClose,
  language,
  onOpenCart,
}) => {
  const { user, profile } = useAuth();
  const { addItem } = useCart();
  const isUrdu = language === 'ur';

  const [products, setProducts] = useState<ProductItem[]>([]);
  const [orders, setOrders] = useState<FirestoreOrder[]>([]);
  const [loading, setLoading] = useState(true);
  const [addedNotice, setAddedNotice] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      getProducts().then((data) => setProducts(data));
      if (user) {
        subscribeToCustomerOrders(user.uid, (ord) => {
          setOrders(ord);
          setLoading(false);
        });
      } else {
        setLoading(false);
      }
    }
  }, [isOpen, user]);

  if (!isOpen) return null;

  const handleBulkAdd = (product: ProductItem, sizeIdx: number, moq: number = 10) => {
    addItem(product, sizeIdx, moq);
    const pkg = product.packagingTypes[sizeIdx];
    setAddedNotice(`Added ${moq}x ${product.name} (${pkg.size}) to Wholesale Cart at Tier Price!`);
    setTimeout(() => setAddedNotice(null), 3500);
  };

  const totalWholesaleSpend = orders.reduce((sum, o) => sum + (o.total || 0), 0);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-6 sm:p-8 text-white max-h-[90vh] overflow-y-auto flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-yellow-500/10 border border-yellow-500/30 flex items-center justify-center text-yellow-400">
              <Building2 className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold font-display">Wholesaler & Commercial Distributor Hub</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-yellow-500/20 text-yellow-300 border border-yellow-500/40 uppercase">
                  Verified Tier
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Partner: <strong className="text-white">{profile?.fullName}</strong> • Peshawar & KP Fleet Priority
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => {
                onClose();
                onOpenCart();
              }}
              className="px-4 py-2 rounded-xl bg-yellow-500 hover:bg-yellow-400 text-slate-950 font-bold text-xs flex items-center gap-2 cursor-pointer shadow-md"
            >
              <ShoppingBag className="w-4 h-4" />
              <span>Open Bulk Cart</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Notice Alert */}
        {addedNotice && (
          <div className="mb-4 p-3 bg-yellow-950/80 border border-yellow-500/50 rounded-xl flex items-center gap-2 text-xs text-yellow-200 animate-in fade-in">
            <CheckCircle2 className="w-4 h-4 text-yellow-400 shrink-0" />
            <span>{addedNotice}</span>
          </div>
        )}

        {/* Metrics Grid */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mb-6">
          <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Wholesale Discount</span>
            <span className="text-xl font-bold text-yellow-400 font-mono">25% - 30% OFF</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Total Dispatches</span>
            <span className="text-xl font-bold text-white font-mono">{orders.length}</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Total Volume Spent</span>
            <span className="text-xl font-bold text-sky-400 font-mono">Rs. {totalWholesaleSpend}</span>
          </div>

          <div className="p-3.5 rounded-2xl bg-slate-950/60 border border-slate-800">
            <span className="text-[10px] uppercase font-bold text-slate-500 block">Factory Priority</span>
            <span className="text-xs font-bold text-emerald-400 block mt-1">Same-Day Cleanroom Dispatch</span>
          </div>
        </div>

        {/* Wholesale Bulk Products Catalog */}
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <h4 className="text-sm font-bold text-white uppercase tracking-wider flex items-center gap-2">
              <PackageCheck className="w-4 h-4 text-yellow-400" />
              <span>Wholesale Catalog & Minimum Order Quantities (MOQ)</span>
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {products.map((product) => (
              <div
                key={product.id}
                className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 hover:border-yellow-500/30 transition-all space-y-3 flex flex-col justify-between"
              >
                <div className="flex items-center gap-3">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-16 h-16 object-contain rounded-xl bg-slate-900 border border-slate-800 p-1 shrink-0"
                    referrerPolicy="no-referrer"
                  />
                  <div>
                    <h5 className="text-sm font-bold text-white font-display">{product.name}</h5>
                    <p className="text-xs text-slate-400 line-clamp-1">{product.tagline}</p>
                    <span className="text-[10px] text-yellow-400 font-mono font-bold">
                      SKU: {product.sku || product.id}
                    </span>
                  </div>
                </div>

                {/* Packaging Variations with Wholesale Pricing */}
                <div className="space-y-2 pt-2 border-t border-slate-800/80">
                  {product.packagingTypes.map((pkg, idx) => {
                    const wholesaleRate = pkg.wholesalePrice || Math.round(pkg.price * 0.75);
                    const moq = pkg.moq || (pkg.size.includes('19') ? 5 : 10);
                    return (
                      <div
                        key={idx}
                        className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between gap-2 text-xs"
                      >
                        <div>
                          <div className="font-bold text-slate-200">{pkg.size} - {pkg.pack}</div>
                          <div className="flex items-center gap-2 text-[11px]">
                            <span className="line-through text-slate-500">Retail: Rs. {pkg.price}</span>
                            <span className="text-yellow-400 font-bold font-mono">Wholesale: Rs. {wholesaleRate}</span>
                            <span className="text-slate-400">(MOQ: {moq})</span>
                          </div>
                        </div>

                        <button
                          onClick={() => handleBulkAdd(product, idx, moq)}
                          className="px-3 py-1.5 rounded-lg bg-yellow-500/20 hover:bg-yellow-500 text-yellow-300 hover:text-slate-950 font-bold text-[11px] flex items-center gap-1 transition-colors cursor-pointer border border-yellow-500/40"
                        >
                          <Plus className="w-3 h-3" />
                          <span>Add {moq}x</span>
                        </button>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
