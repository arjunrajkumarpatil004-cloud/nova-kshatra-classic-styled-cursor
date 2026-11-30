import { useEffect, useRef, useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Loader2, ShoppingBag } from 'lucide-react';
import { useCart } from '../context/CartContext.jsx';
import SafeImage from '../components/SafeImage.jsx';
import { formatPrice } from '../utils/format.js';

const EMPTY = { name: '', email: '', phone: '', address: '', city: '', postalCode: '' };

const RULES = {
  name: (v) => (v.trim().length >= 2 ? '' : 'Enter your full name.'),
  email: (v) => (/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()) ? '' : 'Enter a valid email, for example name@example.com.'),
  phone: (v) => (/^[6-9]\d{9}$/.test(v.replace(/\s|-/g, '')) ? '' : 'Enter a 10-digit mobile number starting with 6, 7, 8 or 9.'),
  address: (v) => (v.trim().length >= 8 ? '' : 'Enter your street address, including house or flat number.'),
  city: (v) => (v.trim().length >= 2 ? '' : 'Enter your city.'),
  postalCode: (v) => (/^\d{6}$/.test(v.trim()) ? '' : 'Enter a 6-digit postal code.'),
};

function validate(values) {
  const errors = {};
  Object.keys(RULES).forEach((key) => {
    const message = RULES[key](values[key]);
    if (message) errors[key] = message;
  });
  return errors;
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-1 text-xs text-red-700">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Checkout() {
  const { lines, subtotal, shipping, total, clearCart } = useCart();
  const navigate = useNavigate();
  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [submitting, setSubmitting] = useState(false);
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const setField = (key) => (e) => {
    const value = e.target.value;
    setValues((v) => ({ ...v, [key]: value }));
    // Once a field has shown an error, re-check it as the person types.
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: RULES[key](value) }));
  };

  const inputProps = (key) => ({
    id: key,
    value: values[key],
    onChange: setField(key),
    'aria-invalid': Boolean(errors[key]),
    'aria-describedby': errors[key] ? `${key}-error` : undefined,
    className: `input ${errors[key] ? 'input-error' : ''}`,
  });

  const submit = (e) => {
    e.preventDefault();
    const found = validate(values);
    setErrors(found);
    if (Object.keys(found).length > 0) {
      document.getElementById(Object.keys(found)[0])?.focus();
      return;
    }

    setSubmitting(true);
    timer.current = setTimeout(() => {
      const order = {
        id: `NOVA-${Date.now().toString().slice(-8)}`,
        placedAt: new Date().toISOString(),
        customer: values,
        items: lines.map((l) => ({
          id: l.product.id,
          name: l.product.name,
          image: l.product.image,
          price: l.product.price,
          qty: l.qty,
        })),
        subtotal,
        shipping,
        total,
      };
      navigate('/order-success', { state: { order }, replace: true });
      clearCart();
    }, 700);
  };

  if (lines.length === 0) {
    return (
      <div className="container-x py-10">
        <h1 className="text-3xl">Checkout</h1>
        <div className="mt-8 flex flex-col items-center border border-dashed border-line py-20 text-center">
          <ShoppingBag size={40} strokeWidth={1.25} className="text-muted" />
          <p className="mt-4 font-medium">There is nothing to check out</p>
          <p className="mt-1 text-sm text-muted">Add products to your cart first.</p>
          <Link to="/shop" className="btn-primary mt-6">
            Browse the shop
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="container-x py-10">
      <h1 className="text-3xl">Checkout</h1>
      <p className="mt-1 text-sm text-muted">
        Demo checkout: no payment is taken and no real order is placed.
      </p>

      <form onSubmit={submit} noValidate className="mt-8 grid gap-10 lg:grid-cols-[1fr_380px]">
        <div className="space-y-10">
          <fieldset className="space-y-4">
            <legend className="mb-1 font-display text-xl font-semibold">Customer information</legend>
            <Field id="name" label="Full name" error={errors.name}>
              <input type="text" autoComplete="name" {...inputProps('name')} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="email" label="Email address" error={errors.email}>
                <input type="email" autoComplete="email" {...inputProps('email')} />
              </Field>
              <Field id="phone" label="Phone number" error={errors.phone}>
                <input type="tel" inputMode="numeric" autoComplete="tel-national" placeholder="10-digit mobile" {...inputProps('phone')} />
              </Field>
            </div>
          </fieldset>

          <fieldset className="space-y-4">
            <legend className="mb-1 font-display text-xl font-semibold">Shipping address</legend>
            <Field id="address" label="Street address" error={errors.address}>
              <input type="text" autoComplete="street-address" {...inputProps('address')} />
            </Field>
            <div className="grid gap-4 sm:grid-cols-2">
              <Field id="city" label="City" error={errors.city}>
                <input type="text" autoComplete="address-level2" {...inputProps('city')} />
              </Field>
              <Field id="postalCode" label="Postal code" error={errors.postalCode}>
                <input type="text" inputMode="numeric" maxLength={6} autoComplete="postal-code" {...inputProps('postalCode')} />
              </Field>
            </div>
          </fieldset>

          <div>
            <h2 className="font-display text-xl font-semibold">Payment</h2>
            <p className="mt-2 border border-line bg-sand p-4 text-sm text-muted">
              Payment is not collected in this demo. Placing the order shows a confirmation screen only.
            </p>
          </div>
        </div>

        <aside className="h-fit border border-line bg-white p-6">
          <h2 className="font-sans text-base font-bold tracking-normal">Order summary</h2>
          <ul className="mt-4 divide-y divide-line">
            {lines.map(({ product, qty }) => (
              <li key={product.id} className="flex gap-3 py-3">
                <SafeImage src={product.image} alt={product.name} className="h-16 w-14 shrink-0 rounded-sm" />
                <div className="min-w-0 flex-1 text-sm">
                  <p className="font-medium leading-snug">{product.name}</p>
                  <p className="text-xs text-muted">Qty {qty}</p>
                </div>
                <p className="text-sm font-medium">{formatPrice(product.price * qty)}</p>
              </li>
            ))}
          </ul>
          <dl className="mt-4 space-y-3 border-t border-line pt-4 text-sm">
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
          <button type="submit" disabled={submitting} className="btn-primary mt-6 w-full py-3">
            {submitting ? (
              <>
                <Loader2 size={16} className="animate-spin" />
                Placing order
              </>
            ) : (
              'Place order'
            )}
          </button>
          <Link to="/cart" className="mt-3 block text-center text-sm text-muted hover:text-accent">
            Back to cart
          </Link>
        </aside>
      </form>
    </div>
  );
}
