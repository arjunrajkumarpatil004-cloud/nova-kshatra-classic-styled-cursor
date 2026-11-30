import { Link } from 'react-router-dom';
import { Minus, Plus, Trash2 } from 'lucide-react';
import SafeImage from './SafeImage.jsx';
import { useCart } from '../context/CartContext.jsx';
import { MAX_QTY, formatPrice } from '../utils/format.js';

export default function CartLine({ line, onNavigate }) {
  const { product, qty } = line;
  const { setQty, removeItem } = useCart();

  return (
    <li className="flex gap-4 py-5">
      <Link to={`/product/${product.id}`} onClick={onNavigate} className="shrink-0">
        <SafeImage src={product.image} alt={product.name} className="h-24 w-20 rounded-sm" />
      </Link>

      <div className="flex min-w-0 flex-1 flex-col">
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <Link
              to={`/product/${product.id}`}
              onClick={onNavigate}
              className="text-sm font-medium leading-snug hover:text-accent"
            >
              {product.name}
            </Link>
            <p className="mt-0.5 text-xs text-muted">{product.category}</p>
          </div>
          <p className="shrink-0 text-sm font-bold">{formatPrice(product.price * qty)}</p>
        </div>

        <div className="mt-auto flex items-center justify-between pt-3">
          <div className="inline-flex items-center border border-line bg-white">
            <button
              type="button"
              onClick={() => setQty(product.id, qty - 1)}
              disabled={qty <= 1}
              aria-label={`Decrease quantity of ${product.name}`}
              className="inline-flex h-8 w-8 items-center justify-center hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Minus size={14} />
            </button>
            <span className="w-8 text-center text-sm" aria-live="polite">
              {qty}
            </span>
            <button
              type="button"
              onClick={() => setQty(product.id, qty + 1)}
              disabled={qty >= MAX_QTY}
              aria-label={`Increase quantity of ${product.name}`}
              className="inline-flex h-8 w-8 items-center justify-center hover:bg-sand focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent disabled:cursor-not-allowed disabled:opacity-40"
            >
              <Plus size={14} />
            </button>
          </div>

          <button
            type="button"
            onClick={() => removeItem(product.id)}
            className="inline-flex items-center gap-1 rounded-sm text-xs text-muted hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
          >
            <Trash2 size={14} />
            Remove
          </button>
        </div>
      </div>
    </li>
  );
}
