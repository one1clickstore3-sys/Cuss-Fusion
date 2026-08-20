import { 
  db, 
  collection, 
  doc, 
  getDoc, 
  getDocs, 
  setDoc, 
  updateDoc, 
  addDoc, 
  query, 
  where, 
  onSnapshot 
} from '../lib/firebase';
import { ProductItem } from '../types';
import { PRODUCTS_DATA } from '../data';

const PRODUCTS_COLLECTION = 'products';

// Enhanced initial seed items with SKU, stock, and wholesale pricing
export const DEFAULT_PRODUCTS: ProductItem[] = PRODUCTS_DATA.map((p, idx) => ({
  ...p,
  sku: p.id === 'zeyno' ? 'SKU-ZEYNO-001' : 'SKU-ELORA-002',
  category: 'Natural Mineral Water',
  active: true,
  stock: p.status === 'active' ? 500 : 150,
  wholesalePrice: p.id === 'zeyno' ? 720 : 1350,
  marketerPrice: p.id === 'zeyno' ? 880 : 1650,
  packagingTypes: p.packagingTypes.map((pkg, pIdx) => ({
    ...pkg,
    sku: `${p.id.toUpperCase()}-${pkg.size.replace(/\s+/g, '')}`,
    stock: 200,
    wholesalePrice: Math.round(pkg.price * 0.75), // 25% wholesale discount
    moq: pkg.size.includes('19') ? 5 : 10,
  })),
  createdAt: new Date().toISOString(),
  updatedAt: new Date().toISOString(),
}));

/**
 * Fetch all products from Firestore.
 * Automatically seeds default products into Firestore if the collection is empty.
 */
export async function getProducts(): Promise<ProductItem[]> {
  try {
    const productsRef = collection(db, PRODUCTS_COLLECTION);
    const snap = await getDocs(productsRef);

    if (snap.empty) {
      console.log('[ProductsService] Products collection empty. Auto-seeding initial products...');
      const seeded: ProductItem[] = [];
      for (const prod of DEFAULT_PRODUCTS) {
        const prodDocRef = doc(db, PRODUCTS_COLLECTION, prod.id);
        await setDoc(prodDocRef, prod);
        seeded.push(prod);
      }
      return seeded;
    }

    return snap.docs.map((docSnap) => {
      const data = docSnap.data() as ProductItem;
      return { ...data, id: docSnap.id };
    });
  } catch (error) {
    console.error('[ProductsService] Error fetching products from Firestore:', error);
    // Fallback to local default data if Firestore read error occurs
    return DEFAULT_PRODUCTS;
  }
}

/**
 * Subscribe to real-time products updates
 */
export function subscribeToProducts(callback: (products: ProductItem[]) => void): () => void {
  try {
    const productsRef = collection(db, PRODUCTS_COLLECTION);
    const unsubscribe = onSnapshot(productsRef, async (snap) => {
      if (snap.empty) {
        // Seed if empty
        const initial = await getProducts();
        callback(initial);
      } else {
        const items = snap.docs.map((docSnap) => ({
          ...docSnap.data(),
          id: docSnap.id,
        })) as ProductItem[];
        callback(items);
      }
    }, (error) => {
      console.error('[ProductsService] Snapshot error:', error);
      callback(DEFAULT_PRODUCTS);
    });
    return unsubscribe;
  } catch (err) {
    console.error('[ProductsService] Subscription error:', err);
    callback(DEFAULT_PRODUCTS);
    return () => {};
  }
}

/**
 * Retrieve verified live price and stock from Firestore for an item
 */
export async function getVerifiedProductPrice(
  productId: string, 
  packagingSize: string, 
  isWholesaler: boolean = false
): Promise<{ unitPrice: number; inStock: boolean; currentStock: number; sku: string }> {
  try {
    const prodDocRef = doc(db, PRODUCTS_COLLECTION, productId);
    const snap = await getDoc(prodDocRef);

    if (snap.exists()) {
      const prod = snap.data() as ProductItem;
      const pkg = prod.packagingTypes?.find((p) => p.size === packagingSize);
      if (pkg) {
        const unitPrice = isWholesaler && pkg.wholesalePrice ? pkg.wholesalePrice : pkg.price;
        const currentStock = pkg.stock ?? prod.stock ?? 100;
        return {
          unitPrice,
          inStock: currentStock > 0,
          currentStock,
          sku: pkg.sku || `${prod.id}-${packagingSize}`,
        };
      }
    }
  } catch (e) {
    console.error('[ProductsService] Live price verification error:', e);
  }

  // Fallback to default array
  const fallback = DEFAULT_PRODUCTS.find((p) => p.id === productId);
  const pkgFallback = fallback?.packagingTypes.find((p) => p.size === packagingSize);
  const price = pkgFallback ? (isWholesaler && pkgFallback.wholesalePrice ? pkgFallback.wholesalePrice : pkgFallback.price) : 500;
  return {
    unitPrice: price,
    inStock: true,
    currentStock: 100,
    sku: pkgFallback?.sku || `${productId}-${packagingSize}`,
  };
}

/**
 * Admin: Update product details and stock in Firestore
 */
export async function updateProductInFirestore(productId: string, updates: Partial<ProductItem>): Promise<void> {
  const docRef = doc(db, PRODUCTS_COLLECTION, productId);
  await updateDoc(docRef, {
    ...updates,
    updatedAt: new Date().toISOString(),
  });
}

export async function updateProductStock(productId: string, sizeOrIndex: string | number, stock: number): Promise<void> {
  const docRef = doc(db, PRODUCTS_COLLECTION, productId);
  const snap = await getDoc(docRef);
  if (snap.exists()) {
    const prod = snap.data() as ProductItem;
    const updatedPackaging = prod.packagingTypes.map((pkg, idx) => 
      (typeof sizeOrIndex === 'number' ? idx === sizeOrIndex : pkg.size === sizeOrIndex) 
        ? { ...pkg, stock } 
        : pkg
    );
    await updateDoc(docRef, {
      packagingTypes: updatedPackaging,
      updatedAt: new Date().toISOString(),
    });
  }
}

export async function updateProductPricing(
  productId: string, 
  packagingSize: string, 
  price: number, 
  wholesalePrice?: number
): Promise<void> {
  const docRef = doc(db, PRODUCTS_COLLECTION, productId);
  const snap = await getDoc(docRef);
  if (snap.exists()) {
    const prod = snap.data() as ProductItem;
    const updatedPackaging = prod.packagingTypes.map((pkg) => 
      pkg.size === packagingSize ? { 
        ...pkg, 
        price, 
        wholesalePrice: wholesalePrice ?? pkg.wholesalePrice 
      } : pkg
    );
    await updateDoc(docRef, {
      packagingTypes: updatedPackaging,
      updatedAt: new Date().toISOString(),
    });
  }
}
