import { Link } from 'react-router-dom';
import { Heart, ShoppingBag, X } from 'lucide-react';
import SafeImage from '../components/SafeImage.jsx';
import Rating from '../components/Rating.jsx';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { discountPercent, formatPrice } from '../utils/format.js';

export default function Wishlist() {
  const { items, remove } = useWishlist();
  const { addItem } = useCart();

  const moveToCart = (id) => {
    addItem(id);
    remove(id);
  };

  return (
    <div className="container-x py-10">
      <header className="mb-8">
        <h1 className="text-3xl">Wishlist</h1>
        <p className="mt-1 text-sm text-muted">
          {items.length > 0
            ? `${items.length} saved ${items.length === 1 ? 'item' : 'items'}`
            : 'Save products you like and come back to them later.'}
        </p>
      </header>

      {items.length === 0 ? (
        <div className="flex flex-col items-center border border-dashed border-line py-20 text-center">
          <Heart size={40} strokeWidth={1.25} className="text-muted" />
          <p className="mt-4 font-medium">Your wishlist is empty</p>
          <p className="mt-1 max-w-sm text-sm text-muted">
            Tap the heart on any product to save it here.
          </p>
          <Link to="/shop" className="btn-primary mt-6">
            Browse the shop
          </Link>
        </div>
      ) : (
        <ul className="divide-y divide-line border-y border-line">
          {items.map((p) => {
            const discount = discountPercent(p);
            return (
              <li key={p.id} className="flex gap-4 py-5 sm:gap-6">
                <Link to={`/product/${p.id}`} className="shrink-0">
                  <SafeImage src={p.image} alt={p.name} className="h-28 w-24 rounded-sm sm:h-32 sm:w-28" />
                </Link>

                <div className="flex min-w-0 flex-1 flex-col justify-between gap-3 sm:flex-row sm:items-center">
                  <div className="min-w-0">
                    <Link to={`/product/${p.id}`} className="font-medium hover:text-accent">
                      {p.name}
                    </Link>
                    <p className="mt-0.5 text-xs text-muted">{p.category}</p>
                    <div className="mt-1.5"><Rating value={p.rating} reviews={p.reviews} /></div>
                    <p className="mt-2 flex items-baseline gap-2 text-sm">
                      <span className="font-bold">{formatPrice(p.price)}</span>
                      {p.originalPrice && (
                        <>
                          <span className="text-xs text-muted line-through">{formatPrice(p.originalPrice)}</span>
                          <span className="text-xs font-medium text-accent">{discount}% off</span>
                        </>
                      )}
                    </p>
                  </div>

                  <div className="flex items-center gap-2">
                    <button type="button" onClick={() => moveToCart(p.id)} className="btn-primary btn-sm">
                      <ShoppingBag size={14} />
                      Move to cart
                    </button>
                    <button
                      type="button"
                      onClick={() => remove(p.id)}
                      aria-label={`Remove ${p.name} from wishlist`}
                      className="icon-btn h-9 w-9"
                    >
                      <X size={18} />
                    </button>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      )}
    </div>
  );
}
