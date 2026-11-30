import { Link } from 'react-router-dom';
import { ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import CartLine from '../components/CartLine.jsx';
import ShippingProgress from '../components/ShippingProgress.jsx';
import { formatPrice } from '../utils/format.js';

export default function Cart() {
  const { lines, subtotal, shipping, total, count, clearCart } = useCart();

  if (lines.length === 0) {
    return (
      <div className="container-x py-10">
        <h1 className="text-3xl">Your cart</h1>
        <div className="mt-8 flex flex-col items-center border border-dashed border-line py-20 text-center">
          <ShoppingBag size={40} strokeWidth={1.25} className="text-muted" />
          <p className="mt-4 font-medium">Your cart is empty</p>
          <p className="mt-1 text-sm text-muted">Add a few products and they will appear here.</p>
          <Link to="/shop" className="btn-primary mt-6">
            Browse the shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-x py-10">
      <div className="flex items-end justify-between">
        <h1 className="text-3xl">
          Your cart <span className="text-lg font-normal text-muted">({count})</span>
        </h1>
        <button
          type="button"
          onClick={clearCart}
          className="rounded-sm text-sm text-muted underline underline-offset-4 hover:text-accent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
        >
          Empty cart
        </button>
      </div>

      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_380px]">
        <ul className="divide-y divide-line border-y border-line">
          {lines.map((line) => (
            <CartLine key={line.product.id} line={line} />
          ))}
        </ul>

        <aside className="h-fit border border-line bg-white p-6">
          <h2 className="font-sans text-base font-bold tracking-normal">Order summary</h2>
          <div className="mt-4">
            <ShippingProgress subtotal={subtotal} />
          </div>
          <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
            <div className="flex justify-between">
              <dt className="text-muted">Subtotal</dt>
              <dd>{formatPrice(subtotal)}</dd>
            </div>
            <div className="flex justify-between">
              <dt className="text-muted">Shipping</dt>
              <dd>{shipping === 0 ? 'Free' : formatPrice(shipping)}</dd>
            </div>
            <div className="flex justify-between border-t border-line pt-3 text-base font-bold">
              <dt>Total</dt>
              <dd>{formatPrice(total)}</dd>
            </div>
          </dl>
          <Link to="/checkout" className="btn-primary mt-6 w-full py-3">
            Go to checkout
          </Link>
          <Link to="/shop" className="mt-3 block text-center text-sm text-muted hover:text-accent">
            Continue shopping
          </Link>
        </aside>
      </div>
    </div>
  );
}
