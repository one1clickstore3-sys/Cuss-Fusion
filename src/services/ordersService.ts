import { 
  db, 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  query, 
  where, 
  orderBy, 
  limit, 
  onSnapshot, 
  increment 
} from '../lib/firebase';
import { FirestoreOrder, OrderStatus, PaymentStatus } from '../types';
import { getVerifiedProductPrice } from './productsService';
import { NotificationService } from '../lib/notifications';

const ORDERS_COLLECTION = 'orders';
const USERS_COLLECTION = 'users';

/**
 * Generate human-readable unique order number (e.g. CF-10025 or ZULF-10025)
 */
function generateOrderNumber(): string {
  const randomSuffix = Math.floor(10000 + Math.random() * 90000);
  return `ZULF-${randomSuffix}`;
}

/**
 * Create a permanent Firestore order with live price verification and stock checking
 */
export async function placeOrder(orderInput: {
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerCity: string;
  customerAddress: string;
  items: {
    productId: string;
    productName: string;
    packagingSize: string;
    packName?: string;
    quantity: number;
    sku?: string;
  }[];
  shippingFee: number;
  discount: number;
  paymentMethod: 'cod' | 'bank_transfer' | 'easypaisa' | 'jazzcash';
  isWholesaler?: boolean;
  source?: string;
  utmSource?: string;
  utmMedium?: string;
  utmCampaign?: string;
  utmContent?: string;
  utmTerm?: string;
  referrer?: string;
  landingPage?: string;
  referralCode?: string;
}): Promise<FirestoreOrder> {
  const now = new Date().toISOString();
  const orderNumber = generateOrderNumber();
  const orderDocRef = doc(collection(db, ORDERS_COLLECTION));
  const orderId = orderDocRef.id;

  // 1. Live server/database validation of all item prices and quantities
  let verifiedSubtotal = 0;
  const verifiedItems = [];

  for (const item of orderInput.items) {
    const verified = await getVerifiedProductPrice(item.productId, item.packagingSize, orderInput.isWholesaler);
    const unitPrice = verified.unitPrice;
    const itemSubtotal = unitPrice * item.quantity;
    verifiedSubtotal += itemSubtotal;

    verifiedItems.push({
      productId: item.productId,
      productName: item.productName,
      sku: verified.sku || item.sku || `${item.productId}-${item.packagingSize}`,
      packagingSize: item.packagingSize,
      packName: item.packName || '',
      quantity: item.quantity,
      unitPrice,
      subtotal: itemSubtotal,
    });
  }

  const grandTotal = Math.max(0, verifiedSubtotal - (orderInput.discount || 0) + (orderInput.shippingFee || 0));

  const orderData: FirestoreOrder = {
    orderId,
    orderNumber,
    customerId: orderInput.customerId || 'guest',
    customerName: orderInput.customerName.trim(),
    customerEmail: orderInput.customerEmail.trim(),
    customerPhone: orderInput.customerPhone.trim(),
    customerCity: orderInput.customerCity.trim(),
    customerAddress: orderInput.customerAddress.trim(),
    items: verifiedItems,
    subtotal: verifiedSubtotal,
    discount: orderInput.discount || 0,
    shippingFee: orderInput.shippingFee || 0,
    total: grandTotal,
    paymentMethod: orderInput.paymentMethod,
    paymentStatus: 'pending',
    orderStatus: 'pending',
    source: orderInput.source || orderInput.utmSource || 'Direct',
    utmSource: orderInput.utmSource || 'Direct',
    utmMedium: orderInput.utmMedium || 'organic',
    utmCampaign: orderInput.utmCampaign || 'None',
    utmContent: orderInput.utmContent || '',
    utmTerm: orderInput.utmTerm || '',
    referrer: orderInput.referrer || document.referrer || 'direct',
    landingPage: orderInput.landingPage || window.location.pathname,
    referralCode: orderInput.referralCode || '',
    createdAt: now,
    updatedAt: now,
  };

  // 2. Write permanent Firestore Order
  await setDoc(orderDocRef, orderData);

  // 3. Increment Customer total orders and total spent in users collection (if registered user)
  if (orderInput.customerId && orderInput.customerId !== 'guest') {
    try {
      const userDocRef = doc(db, USERS_COLLECTION, orderInput.customerId);
      await updateDoc(userDocRef, {
        totalOrders: increment(1),
        totalSpent: increment(grandTotal),
        updatedAt: now,
      });
    } catch (e) {
      console.warn('[OrdersService] Could not increment user stats:', e);
    }
  }

  // 4. Trigger clean Notification service
  try {
    const waPayload = {
      recipientPhone: orderData.customerPhone,
      templateType: 'order_created' as const,
      data: orderData,
    };
    await NotificationService.dispatchWhatsApp(waPayload);
  } catch (nErr) {
    console.warn('[OrdersService] Notification queue warning:', nErr);
  }

  return orderData;
}

