import { Link, useLocation } from 'react-router-dom';
import { CheckCircle2 } from 'lucide-react';
import SafeImage from '../components/SafeImage.jsx';
import { formatPrice } from '../utils/format.js';

export default function OrderSuccess() {
  const order = useLocation().state?.order;

  // The order lives in router state, so a hard refresh or direct visit has none.
  if (!order) {
    return (
      <div className="container-x py-20 text-center">
        <h1 className="text-3xl">No recent order to show</h1>
        <p className="mt-2 text-sm text-muted">Order details are only shown right after checkout.</p>
        <Link to="/shop" className="btn-primary mt-6">
          Browse the shop
        </Link>
      </div>
    );
  }

  const { customer } = order;

  return (
    <div className="container-x max-w-3xl py-12">
      <div className="text-center">
        <CheckCircle2 size={44} strokeWidth={1.5} className="mx-auto text-accent" />
        <h1 className="mt-4 text-3xl">Thank you, {customer.name.trim().split(' ')[0]}</h1>
        <p className="mt-2 text-sm text-muted">
          Order <strong className="text-ink">{order.id}</strong> is confirmed. A confirmation would be sent to{' '}
          {customer.email} in a live store.
        </p>
      </div>

      <section className="mt-10 border border-line bg-white p-6">
        <h2 className="font-sans text-base font-bold tracking-normal">Items</h2>
        <ul className="mt-2 divide-y divide-line">
          {order.items.map((item) => (
            <li key={item.id} className="flex items-center gap-3 py-3">
              <SafeImage src={item.image} alt={item.name} className="h-16 w-14 shrink-0 rounded-sm" />
              <div className="min-w-0 flex-1 text-sm">
                <p className="font-medium">{item.name}</p>
                <p className="text-xs text-muted">Qty {item.qty}</p>
              </div>
              <p className="text-sm font-medium">{formatPrice(item.price * item.qty)}</p>
            </li>
          ))}
        </ul>
        <dl className="mt-3 space-y-2 border-t border-line pt-4 text-sm">
          <div className="flex justify-between">
            <dt className="text-muted">Subtotal</dt>
            <dd>{formatPrice(order.subtotal)}</dd>
          </div>
          <div className="flex justify-between">
            <dt className="text-muted">Shipping</dt>
            <dd>{order.shipping === 0 ? 'Free' : formatPrice(order.shipping)}</dd>
          </div>
          <div className="flex justify-between text-base font-bold">
            <dt>Total</dt>
            <dd>{formatPrice(order.total)}</dd>
          </div>
        </dl>
      </section>

      <section className="mt-6 border border-line bg-white p-6 text-sm">
        <h2 className="font-sans text-base font-bold tracking-normal">Delivering to</h2>
        <address className="mt-2 not-italic leading-relaxed text-muted">
          {customer.name}
          <br />
          {customer.address}
          <br />
          {customer.city} {customer.postalCode}
          <br />
          {customer.phone}
        </address>
      </section>

      <div className="mt-8 text-center">
        <Link to="/shop" className="btn-primary px-6 py-3">
          Continue shopping
        </Link>
      </div>
    </div>
  );
}
