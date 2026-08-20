import React, { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { 
  subscribeToAllOrders, 
  updateOrderStatus, 
  updatePaymentStatus, 
  updateOrderNotes 
} from '../services/ordersService';
import { 
  getProducts, 
  updateProductStock, 
  updateProductPricing 
} from '../services/productsService';
import { 
  subscribeToApplications, 
  updateApplicationStatus 
} from '../services/applicationsService';
import { 
  FirestoreOrder, 
  ProductItem, 
  Application, 
  OrderStatus, 
  PaymentStatus, 
  Language 
} from '../types';
import { 
  X, 
  ShieldCheck, 
  ShoppingBag, 
  Users, 
  Package, 
  FileText, 
  TrendingUp, 
  Search, 
  Filter, 
  Download, 
  CheckCircle2, 
  Clock, 
  Truck, 
  AlertCircle, 
  XCircle, 
  Edit3, 
  Save, 
  Calendar, 
  Share2, 
  DollarSign,
  ChevronRight,
  Eye,
  Check,
  Ban
} from 'lucide-react';

interface AdminDashboardModalProps {
  isOpen: boolean;
  onClose: () => void;
  language: Language;
}

export const AdminDashboardModal: React.FC<AdminDashboardModalProps> = ({
  isOpen,
  onClose,
  language,
}) => {
  const { user, profile } = useAuth();
  const [activeSection, setActiveSection] = useState<'overview' | 'orders' | 'products' | 'applications' | 'analytics'>('overview');

  // Real-time Firestore state
  const [orders, setOrders] = useState<FirestoreOrder[]>([]);
  const [products, setProducts] = useState<ProductItem[]>([]);
  const [applications, setApplications] = useState<Application[]>([]);
  const [loading, setLoading] = useState<boolean>(true);

  // Filters & Search
  const [orderSearch, setOrderSearch] = useState('');
  const [orderStatusFilter, setOrderStatusFilter] = useState<string>('all');
  const [dateFilter, setDateFilter] = useState<string>('all');

  // Selected for Inspect / Edit
  const [selectedOrder, setSelectedOrder] = useState<FirestoreOrder | null>(null);
  const [selectedApp, setSelectedApp] = useState<Application | null>(null);
  const [editingNotesOrderId, setEditingNotesOrderId] = useState<string | null>(null);
  const [internalNotesText, setInternalNotesText] = useState<string>('');

  // Stock edit state
  const [editingStockSku, setEditingStockSku] = useState<{ productId: string; sizeIndex: number; currentStock: number } | null>(null);
  const [newStockValue, setNewStockValue] = useState<number>(0);

  useEffect(() => {
    if (isOpen) {
      setLoading(true);
      const unsubOrders = subscribeToAllOrders((allOrders) => {
        setOrders(allOrders);
        setLoading(false);
      });

      const unsubApps = subscribeToApplications((allApps) => {
        setApplications(allApps);
      });

      getProducts().then((prods) => setProducts(prods));

      return () => {
        unsubOrders();
        unsubApps();
      };
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Filtered Orders Logic
  const filteredOrders = orders.filter((o) => {
    const matchesSearch = 
      o.orderNumber.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.customerName.toLowerCase().includes(orderSearch.toLowerCase()) ||
      o.customerPhone.includes(orderSearch) ||
      o.customerAddress.toLowerCase().includes(orderSearch.toLowerCase());

    const matchesStatus = orderStatusFilter === 'all' || o.orderStatus === orderStatusFilter;

    let matchesDate = true;
    const orderDate = new Date(o.createdAt);
    const now = new Date();

    if (dateFilter === 'today') {
      matchesDate = orderDate.toDateString() === now.toDateString();
    } else if (dateFilter === '7days') {
      const sevenDaysAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000);
      matchesDate = orderDate >= sevenDaysAgo;
    } else if (dateFilter === '30days') {
      const thirtyDaysAgo = new Date(now.getTime() - 30 * 24 * 60 * 60 * 1000);
      matchesDate = orderDate >= thirtyDaysAgo;
    }

    return matchesSearch && matchesStatus && matchesDate;
  });

  // Overview KPIs
  const totalRevenue = orders.reduce((sum, o) => sum + (o.total || 0), 0);
  const pendingOrdersCount = orders.filter((o) => o.orderStatus === 'pending').length;
  const shippedOrdersCount = orders.filter((o) => o.orderStatus === 'shipped' || o.orderStatus === 'out_for_delivery').length;
  const deliveredOrdersCount = orders.filter((o) => o.orderStatus === 'delivered').length;
  const cancelledOrdersCount = orders.filter((o) => o.orderStatus === 'cancelled').length;
  const pendingAppsCount = applications.filter((a) => a.status === 'pending').length;

  const handleStatusChange = async (orderId: string, newStatus: OrderStatus) => {
    try {
      await updateOrderStatus(orderId, newStatus);
    } catch (e) {
      console.error('Error changing order status:', e);
    }
  };

  const handlePaymentChange = async (orderId: string, newPaymentStatus: PaymentStatus) => {
    try {
      await updatePaymentStatus(orderId, newPaymentStatus);
    } catch (e) {
      console.error('Error changing payment status:', e);
    }
  };

  const handleSaveNotes = async (orderId: string) => {
    try {
      await updateOrderNotes(orderId, internalNotesText);
      setEditingNotesOrderId(null);
    } catch (e) {
      console.error('Error updating notes:', e);
    }
  };

  const handleApproveApp = async (app: Application) => {
    try {
      await updateApplicationStatus(app.applicationId, 'approved');
      setSelectedApp(null);
    } catch (e) {
      console.error('Error approving application:', e);
    }
  };

  const handleRejectApp = async (app: Application) => {
    try {
      await updateApplicationStatus(app.applicationId, 'rejected', 'Did not meet current requirements');
      setSelectedApp(null);
    } catch (e) {
      console.error('Error rejecting application:', e);
    }
  };

  const handleSaveStock = async () => {
    if (!editingStockSku) return;
    try {
      await updateProductStock(editingStockSku.productId, editingStockSku.sizeIndex, newStockValue);
      setEditingStockSku(null);
      getProducts().then((prods) => setProducts(prods));
    } catch (e) {
      console.error('Error updating stock:', e);
    }
  };

  // CSV Export Utility
  const exportOrdersCSV = () => {
    const headers = [
      'Order Number', 'Date', 'Customer Name', 'Phone', 'Address', 'Total (PKR)', 'Status', 'Payment', 'Wholesale', 'UTM Source', 'UTM Campaign', 'Referrer'
    ];
    const rows = orders.map((o) => [
      o.orderNumber,
      new Date(o.createdAt).toISOString(),
      `"${o.customerName}"`,
      o.customerPhone,
      `"${o.customerAddress}"`,
      o.total,
      o.orderStatus,
      o.paymentStatus,
      o.isWholesaler ? 'Yes' : 'No',
      o.utmSource || 'direct',
      o.utmCampaign || '',
      o.referrer || ''
    ]);

    const csvContent = [headers.join(','), ...rows.map((r) => r.join(','))].join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', `cuss_fusion_orders_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/90 backdrop-blur-md overflow-y-auto animate-in fade-in duration-200">
      <div className="relative w-full max-w-6xl bg-slate-900 border border-slate-800 rounded-3xl shadow-2xl p-4 sm:p-8 text-white max-h-[95vh] overflow-y-auto flex flex-col">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-slate-800 pb-4 mb-6 gap-3">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-purple-500/10 border border-purple-500/30 flex items-center justify-center text-purple-400">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-xl font-bold font-display">Cuss Fusion Enterprise Admin Hub</h3>
                <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-purple-500/20 text-purple-300 border border-purple-500/40 uppercase">
                  Production Cloud
                </span>
              </div>
              <p className="text-xs text-slate-400">
                Peshawar Plant Operations • Live Firestore Connection
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={exportOrdersCSV}
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-slate-200 flex items-center gap-2 border border-slate-700 transition-colors cursor-pointer"
              title="Export all orders to CSV"
            >
              <Download className="w-3.5 h-3.5 text-sky-400" />
              <span>Export CSV</span>
            </button>

            <button
              onClick={onClose}
              className="p-2 rounded-xl text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex items-center gap-2 border-b border-slate-800 mb-6 overflow-x-auto pb-2">
          {[
            { id: 'overview', label: 'Operations Overview', icon: TrendingUp },
            { id: 'orders', label: `Orders (${orders.length})`, icon: ShoppingBag },
            { id: 'products', label: 'Inventory & SKUs', icon: Package },
            { id: 'applications', label: `Applications (${pendingAppsCount} Pending)`, icon: FileText },
            { id: 'analytics', label: 'Campaign Attribution', icon: Share2 },
          ].map((tab) => {
            const Icon = tab.icon;
            return (
              <button
                key={tab.id}
                onClick={() => setActiveSection(tab.id as any)}
                className={`flex items-center gap-2 px-4 py-2 rounded-xl text-xs font-bold whitespace-nowrap transition-all cursor-pointer ${
                  activeSection === tab.id
                    ? 'bg-purple-600 text-white shadow-md'
                    : 'text-slate-400 hover:text-white hover:bg-slate-800/60'
                }`}
              >
                <Icon className="w-4 h-4" />
                <span>{tab.label}</span>
              </button>
            );
          })}
        </div>

        {/* SECTION 1: OVERVIEW */}
        {activeSection === 'overview' && (
          <div className="space-y-6">
            {/* KPI Cards Grid */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Total Revenue</span>
                <span className="text-2xl font-bold text-purple-400 font-mono">Rs. {totalRevenue.toLocaleString()}</span>
                <span className="text-[10px] text-emerald-400 block mt-1">Live Firestore Synced</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Pending Dispatch</span>
                <span className="text-2xl font-bold text-yellow-400 font-mono">{pendingOrdersCount}</span>
                <span className="text-[10px] text-slate-400 block mt-1">Awaiting Factory Packaging</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Out for Delivery</span>
                <span className="text-2xl font-bold text-sky-400 font-mono">{shippedOrdersCount}</span>
                <span className="text-[10px] text-sky-300 block mt-1">In Peshawar Vans</span>
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/70 border border-slate-800">
                <span className="text-[10px] uppercase font-bold text-slate-500 block">Delivered</span>
                <span className="text-2xl font-bold text-emerald-400 font-mono">{deliveredOrdersCount}</span>
                <span className="text-[10px] text-emerald-400 block mt-1">Completed Deliveries</span>
              </div>
            </div>

            {/* Recent Orders Quick Snapshot */}
            <div className="p-5 rounded-2xl bg-slate-950/50 border border-slate-800 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="text-sm font-bold text-white flex items-center gap-2">
                  <ShoppingBag className="w-4 h-4 text-purple-400" />
                  <span>Recent Customer Orders</span>
                </h4>
                <button
                  onClick={() => setActiveSection('orders')}
                  className="text-xs text-sky-400 hover:underline font-bold"
                >
                  View All Orders →
                </button>
              </div>

              <div className="divide-y divide-slate-800/80">
                {orders.slice(0, 5).map((order) => (
                  <div key={order.orderId} className="py-3 flex items-center justify-between text-xs gap-3">
                    <div>
                      <span className="font-mono font-bold text-sky-400">{order.orderNumber}</span>
                      <span className="text-slate-300 font-semibold ml-2">{order.customerName}</span>
                      <span className="text-slate-500 text-[11px] ml-2 font-mono">({order.customerPhone})</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="font-mono font-bold text-white">Rs. {order.total}</span>
                      <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full uppercase ${
                        order.orderStatus === 'delivered' ? 'bg-emerald-500/20 text-emerald-300' :
                        order.orderStatus === 'shipped' ? 'bg-sky-500/20 text-sky-300' :
                        'bg-yellow-500/20 text-yellow-300'
                      }`}>
                        {order.orderStatus}
                      </span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* SECTION 2: ORDERS MANAGEMENT */}
        {activeSection === 'orders' && (
          <div className="space-y-4">
            {/* Search & Filter Bar */}
            <div className="flex flex-col sm:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-slate-500 absolute left-3 top-3" />
                <input
                  type="text"
                  value={orderSearch}
                  onChange={(e) => setOrderSearch(e.target.value)}
                  placeholder="Search by order #, customer, phone, or address..."
                  className="w-full pl-9 pr-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
                />
              </div>

              <select
                value={orderStatusFilter}
                onChange={(e) => setOrderStatusFilter(e.target.value)}
                className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
              >
                <option value="all">All Statuses</option>
                <option value="pending">Pending</option>
                <option value="confirmed">Confirmed</option>
                <option value="processing">Processing</option>
                <option value="shipped">Shipped</option>
                <option value="delivered">Delivered</option>
                <option value="cancelled">Cancelled</option>
              </select>

              <select
                value={dateFilter}
                onChange={(e) => setDateFilter(e.target.value)}
                className="px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-xs text-white focus:outline-none focus:border-purple-500"
              >
                <option value="all">All Dates</option>
                <option value="today">Today</option>
                <option value="7days">Last 7 Days</option>
                <option value="30days">Last 30 Days</option>
              </select>
            </div>

            {/* Orders Table */}
            <div className="overflow-x-auto rounded-2xl border border-slate-800 bg-slate-950/60">
              <table className="w-full text-left text-xs">
                <thead className="bg-slate-900/80 text-[11px] text-slate-400 uppercase font-bold border-b border-slate-800">
                  <tr>
                    <th className="p-3.5">Order</th>
                    <th className="p-3.5">Customer & Phone</th>
                    <th className="p-3.5">Address</th>
                    <th className="p-3.5">Amount</th>
                    <th className="p-3.5">Payment</th>
                    <th className="p-3.5">Order Status</th>
                    <th className="p-3.5 text-right">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 text-slate-300">
                  {filteredOrders.length === 0 ? (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-slate-500">
                        No orders match your filter criteria.
                      </td>
                    </tr>
                  ) : (
                    filteredOrders.map((order) => (
                      <tr key={order.orderId} className="hover:bg-slate-900/40 transition-colors">
                        <td className="p-3.5">
                          <span className="font-mono font-bold text-sky-400 block">{order.orderNumber}</span>
                          <span className="text-[10px] text-slate-500 font-mono">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </span>
                        </td>

                        <td className="p-3.5">
                          <div className="font-semibold text-white">{order.customerName}</div>
                          <div className="text-slate-400 font-mono text-[11px]">{order.customerPhone}</div>
                        </td>

                        <td className="p-3.5 max-w-[200px] truncate" title={order.customerAddress}>
                          {order.customerAddress}
                        </td>

                        <td className="p-3.5 font-mono font-bold text-white">
                          Rs. {order.total}
                        </td>

                        <td className="p-3.5">
                          <select
                            value={order.paymentStatus}
                            onChange={(e) => handlePaymentChange(order.orderId, e.target.value as PaymentStatus)}
                            className="bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-[11px] text-slate-200"
                          >
                            <option value="unpaid">Unpaid</option>
                            <option value="paid">Paid</option>
                            <option value="refunded">Refunded</option>
                          </select>
                        </td>

                        <td className="p-3.5">
                          <select
                            value={order.orderStatus}
                            onChange={(e) => handleStatusChange(order.orderId, e.target.value as OrderStatus)}
                            className="bg-slate-900 border border-slate-800 rounded-lg px-2 py-1 text-[11px] font-bold text-slate-200"
                          >
                            <option value="pending">Pending</option>
                            <option value="confirmed">Confirmed</option>
                            <option value="processing">Processing</option>
                            <option value="shipped">Shipped</option>
                            <option value="delivered">Delivered</option>
                            <option value="cancelled">Cancelled</option>
                          </select>
                        </td>

                        <td className="p-3.5 text-right">
                          <button
                            onClick={() => setSelectedOrder(order)}
                            className="p-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-sky-400 hover:text-sky-300 transition-colors"
                            title="Inspect Order Details"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                        </td>
                      </tr>
                    ))
                  )}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* SECTION 3: INVENTORY & PRODUCTS */}
        {activeSection === 'products' && (
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Package className="w-4 h-4 text-purple-400" />
              <span>Real-Time Inventory & Wholesale Pricing Control</span>
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {products.map((product) => (
                <div key={product.id} className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-3">
                  <div className="flex items-center gap-3">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-12 h-12 object-contain rounded-xl bg-slate-900 border border-slate-800 p-1 shrink-0"
                      referrerPolicy="no-referrer"
                    />
                    <div>
                      <h5 className="font-bold text-white text-sm font-display">{product.name}</h5>
                      <span className="text-[10px] text-purple-400 font-mono font-bold">
                        SKU: {product.sku || product.id}
                      </span>
                    </div>
                  </div>

                  <div className="space-y-2 pt-2 border-t border-slate-800">
                    {product.packagingTypes.map((pkg, idx) => (
                      <div key={idx} className="p-2.5 rounded-xl bg-slate-900/80 border border-slate-800 flex items-center justify-between text-xs">
                        <div>
                          <div className="font-bold text-slate-200">{pkg.size} ({pkg.pack})</div>
                          <div className="text-[11px] text-slate-400">
                            Retail: <strong className="text-white">Rs. {pkg.price}</strong> • Wholesale: <strong className="text-yellow-400">Rs. {pkg.wholesalePrice}</strong>
                          </div>
                        </div>

                        <div className="flex items-center gap-2">
                          <span className="text-xs font-mono font-bold text-emerald-400">
                            Stock: {pkg.stock || 200}
                          </span>
                          <button
                            onClick={() => {
                              setEditingStockSku({
                                productId: product.id,
                                sizeIndex: idx,
                                currentStock: pkg.stock || 200,
                              });
                              setNewStockValue(pkg.stock || 200);
                            }}
                            className="p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300"
                            title="Edit Stock Count"
                          >
                            <Edit3 className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Stock Editor Modal */}
            {editingStockSku && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80">
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-2xl max-w-sm w-full space-y-4">
                  <h5 className="text-sm font-bold text-white">Adjust Real-Time Stock Count</h5>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Available Units / Cartons in Plant:</label>
                    <input
                      type="number"
                      value={newStockValue}
                      onChange={(e) => setNewStockValue(parseInt(e.target.value) || 0)}
                      className="w-full px-3 py-2 bg-slate-950 border border-slate-800 rounded-xl text-white font-mono"
                    />
                  </div>
                  <div className="flex justify-end gap-2">
                    <button
                      onClick={() => setEditingStockSku(null)}
                      className="px-3 py-1.5 rounded-xl bg-slate-800 text-xs font-bold text-slate-300"
                    >
                      Cancel
                    </button>
                    <button
                      onClick={handleSaveStock}
                      className="px-4 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-xs font-bold text-white"
                    >
                      Update Stock
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* SECTION 4: APPLICATIONS REVIEW */}
        {activeSection === 'applications' && (
          <div className="space-y-4">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <FileText className="w-4 h-4 text-purple-400" />
              <span>Wholesaler & Marketer Application Review Queue</span>
            </h4>

            <div className="divide-y divide-slate-800 rounded-2xl border border-slate-800 bg-slate-950/60 overflow-hidden">
              {applications.length === 0 ? (
                <div className="p-8 text-center text-slate-500 text-xs">
                  No partner applications submitted yet.
                </div>
              ) : (
                applications.map((app) => (
                  <div key={app.applicationId} className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-slate-900/40 transition-colors">
                    <div>
                      <div className="flex items-center gap-2">
                        <span className={`text-[10px] font-bold px-2 py-0.5 rounded uppercase ${
                          app.type === 'wholesaler' ? 'bg-yellow-500/20 text-yellow-300' : 'bg-emerald-500/20 text-emerald-300'
                        }`}>
                          {app.type}
                        </span>
                        <h5 className="text-xs font-bold text-white">{app.userName}</h5>
                        <span className="text-[11px] text-slate-400 font-mono">({app.userPhone})</span>
                      </div>
                      <p className="text-[11px] text-slate-500 mt-1">
                        Applied: {new Date(app.createdAt).toLocaleDateString()} • Status: <strong className="uppercase text-slate-300">{app.status}</strong>
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => setSelectedApp(app)}
                        className="px-3 py-1.5 rounded-xl bg-slate-800 hover:bg-slate-700 text-xs font-bold text-sky-400 cursor-pointer"
                      >
                        Inspect Details
                      </button>

                      {app.status === 'pending' && (
                        <>
                          <button
                            onClick={() => handleApproveApp(app)}
                            className="px-3 py-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white flex items-center gap-1 cursor-pointer"
                          >
                            <Check className="w-3.5 h-3.5" />
                            <span>Approve</span>
                          </button>

                          <button
                            onClick={() => handleRejectApp(app)}
                            className="px-3 py-1.5 rounded-xl bg-red-900/60 hover:bg-red-800 text-xs font-bold text-red-300 flex items-center gap-1 cursor-pointer"
                          >
                            <Ban className="w-3.5 h-3.5" />
                            <span>Reject</span>
                          </button>
                        </>
                      )}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Application Inspector Modal */}
            {selectedApp && (
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/85">
                <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl max-w-lg w-full space-y-4 max-h-[85vh] overflow-y-auto">
                  <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                    <h5 className="font-bold text-white text-base">Application Submission Review</h5>
                    <button onClick={() => setSelectedApp(null)} className="text-slate-400 hover:text-white">
                      <X className="w-5 h-5" />
                    </button>
                  </div>

                  <div className="space-y-2 text-xs">
                    {Object.entries(selectedApp.formData).map(([k, v]) => (
                      <div key={k} className="p-2 rounded-xl bg-slate-950 border border-slate-800">
                        <span className="text-[10px] uppercase font-bold text-slate-500 block">{k}</span>
                        <span className="text-slate-200">{String(v) || '—'}</span>
                      </div>
                    ))}
                  </div>

                  {selectedApp.status === 'pending' && (
                    <div className="flex justify-end gap-2 pt-3 border-t border-slate-800">
                      <button
                        onClick={() => handleRejectApp(selectedApp)}
                        className="px-4 py-2 rounded-xl bg-red-900/60 hover:bg-red-800 text-xs font-bold text-red-300"
                      >
                        Reject Application
                      </button>
                      <button
                        onClick={() => handleApproveApp(selectedApp)}
                        className="px-4 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-xs font-bold text-white"
                      >
                        Approve & Grant {selectedApp.type.toUpperCase()} Access
                      </button>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        )}

        {/* SECTION 5: ANALYTICS & UTM CAMPAIGNS */}
        {activeSection === 'analytics' && (
          <div className="space-y-6">
            <h4 className="text-sm font-bold text-white flex items-center gap-2">
              <Share2 className="w-4 h-4 text-purple-400" />
              <span>Marketing Channels & Campaign Tracking (UTM)</span>
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
                <span className="text-[10px] font-bold uppercase text-slate-500">Top UTM Sources</span>
                {Array.from(new Set(orders.map((o) => o.utmSource || 'direct'))).map((src) => {
                  const count = orders.filter((o) => (o.utmSource || 'direct') === src).length;
                  return (
                    <div key={src} className="flex justify-between text-xs">
                      <span className="text-slate-300 font-mono">{src}</span>
                      <span className="font-bold text-white">{count} orders</span>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
                <span className="text-[10px] font-bold uppercase text-slate-500">Active Campaigns</span>
                {Array.from(new Set(orders.map((o) => o.utmCampaign || 'organic_direct'))).map((cmp) => {
                  const count = orders.filter((o) => (o.utmCampaign || 'organic_direct') === cmp).length;
                  return (
                    <div key={cmp} className="flex justify-between text-xs">
                      <span className="text-slate-300 font-mono">{cmp}</span>
                      <span className="font-bold text-sky-400">{count} orders</span>
                    </div>
                  );
                })}
              </div>

              <div className="p-4 rounded-2xl bg-slate-950/60 border border-slate-800 space-y-2">
                <span className="text-[10px] font-bold uppercase text-slate-500">Affiliate Referral Codes</span>
                {Array.from(new Set(orders.map((o) => o.referralCode).filter(Boolean))).map((ref) => {
                  const count = orders.filter((o) => o.referralCode === ref).length;
                  return (
                    <div key={ref as string} className="flex justify-between text-xs">
                      <span className="text-emerald-300 font-mono">{ref}</span>
                      <span className="font-bold text-emerald-400">{count} sales</span>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Selected Order Full Drawer / Modal */}
        {selectedOrder && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90">
            <div className="bg-slate-900 border border-slate-800 p-6 rounded-3xl max-w-lg w-full space-y-4 max-h-[85vh] overflow-y-auto">
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div>
                  <h5 className="font-bold text-white text-base font-mono">{selectedOrder.orderNumber}</h5>
                  <span className="text-[11px] text-slate-400">{new Date(selectedOrder.createdAt).toLocaleString()}</span>
                </div>
                <button onClick={() => setSelectedOrder(null)} className="text-slate-400 hover:text-white">
                  <X className="w-5 h-5" />
                </button>
              </div>

              <div className="space-y-2 text-xs">
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1">
                  <div className="font-bold text-slate-300">Customer: {selectedOrder.customerName}</div>
                  <div className="text-slate-400 font-mono">Phone: {selectedOrder.customerPhone}</div>
                  <div className="text-slate-400">Address: {selectedOrder.customerAddress}</div>
                </div>

                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1.5">
                  <div className="font-bold text-slate-300 uppercase text-[10px]">Order Items:</div>
                  {selectedOrder.items.map((it, i) => (
                    <div key={i} className="flex justify-between text-slate-300">
                      <span>{it.productName} ({it.packagingSize}) x{it.quantity}</span>
                      <span className="font-mono text-white">Rs. {it.subtotal}</span>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-slate-800 flex justify-between font-bold text-white">
                    <span>Total:</span>
                    <span className="font-mono text-sky-400">Rs. {selectedOrder.total}</span>
                  </div>
                </div>

                {/* UTM Tracking Meta */}
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 space-y-1 text-[11px] text-slate-400 font-mono">
                  <div className="font-bold text-slate-300 uppercase text-[10px] font-sans">Attribution & Traffic Meta:</div>
                  <div>Source: {selectedOrder.utmSource || 'direct'}</div>
                  <div>Medium: {selectedOrder.utmMedium || 'n/a'}</div>
                  <div>Campaign: {selectedOrder.utmCampaign || 'n/a'}</div>
                  <div>Referrer: {selectedOrder.referrer || 'direct browser'}</div>
                  {selectedOrder.referralCode && (
                    <div className="text-emerald-400 font-bold">Affiliate Ref: {selectedOrder.referralCode}</div>
                  )}
                </div>

                {/* Internal Notes */}
                <div className="space-y-1">
                  <label className="text-[11px] font-bold text-slate-300">Admin Internal Notes:</label>
                  <textarea
                    rows={2}
                    value={internalNotesText}
                    onChange={(e) => setInternalNotesText(e.target.value)}
                    placeholder="E.g. Customer requested delivery after 4 PM, call security gate..."
                    className="w-full p-2 bg-slate-950 border border-slate-800 rounded-xl text-white text-xs"
                  />
                  <button
                    onClick={() => handleSaveNotes(selectedOrder.orderId)}
                    className="px-3 py-1.5 rounded-xl bg-purple-600 hover:bg-purple-500 text-white font-bold text-xs"
                  >
                    Save Notes
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
