import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { ShoppingBag, X } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import CartLine from './CartLine.jsx';
import ShippingProgress from './ShippingProgress.jsx';
import { formatPrice } from '../utils/format.js';

export default function CartDrawer() {
  const { isOpen, closeCart, lines, subtotal, count } = useCart();
  const { pathname } = useLocation();

  // Close when the route changes.
  useEffect(() => {
    closeCart();
  }, [pathname, closeCart]);

  // Escape closes the drawer; page scroll is locked while it is open.
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => e.key === 'Escape' && closeCart();
    document.addEventListener('keydown', onKey);
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = previous;
    };
  }, [isOpen, closeCart]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label="Shopping cart">
      <div className="absolute inset-0 bg-ink/40" onClick={closeCart} aria-hidden="true" />

      <aside className="absolute right-0 top-0 flex h-full w-full max-w-md flex-col bg-paper shadow-xl">
        <header className="flex items-center justify-between border-b border-line px-5 py-4">
          <h2 className="font-sans text-base font-bold tracking-normal">
            Your cart {count > 0 && <span className="font-normal text-muted">({count})</span>}
          </h2>
          <button type="button" onClick={closeCart} aria-label="Close cart" className="icon-btn">
            <X size={20} />
          </button>
        </header>

        {lines.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <ShoppingBag size={40} strokeWidth={1.25} className="text-muted" />
            <p className="mt-4 font-medium">Your cart is empty</p>
            <p className="mt-1 text-sm text-muted">Products you add will show up here.</p>
            <Link to="/shop" className="btn-primary mt-6">
              Browse the shop
            </Link>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-5">
              {lines.map((line) => (
                <CartLine key={line.product.id} line={line} onNavigate={closeCart} />
              ))}
            </ul>

            <footer className="space-y-4 border-t border-line bg-white px-5 py-5">
              <ShippingProgress subtotal={subtotal} />
              <div className="flex items-center justify-between text-sm">
                <span className="text-muted">Subtotal</span>
                <span className="text-base font-bold">{formatPrice(subtotal)}</span>
              </div>
              <p className="text-xs text-muted">Shipping is calculated at checkout.</p>
              <div className="grid grid-cols-2 gap-3">
                <Link to="/cart" className="btn-outline">
                  View cart
                </Link>
                <Link to="/checkout" className="btn-primary">
                  Checkout
                </Link>
              </div>
            </footer>
          </>
        )}
      </aside>
    </div>
  );
}
