import { Link } from 'react-router-dom';
import SafeImage from './SafeImage.jsx';
import Rating from './Rating.jsx';
import { useState } from 'react';
import { Check, Eye, Heart, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import { useWishlist } from '../context/WishlistContext.jsx';
import { discountPercent, formatPrice } from '../utils/format.js';

export default function ProductCard({ product }) {
  const { addItem } = useCart();
  const { has, toggle } = useWishlist();
  const saved = has(product.id);
  const discount = discountPercent(product);
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    addItem(product.id);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1300);
  };

  return (
    <article className="product-card group flex flex-col">
      <div className="relative">
        <div className="product-image-link block overflow-hidden rounded-sm">
          <SafeImage src={product.image} alt={product.name} className="aspect-[4/5] w-full" />
          <Link to={`/product/${product.id}`} className="product-view-cue"><Eye size={14} /> View details</Link>
        </div>

        {discount > 0 && (
          <span className="absolute left-2 top-2 rounded-sm bg-accent px-2 py-0.5 text-xs font-medium text-white">
            {discount}% off
          </span>
        )}

        <button
          type="button"
          onClick={() => toggle(product.id)}
          aria-pressed={saved}
          aria-label={saved ? `Remove ${product.name} from wishlist` : `Add ${product.name} to wishlist`}
          className="wishlist-pop absolute right-2 top-2 inline-flex h-9 w-9 items-center justify-center rounded-full bg-paper text-ink shadow-sm transition-colors hover:bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          <Heart size={17} className={saved ? 'fill-accent text-accent' : ''} />
        </button>
      </div>

      <div className="mt-3 flex flex-1 flex-col">
        <p className="text-xs text-muted">{product.category}</p>
        <h3 className="mt-0.5 font-sans text-sm font-medium leading-snug tracking-normal">
          <Link to={`/product/${product.id}`} className="hover:text-accent focus-visible:outline-none focus-visible:underline">
            {product.name}
          </Link>
        </h3>
        <div className="mt-1.5">
          <Rating value={product.rating} reviews={product.reviews} />
        </div>
        <div className="mt-2 flex items-baseline gap-2">
          <span className="text-sm font-bold">{formatPrice(product.price)}</span>
          {product.originalPrice && (
            <span className="text-xs text-muted line-through">{formatPrice(product.originalPrice)}</span>
          )}
        </div>
        <button
          type="button"
          onClick={handleAdd}
          className={`product-add btn-outline btn-sm mt-3 w-full ${justAdded ? 'product-added' : ''}`}
        >
          {justAdded ? <Check size={15} /> : <ShoppingBag size={15} />}
          {justAdded ? 'Added to your bag' : 'Add to cart'}
        </button>
      </div>
    </article>
  );
}
