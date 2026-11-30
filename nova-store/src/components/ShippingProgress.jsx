import { Truck } from 'lucide-react';
import { FREE_SHIPPING_THRESHOLD, formatPrice } from '../utils/format.js';

export default function ShippingProgress({ subtotal }) {
  const pct = Math.min(100, Math.round((subtotal / FREE_SHIPPING_THRESHOLD) * 100));
  const unlocked = subtotal >= FREE_SHIPPING_THRESHOLD;

  return (
    <div>
      <p className="flex items-center gap-2 text-sm">
        <Truck size={16} className="text-accent" aria-hidden="true" />
        {unlocked ? (
          <span>This order ships free.</span>
        ) : (
          <span>
            Add <strong>{formatPrice(FREE_SHIPPING_THRESHOLD - subtotal)}</strong> more for free shipping.
          </span>
        )}
      </p>
      <div
        className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-line"
        role="progressbar"
        aria-valuenow={pct}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Progress towards free shipping"
      >
        <div className="h-full bg-accent" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