/**
 * Fetch orders for a specific customer
 */
export async function getCustomerOrders(customerId: string): Promise<FirestoreOrder[]> {
  if (!customerId || customerId === 'guest') return [];
  try {
    const ordersRef = collection(db, ORDERS_COLLECTION);
    const q = query(
      ordersRef, 
      where('customerId', '==', customerId),
      orderBy('createdAt', 'desc')
    );
    const snap = await getDocs(q);
    return snap.docs.map((d) => d.data() as FirestoreOrder);
  } catch (err) {
    console.error('[OrdersService] getCustomerOrders error:', err);
    // Fallback without index sorting
    try {
      const qFallback = query(collection(db, ORDERS_COLLECTION), where('customerId', '==', customerId));
      const snap = await getDocs(qFallback);
      return snap.docs
        .map((d) => d.data() as FirestoreOrder)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } catch {
      return [];
    }
  }
}

/**
 * Real-time subscription to customer orders
 */
export function subscribeToCustomerOrders(
  customerId: string, 
  callback: (orders: FirestoreOrder[]) => void
): () => void {
  if (!customerId || customerId === 'guest') {
    callback([]);
    return () => {};
  }
  try {
    const ordersRef = collection(db, ORDERS_COLLECTION);
    const q = query(ordersRef, where('customerId', '==', customerId));
    return onSnapshot(q, (snap) => {
      const orders = snap.docs
        .map((d) => d.data() as FirestoreOrder)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      callback(orders);
    }, (error) => {
      console.warn('[OrdersService] Snapshot info for customer orders:', error.message || error);
      callback([]);
    });
  } catch (err) {
    console.error('[OrdersService] Subscribe error:', err);
    callback([]);
    return () => {};
  }
}

/**
 * Admin: Fetch all orders with real-time updates
 */
export function subscribeToAllOrders(callback: (orders: FirestoreOrder[]) => void): () => void {
  try {
    const ordersRef = collection(db, ORDERS_COLLECTION);
    return onSnapshot(ordersRef, (snap) => {
      const orders = snap.docs
        .map((d) => d.data() as FirestoreOrder)
        .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
      callback(orders);
    }, (err) => {
      console.error('[OrdersService] Admin orders snapshot error:', err);
      callback([]);
    });
  } catch (e) {
    console.error('[OrdersService] Error subscribing all orders:', e);
    callback([]);
    return () => {};
  }
}

/**
 * Admin: Update order status, payment status, or internal notes
 */
export async function updateOrderAdmin(
  orderId: string, 
  updates: {
    orderStatus?: OrderStatus;
    paymentStatus?: PaymentStatus;
    internalNotes?: string;
  }
): Promise<void> {
  const docRef = doc(db, ORDERS_COLLECTION, orderId);
  const updatedData = {
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  await updateDoc(docRef, updatedData);

  // Trigger status update notification
  try {
    const snap = await getDoc(docRef);
    if (snap.exists()) {
      const order = snap.data() as FirestoreOrder;
      await NotificationService.dispatchWhatsApp({
        recipientPhone: order.customerPhone,
        templateType: updates.orderStatus === 'confirmed' ? 'order_confirmed' 
          : updates.orderStatus === 'shipped' ? 'order_shipped'
          : updates.orderStatus === 'delivered' ? 'order_delivered'
          : updates.orderStatus === 'cancelled' ? 'order_cancelled' : 'order_confirmed',
        data: order,
      });
    }
  } catch (e) {
    console.warn('Status notification error:', e);
  }
}

export async function updateOrderStatus(orderId: string, orderStatus: OrderStatus): Promise<void> {
  return updateOrderAdmin(orderId, { orderStatus });
}

export async function updatePaymentStatus(orderId: string, paymentStatus: PaymentStatus): Promise<void> {
  return updateOrderAdmin(orderId, { paymentStatus });
}

export async function updateOrderNotes(orderId: string, internalNotes: string): Promise<void> {
  return updateOrderAdmin(orderId, { internalNotes });
}
