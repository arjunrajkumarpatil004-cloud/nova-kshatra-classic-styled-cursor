import { createContext, useCallback, useContext, useMemo, useState } from 'react';
import products from '../data/products.js';
import useLocalStorage from '../hooks/useLocalStorage.js';
import { FREE_SHIPPING_THRESHOLD, MAX_QTY, SHIPPING_FEE } from '../utils/format.js';

const CartContext = createContext(null);

export function CartProvider({ children }) {
  // Only ids and quantities are persisted. Prices and names are always read
  // from the product dataset, so stored carts can never show stale prices.
  const [items, setItems] = useLocalStorage('nova-cart', []);
  const [isOpen, setIsOpen] = useState(false);

  const addItem = useCallback(
    (id, qty = 1) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.id === id);
        if (existing) {
          return prev.map((i) =>
            i.id === id ? { ...i, qty: Math.min(i.qty + qty, MAX_QTY) } : i
          );
        }
        return [...prev, { id, qty: Math.min(qty, MAX_QTY) }];
      });
      setIsOpen(true);
    },
    [setItems]
  );

  const removeItem = useCallback(
    (id) => setItems((prev) => prev.filter((i) => i.id !== id)),
    [setItems]
  );

  const setQty = useCallback(
    (id, qty) => {
      const next = Math.max(1, Math.min(qty, MAX_QTY));
      setItems((prev) => prev.map((i) => (i.id === id ? { ...i, qty: next } : i)));
    },
    [setItems]
  );

  const clearCart = useCallback(() => setItems([]), [setItems]);
  const openCart = useCallback(() => setIsOpen(true), []);
  const closeCart = useCallback(() => setIsOpen(false), []);

  const lines = useMemo(
    () =>
      items
        .map((i) => ({ product: products.find((p) => p.id === i.id), qty: Number(i.qty) || 1 }))
        .filter((l) => l.product),
    [items]
  );

  const totals = useMemo(() => {
    const count = lines.reduce((sum, l) => sum + l.qty, 0);
    const subtotal = lines.reduce((sum, l) => sum + l.product.price * l.qty, 0);
    const shipping = lines.length === 0 || subtotal >= FREE_SHIPPING_THRESHOLD ? 0 : SHIPPING_FEE;
    return {
      count,
      subtotal,
      shipping,
      total: subtotal + shipping,
      remainingForFree: Math.max(0, FREE_SHIPPING_THRESHOLD - subtotal),
    };
  }, [lines]);

  const value = {
    lines,
    ...totals,
    isOpen,
    addItem,
    removeItem,
    setQty,
    clearCart,
    openCart,
    closeCart,
  };

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart() {
  const ctx = useContext(CartContext);
  if (!ctx) throw new Error('useCart must be used inside <CartProvider>');
  return ctx;
}
