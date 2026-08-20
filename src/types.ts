export type Language = 'en' | 'ur';

export type AccountType = 'customer' | 'wholesaler' | 'marketer' | 'admin';
export type AccountStatus = 'pending' | 'approved' | 'rejected' | 'suspended' | 'active';

export interface AppUser {
  uid: string;
  fullName: string;
  email: string;
  phone: string;
  accountType: AccountType;
  accountStatus: AccountStatus;
  city: string;
  address: string;
  createdAt: string;
  updatedAt: string;
  lastLoginAt: string;
  totalOrders?: number;
  totalSpent?: number;
  referralCode?: string;
  referredBy?: string;
}

export interface ProductItem {
  id: string;
  name: string;
  urduName: string;
  tagline: string;
  urduTagline: string;
  status: 'active' | 'upcoming';
  badge: string;
  urduBadge: string;
  description: string;
  urduDescription: string;
  image: string;
  images?: string[];
  category?: string;
  price?: number;
  wholesalePrice?: number;
  marketerPrice?: number;
  stock?: number;
  sku?: string;
  active?: boolean;
  phLevel: string;
  tdsLevel: string;
  packagingTypes: {
    size: string;
    pack: string;
    price: number;
    wholesalePrice?: number;
    popular?: boolean;
    sku?: string;
    stock?: number;
    moq?: number; // Minimum Order Quantity for wholesalers
  }[];
  keyBenefits: {
    en: string;
    ur: string;
  }[];
  mineralProfile: {
    mineral: string;
    amount: string;
    benefit: string;
  }[];
  createdAt?: string;
  updatedAt?: string;
}

export interface CartItem {
  id: string; // unique cart line ID (e.g. productId_sizeIndex)
  productId: string;
  productName: string;
  urduProductName?: string;
  packagingSize: string;
  packName: string;
  sku: string;
  price: number;
  regularPrice: number;
  wholesalePrice?: number;
  quantity: number;
  stock: number;
  image: string;
  moq?: number;
}

export type OrderStatus = 'pending' | 'confirmed' | 'processing' | 'shipped' | 'delivered' | 'cancelled' | 'returned';
export type PaymentStatus = 'pending' | 'paid' | 'failed' | 'refunded';
export type PaymentMethod = 'cod' | 'bank_transfer' | 'easypaisa' | 'jazzcash';

export interface OrderItem {
  productId: string;
  productName: string;
  sku: string;
  packagingSize: string;
  packName?: string;
  quantity: number;
  unitPrice: number;
  subtotal: number;
}

export interface FirestoreOrder {
  orderId: string;
  orderNumber: string; // e.g. CF-10001 or ZULF-10001
  customerId: string;
  customerName: string;
  customerEmail: string;
  customerPhone: string;
  customerCity: string;
  customerAddress: string;
  items: OrderItem[];
  subtotal: number;
  discount: number;
  shippingFee: number;
  total: number;
  paymentMethod: PaymentMethod;
  paymentStatus: PaymentStatus;
  orderStatus: OrderStatus;
  internalNotes?: string;
  source: string;
  utmSource: string;
  utmMedium: string;
  utmCampaign: string;
  utmContent: string;
  utmTerm?: string;
  referrer: string;
  landingPage?: string;
  referralCode?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Application {
  applicationId: string;
  userId: string;
  userName: string;
  userEmail: string;
  userPhone: string;
  type: 'wholesaler' | 'marketer';
  formData: Record<string, any>;
  status: 'pending' | 'approved' | 'rejected';
  submittedAt: string;
  reviewedAt?: string;
  reviewedBy?: string;
  rejectionReason?: string;
}

export interface SubscriptionPlan {
  id: string;
  title: string;
  urduTitle: string;
  bottleType: string;
  quantityPerDelivery: number;
  frequency: 'weekly' | 'bi-weekly' | 'monthly';
  monthlyPrice: number;
  savingsPercent: number;
  freeDispenser: boolean;
  recommendedFor: string;
  urduRecommendedFor: string;
}

export interface DeliveryShipment {
  id: string;
  orderNumber: string;
  productName: string;
  bottleCount: string;
  currentStatus: 'confirmed' | 'lab_tested' | 'dispatched' | 'out_for_delivery' | 'delivered';
  estimatedArrival: string;
  deliveryArea: string;
  driverName: string;
  driverPhone: string;
  vanNumber: string;
  lastUpdated: string;
  milestones: {
    title: string;
    urduTitle: string;
    time: string;
    completed: boolean;
    current?: boolean;
    description: string;
  }[];
}

export interface UserProfile {
  name: string;
  email: string;
  phone: string;
  address: string;
  area: string;
  isBiometricEnabled: boolean;
  biometricType: 'face' | 'fingerprint' | 'none';
  activeSubscriptionId?: string;
  cloudSyncEnabled: boolean;
  lastSyncedAt: string;
  waterGoalLiters: number;
}

export type GalleryCategory = 'all' | 'facility' | 'lab' | 'products' | 'branding' | 'fleet';

export interface GalleryItem {
  id: string;
  title: string;
  urduTitle: string;
  category: 'facility' | 'lab' | 'products' | 'branding' | 'fleet';
  url: string;
  caption: string;
  urduCaption: string;
  badge?: string;
  featured?: boolean;
}

export interface MediaState {
  customLogoUrl: string | null;
  logoMode: 'vector' | 'custom-image';
  zeynoImage: string;
  eloraImage: string;
  factoryImage: string;
  customBrandingImage: string;
  galleryItems: GalleryItem[];
}
