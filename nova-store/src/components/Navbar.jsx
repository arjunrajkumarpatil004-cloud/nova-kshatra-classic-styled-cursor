import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation, useNavigate } from 'react-router-dom';
import { ChevronDown, Heart, Menu, Search, ShoppingBag, X } from 'lucide-react';
import SearchBar from './SearchBar.jsx';
import { CATEGORIES } from '../data/products.js';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';

const linkClass = ({ isActive }) =>
  `pb-0.5 text-sm transition-colors border-b ${
    isActive ? 'border-ink text-ink' : 'border-transparent text-muted hover:text-ink'
  }`;

const categoryLink = (c) => `/shop?category=${encodeURIComponent(c)}`;

function Badge({ count, label }) {
  if (!count) return null;
  return (
    <span
      className="absolute -right-0.5 -top-0.5 flex h-[18px] min-w-[18px] items-center justify-center rounded-full bg-accent px-1 text-[11px] font-bold text-white"
      aria-label={`${count} ${label}`}
    >
      {count}
    </span>
  );
}

export default function Navbar() {
  const { count: cartCount, openCart } = useCart();
  const { count: wishCount } = useWishlist();
  const navigate = useNavigate();
  const { pathname } = useLocation();

  const [menuOpen, setMenuOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [query, setQuery] = useState('');
  const catRef = useRef(null);

  // Close every popover when the route changes.
  useEffect(() => {
    setMenuOpen(false);
    setCatOpen(false);
    setSearchOpen(false);
  }, [pathname]);

  // Close the categories dropdown on outside click.
  useEffect(() => {
    const onDown = (e) => {
      if (catRef.current && !catRef.current.contains(e.target)) setCatOpen(false);
    };
    document.addEventListener('mousedown', onDown);
    return () => document.removeEventListener('mousedown', onDown);
  }, []);

  const submitSearch = () => {
    const q = query.trim();
    navigate(q ? `/shop?q=${encodeURIComponent(q)}` : '/shop');
    setSearchOpen(false);
    setQuery('');
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur-sm">
      <div className="bg-ink px-4 py-1.5 text-center text-xs text-white">
        THE KSHATRA EDIT · FREE SHIPPING ABOVE ₹2,999
      </div>

      <div className="container-x flex h-16 items-center justify-between gap-4">
        <div className="flex items-center gap-2 md:hidden">
          <button
            type="button"
            className="icon-btn -ml-2"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((v) => !v)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>

        <Link
          to="/"
          className="kshatra-brand max-md:absolute max-md:left-1/2 max-md:-translate-x-1/2"
          aria-label="Kshatra home"
        >
          <span className="brand-emblem" aria-hidden="true">✦</span><span className="brand-word">KSHATRA</span><small className="brand-subline">HERITAGE · MEN’S GOODS</small>
        </Link>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Main">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/shop" className={linkClass}>
            Shop
          </NavLink>

          <div className="relative" ref={catRef}>
            <button
              type="button"
              onClick={() => setCatOpen((v) => !v)}
              aria-expanded={catOpen}
              aria-haspopup="true"
              className="inline-flex items-center gap-1 border-b border-transparent pb-0.5 text-sm text-muted hover:text-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
            >
              Categories
              <ChevronDown size={14} className={catOpen ? 'rotate-180' : ''} />
            </button>
            {catOpen && (
              <ul className="absolute left-0 top-full mt-3 w-48 rounded-md border border-line bg-white py-2 shadow-md">
                {CATEGORIES.map((c) => (
                  <li key={c}>
                    <Link to={categoryLink(c)} className="block px-4 py-2 text-sm hover:bg-sand">
                      {c}
                    </Link>
                  </li>
                ))}
              </ul>
            )}
          </div>

          <NavLink to="/about" className={linkClass}>
            About
          </NavLink>
        </nav>

        <div className="flex items-center gap-1">
          <button
            type="button"
            className="icon-btn"
            aria-label="Search products"
            aria-expanded={searchOpen}
            onClick={() => setSearchOpen((v) => !v)}
          >
            <Search size={20} />
          </button>
          <Link to="/wishlist" className="icon-btn" aria-label="Wishlist">
            <Heart size={20} />
            <Badge count={wishCount} label="items in wishlist" />
          </Link>
          <button type="button" className="icon-btn" aria-label="Open cart" onClick={openCart}>
            <ShoppingBag size={20} />
            <Badge count={cartCount} label="items in cart" />
          </button>
        </div>
      </div>

      {searchOpen && (
        <div className="border-t border-line bg-paper">
          <div className="container-x py-3">
            <SearchBar
              value={query}
              onChange={setQuery}
              onSubmit={submitSearch}
              placeholder="Search by product name, then press Enter"
              autoFocus
            />
          </div>
        </div>
      )}

      {menuOpen && (
        <nav className="border-t border-line bg-paper md:hidden" aria-label="Mobile">
          <ul className="container-x divide-y divide-line py-2 text-sm">
            <li>
              <Link to="/" className="block py-3">
                Home
              </Link>
            </li>
            <li>
              <Link to="/shop" className="block py-3">
                Shop
              </Link>
            </li>
            <li className="py-3">
              <p className="text-muted">Categories</p>
              <ul className="mt-2 space-y-1 pl-3">
                {CATEGORIES.map((c) => (
                  <li key={c}>
                    <Link to={categoryLink(c)} className="block py-1.5">
                      {c}
                    </Link>
                  </li>
                ))}
              </ul>
            </li>
            <li>
              <Link to="/about" className="block py-3">
                About
              </Link>
            </li>
          </ul>
        </nav>
      )}
    </header>
  );
}
