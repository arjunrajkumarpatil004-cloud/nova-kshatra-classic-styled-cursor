import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import { ChevronRight, Heart, Minus, Plus, RotateCcw, ShoppingBag, Truck } from 'lucide-react';
import products from '../data/products.js';
import SafeImage from '../components/SafeImage.jsx';
import Rating from '../components/Rating.jsx';
import ProductGrid from '../components/ProductGrid.jsx';
import NotFound from './NotFound.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { MAX_QTY, discountPercent, formatPrice } from '../utils/format.js';

export default function ProductDetails() {
  const { id } = useParams();
  const product = products.find((p) => p.id === Number(id));
  const { addItem } = useCart();
  const { has, toggle } = useWishlist();
  const [qty, setQty] = useState(1);

  // Reset the quantity when navigating between products.
  useEffect(() => {
    setQty(1);
  }, [id]);

  if (!product) return <NotFound message="We could not find that product." />;

  const saved = has(product.id);
  const discount = discountPercent(product);
  const related = products
    .filter((p) => p.category === product.category && p.id !== product.id)
    .slice(0, 4);

  return (
    <div className="container-x py-8">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-1 text-xs text-muted">
        <Link to="/" className="hover:text-ink">Home</Link>
        <ChevronRight size={12} />
        <Link to="/shop" className="hover:text-ink">Shop</Link>
        <ChevronRight size={12} />
        <Link to={`/shop?category=${encodeURIComponent(product.category)}`} className="hover:text-ink">
          {product.category}
        </Link>
        <ChevronRight size={12} />
        <span className="text-ink">{product.name}</span>
      </nav>

      <div className="grid gap-8 md:grid-cols-2 lg:gap-14">
        <div className="relative">
          <SafeImage src={product.image} alt={product.name} className="aspect-[4/5] w-full rounded-sm" />
          {discount > 0 && (
            <span className="absolute left-3 top-3 rounded-sm bg-accent px-2.5 py-1 text-xs font-medium text-white">
              {discount}% off
            </span>
          )}
        </div>

        <div className="md:py-2">
          <Link
            to={`/shop?category=${encodeURIComponent(product.category)}`}
            className="text-sm text-muted hover:text-accent"
          >
            {product.category}
          </Link>
          <h1 className="mt-1 text-3xl">{product.name}</h1>

          <div className="mt-3 flex items-center gap-3">
            <Rating value={product.rating} size={16} />
            <span className="text-sm text-muted">{product.reviews} reviews</span>
          </div>

          <div className="mt-5 flex items-baseline gap-3">
            <span className="text-2xl font-bold">{formatPrice(product.price)}</span>
            {product.originalPrice && (
              <span className="text-base text-muted line-through">{formatPrice(product.originalPrice)}</span>
            )}
          </div>

          <p className="mt-5 max-w-prose leading-relaxed text-muted">{product.description}</p>

          <div className="mt-7 flex items-center gap-4">
            <span className="text-sm font-medium" id="qty-label">Quantity</span>
            <div className="inline-flex items-center border border-line bg-white" role="group" aria-labelledby="qty-label">
              <button
                type="button"
                onClick={() => setQty((q) => Math.max(1, q - 1))}
                disabled={qty <= 1}
                aria-label="Decrease quantity"
                className="inline-flex h-10 w-10 items-center justify-center hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Minus size={16} />
              </button>
              <span className="w-10 text-center text-sm" aria-live="polite">{qty}</span>
              <button
                type="button"
                onClick={() => setQty((q) => Math.min(MAX_QTY, q + 1))}
                disabled={qty >= MAX_QTY}
                aria-label="Increase quantity"
                className="inline-flex h-10 w-10 items-center justify-center hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-40"
              >
                <Plus size={16} />
              </button>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <button type="button" onClick={() => addItem(product.id, qty)} className="btn-primary flex-1 py-3">
              <ShoppingBag size={17} />
              Add to cart
            </button>
            <button
              type="button"
              onClick={() => toggle(product.id)}
              aria-pressed={saved}
              className="btn-outline py-3"
            >
              <Heart size={17} className={saved ? 'fill-accent text-accent' : ''} />
              {saved ? 'Saved to wishlist' : 'Add to wishlist'}
            </button>
          </div>

          <ul className="mt-8 space-y-3 border-t border-line pt-6 text-sm text-muted">
            <li className="flex items-center gap-3">
              <Truck size={18} className="text-accent" />
              Ships in 1 to 2 working days. Free above ₹2,999.
            </li>
            <li className="flex items-center gap-3">
              <RotateCcw size={18} className="text-accent" />
              Return unused items within 30 days.
            </li>
          </ul>
        </div>
      </div>

      {related.length > 0 && (
        <section className="mt-16 border-t border-line pt-10">
          <h2 className="mb-7 text-2xl">More from {product.category}</h2>
          <ProductGrid products={related} className="grid-cols-2 lg:grid-cols-4" />
        </section>
      )}
    </div>
  );
}
