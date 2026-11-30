import { Link } from 'react-router-dom';
import { CATEGORIES } from '../data/products.js';

export default function Footer() {
  return (
    <footer className="bg-ink text-white/80">
      <div className="container-x grid gap-10 py-14 sm:grid-cols-2 lg:grid-cols-4">
        <div>
          <p className="font-display text-2xl font-semibold tracking-[0.18em] text-white">NOVA</p>
          <p className="mt-3 max-w-xs text-sm text-white/60">
            Menswear, footwear and everyday gear inspired by Indian craft, courage and timeless design.
          </p>
        </div>

        <div>
          <h3 className="font-sans text-sm font-bold tracking-normal text-white">Shop</h3>
          <ul className="mt-3 space-y-2 text-sm">
            {CATEGORIES.map((c) => (
              <li key={c}>
                <Link to={`/shop?category=${encodeURIComponent(c)}`} className="hover:text-white">
                  {c}
                </Link>
              </li>
            ))}
            <li>
              <Link to="/shop" className="hover:text-white">
                All products
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-sans text-sm font-bold tracking-normal text-white">Your account</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/cart" className="hover:text-white">
                Cart
              </Link>
            </li>
            <li>
              <Link to="/wishlist" className="hover:text-white">
                Wishlist
              </Link>
            </li>
            <li>
              <Link to="/checkout" className="hover:text-white">
                Checkout
              </Link>
            </li>
          </ul>
        </div>

        <div>
          <h3 className="font-sans text-sm font-bold tracking-normal text-white">About NOVA</h3>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <Link to="/about" className="hover:text-white">
                Our story
              </Link>
            </li>
            <li>
              <Link to="/about" className="hover:text-white">
                Shipping and returns
              </Link>
            </li>
          </ul>
        </div>
      </div>

      <div className="border-t border-white/10">
        <div className="container-x flex flex-col gap-1 py-5 text-xs text-white/50 sm:flex-row sm:justify-between">
          <p>© 2026 NOVA. This is a demonstration store, no real orders are taken.</p>
          <p>Prices in Indian rupees (INR).</p>
        </div>
      </div>
    </footer>
  );
}
