import { createContext, useCallback, useContext, useMemo } from 'react';
import products from '../data/products.js';
import useLocalStorage from '../hooks/useLocalStorage.js';

const WishlistContext = createContext(null);

export function WishlistProvider({ children }) {
  const [ids, setIds] = useLocalStorage('nova-wishlist', []);

  const toggle = useCallback(
    (id) => setIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id])),
    [setIds]
  );
  const remove = useCallback((id) => setIds((prev) => prev.filter((x) => x !== id)), [setIds]);
  const has = useCallback((id) => ids.includes(id), [ids]);

  const items = useMemo(
    () => ids.map((id) => products.find((p) => p.id === id)).filter(Boolean),
    [ids]
  );

  const value = { items, count: items.length, toggle, remove, has };
  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>;
}

export function useWishlist() {
  const ctx = useContext(WishlistContext);
  if (!ctx) throw new Error('useWishlist must be used inside <WishlistProvider>');
  return ctx;
}
