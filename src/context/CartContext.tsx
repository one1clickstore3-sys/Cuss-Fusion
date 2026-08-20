import React, { createContext, useContext, useState, useEffect } from 'react';
import { CartItem, ProductItem } from '../types';
import { useAuth } from './AuthContext';

interface CartContextType {
  items: CartItem[];
  addItem: (product: ProductItem, sizeIndex: number, quantity?: number) => void;
  removeItem: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  isCartOpen: boolean;
  setIsCartOpen: (isOpen: boolean) => void;
  itemCount: number;
  subtotal: number;
  discount: number;
  promoCode: string;
  promoDiscountPercent: number;
  applyPromoCode: (code: string) => { success: boolean; message: string };
  removePromoCode: () => void;
  shippingFee: number;
  grandTotal: number;
}

const CartContext = createContext<CartContextType | undefined>(undefined);
const CART_STORAGE_KEY = 'cuss_fusion_cart_items';

export const CartProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const { isWholesaler } = useAuth();
  const [items, setItems] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [isCartOpen, setIsCartOpen] = useState<boolean>(false);
  const [promoCode, setPromoCode] = useState<string>('');
  const [promoDiscountPercent, setPromoDiscountPercent] = useState<number>(0);

  // Sync to local storage
  useEffect(() => {
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
    } catch (e) {}
  }, [items]);

  // Recalculate prices when user role shifts (e.g. wholesaler login)
  useEffect(() => {
    setItems((prevItems) =>
      prevItems.map((item) => {
        const applicablePrice = isWholesaler && item.wholesalePrice ? item.wholesalePrice : item.regularPrice;
        return {
          ...item,
          price: applicablePrice,
        };
      })
    );
  }, [isWholesaler]);

  const addItem = (product: ProductItem, sizeIndex: number, quantity: number = 1) => {
    const pkg = product.packagingTypes[sizeIndex] || product.packagingTypes[0];
    const itemId = `${product.id}_${pkg.size.replace(/\s+/g, '')}`;
    const regularPrice = pkg.price;
    const wholesalePrice = pkg.wholesalePrice || Math.round(pkg.price * 0.75);
    const applicablePrice = isWholesaler ? wholesalePrice : regularPrice;
    const moq = isWholesaler ? (pkg.moq || 5) : 1;
    const initialQty = Math.max(quantity, isWholesaler ? moq : 1);

    setItems((prevItems) => {
      const existing = prevItems.find((i) => i.id === itemId);
      if (existing) {
        return prevItems.map((i) =>
          i.id === itemId
            ? { ...i, quantity: Math.min(i.stock, i.quantity + quantity) }
            : i
        );
      } else {
        return [
          ...prevItems,
          {
            id: itemId,
            productId: product.id,
            productName: product.name,
            urduProductName: product.urduName,
            packagingSize: pkg.size,
            packName: pkg.pack,
            sku: pkg.sku || `${product.id.toUpperCase()}-${pkg.size.replace(/\s+/g, '')}`,
            price: applicablePrice,
            regularPrice,
            wholesalePrice,
            quantity: initialQty,
            stock: pkg.stock || 200,
            image: product.image,
            moq,
          },
        ];
      }
    });

    setIsCartOpen(true);
  };

  const removeItem = (id: string) => {
    setItems((prev) => prev.filter((i) => i.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(id);
      return;
    }
    setItems((prev) =>
      prev.map((i) => {
        if (i.id === id) {
          const validQty = Math.min(i.stock, quantity);
          return { ...i, quantity: validQty };
        }
        return i;
      })
    );
  };

  const clearCart = () => {
    setItems([]);
    setPromoCode('');
    setPromoDiscountPercent(0);
    try {
      localStorage.removeItem(CART_STORAGE_KEY);
    } catch {}
  };

  const applyPromoCode = (code: string): { success: boolean; message: string } => {
    const trimmed = code.trim().toUpperCase();
    if (trimmed === 'PESHAWAR10' || trimmed === 'ZEYNO10') {
      setPromoCode(trimmed);
      setPromoDiscountPercent(10);
      return { success: true, message: '10% discount coupon applied successfully!' };
    } else if (trimmed === 'ELORAVIP25' || trimmed === 'ALOURAVIP2026') {
      setPromoCode(trimmed);
      setPromoDiscountPercent(25);
      return { success: true, message: '25% VIP launch reservation coupon applied!' };
    } else if (trimmed === 'FREESHIP') {
      setPromoCode(trimmed);
      setPromoDiscountPercent(5);
      return { success: true, message: 'Free Shipping promo activated!' };
    }
    return { success: false, message: 'Invalid promo code. Try PESHAWAR10 or ELORAVIP25' };
  };

  const removePromoCode = () => {
    setPromoCode('');
    setPromoDiscountPercent(0);
  };

  const itemCount = items.reduce((sum, item) => sum + item.quantity, 0);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  const discount = Math.round((subtotal * promoDiscountPercent) / 100);
  // Free shipping in Peshawar on orders > 1500 or if subtotal > 0
  const shippingFee = subtotal > 1500 || promoCode === 'FREESHIP' || items.length === 0 ? 0 : 150;
  const grandTotal = Math.max(0, subtotal - discount + shippingFee);

  return (
    <CartContext.Provider
      value={{
        items,
        addItem,
        removeItem,
        updateQuantity,
        clearCart,
        isCartOpen,
        setIsCartOpen,
        itemCount,
        subtotal,
        discount,
        promoCode,
        promoDiscountPercent,
        applyPromoCode,
        removePromoCode,
        shippingFee,
        grandTotal,
      }}
    >
      {children}
    </CartContext.Provider>
  );
};

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};
