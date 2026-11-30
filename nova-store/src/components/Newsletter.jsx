import { useState } from 'react';
import { Check } from 'lucide-react';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function Newsletter() {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [done, setDone] = useState(false);

  const submit = (e) => {
    e.preventDefault();
    if (!EMAIL_RE.test(email.trim())) {
      setError('Enter a valid email address, for example name@example.com.');
      return;
    }
    setError('');
    setDone(true);
  };

  return (
    <section className="border-y border-line bg-sand">
      <div className="container-x grid gap-6 py-12 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="text-2xl">New arrivals and restocks, once a month</h2>
          <p className="mt-2 max-w-md text-sm text-muted">
            We send one short email a month. No discount spam, and you can unsubscribe in one click.
          </p>
        </div>

        {done ? (
          <p className="flex items-center gap-2 text-sm font-medium" role="status">
            <Check size={18} className="text-accent" />
            Thanks, you are on the list.
          </p>
        ) : (
          <form onSubmit={submit} noValidate>
            <label htmlFor="newsletter-email" className="sr-only">
              Email address
            </label>
            <div className="flex flex-col gap-2 sm:flex-row">
              <input
                id="newsletter-email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Your email address"
                aria-invalid={Boolean(error)}
                aria-describedby={error ? 'newsletter-error' : undefined}
                className={`input flex-1 ${error ? 'input-error' : ''}`}
              />
              <button type="submit" className="btn-dark">
                Subscribe
              </button>
            </div>
            {error && (
              <p id="newsletter-error" className="mt-2 text-xs text-red-700">
                {error}
              </p>
            )}
          </form>
        )}
      </div>
    </section>
  );
}
