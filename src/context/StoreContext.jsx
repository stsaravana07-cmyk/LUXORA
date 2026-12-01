import { createContext, useContext, useState, useEffect, useCallback } from 'react';
import {
  loadCart,
  addItemToCart,
  updateCartLineQuantity,
  removeCartLine,
} from '../services/cartService';

const WISHLIST_STORAGE_KEY = 'luxora_wishlist';

const StoreContext = createContext(null);

export function StoreProvider({ children }) {
  const [cart, setCart] = useState({
    id: null,
    checkoutUrl: null,
    totalQuantity: 0,
    subtotal: 0,
    currencyCode: 'AED',
    lines: [],
    source: 'preview',
  });
  const [cartLoading, setCartLoading] = useState(true);
  const [cartUpdating, setCartUpdating] = useState(false);
  const [storeMode, setStoreMode] = useState('preview'); // 'shopify' | 'preview'
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState(null);
  const [toast, setToast] = useState(null);

  const [wishlist, setWishlist] = useState(() => {
    try {
      const saved = localStorage.getItem(WISHLIST_STORAGE_KEY);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const showToast = useCallback((message) => {
    setToast(message);
  }, []);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  // Persist wishlist
  useEffect(() => {
    try {
      localStorage.setItem(WISHLIST_STORAGE_KEY, JSON.stringify(wishlist));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlist]);

  // Hydrate cart on mount
  useEffect(() => {
    let active = true;
    loadCart()
      .then(({ cart: loadedCart, mode }) => {
        if (!active) return;
        setCart(loadedCart);
        if (mode === 'shopify' || mode === 'preview') {
          setStoreMode(mode);
        }
      })
      .finally(() => {
        if (active) setCartLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const addToCart = useCallback(
    async ({ product, variant, quantity = 1 }) => {
      setCartUpdating(true);
      try {
        const { cart: nextCart, mode } = await addItemToCart({
          product,
          variant,
          quantity,
        });
        setCart(nextCart);
        setStoreMode(mode);
        setIsCartOpen(true);
        showToast(`Added ${product.title} to your bag`);
      } catch (err) {
        showToast(err.message || 'Unable to add item to bag');
      } finally {
        setCartUpdating(false);
      }
    },
    [showToast]
  );

  const updateLineQuantity = useCallback(
    async (lineId, quantity) => {
      setCartUpdating(true);
      try {
        const { cart: nextCart, mode } = await updateCartLineQuantity({
          lineId,
          quantity,
        });
        setCart(nextCart);
        setStoreMode(mode);
      } catch (err) {
        showToast(err.message || 'Unable to update quantity');
      } finally {
        setCartUpdating(false);
      }
    },
    [showToast]
  );

  const removeLine = useCallback(
    async (lineId) => {
      setCartUpdating(true);
      try {
        const { cart: nextCart, mode } = await removeCartLine({ lineId });
        setCart(nextCart);
        setStoreMode(mode);
        showToast('Item removed from bag');
      } catch (err) {
        showToast(err.message || 'Unable to remove item');
      } finally {
        setCartUpdating(false);
      }
    },
    [showToast]
  );

  const toggleWishlist = useCallback(
    (product) => {
      setWishlist((prev) => {
        const exists = prev.some((item) => item.handle === product.handle);
        if (exists) {
          showToast(`Removed ${product.title} from wishlist`);
          return prev.filter((item) => item.handle !== product.handle);
        }
        showToast(`Saved ${product.title} to wishlist`);
        return [
          ...prev,
          {
            id: product.id,
            handle: product.handle,
            title: product.title,
            category: product.category,
            price: product.price,
            currencyCode: product.currencyCode,
            images: product.images,
            variants: product.variants,
            options: product.options,
          },
        ];
      });
    },
    [showToast]
  );

  const isInWishlist = useCallback(
    (handle) => wishlist.some((item) => item.handle === handle),
    [wishlist]
  );

  const value = {
    cart,
    cartLoading,
    cartUpdating,
    storeMode,
    setStoreMode,
    isCartOpen,
    setIsCartOpen,
    isSearchOpen,
    setIsSearchOpen,
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    updateLineQuantity,
    removeLine,
    wishlist,
    toggleWishlist,
    isInWishlist,
    showToast,
  };

  return (
    <StoreContext.Provider value={value}>
      {children}
      {toast && (
        <div className="toast-banner" role="status" aria-live="polite">
          <span>{toast}</span>
        </div>
      )}
    </StoreContext.Provider>
  );
}

export function useStore() {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used within StoreProvider');
  }
  return ctx;
}
