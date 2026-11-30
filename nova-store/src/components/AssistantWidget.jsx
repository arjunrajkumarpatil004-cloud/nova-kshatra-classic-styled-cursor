import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { MessageCircle, Send, ShoppingBag, X } from 'lucide-react';
import products from '../data/products.js';
import SafeImage from './SafeImage.jsx';
import { useCart } from '../context/CartContext.jsx';
import { formatPrice } from '../utils/format.js';

const SUGGESTIONS = [
  'A gift under ₹2,000',
  'Something for working from home',
  'What is on offer right now?',
];

const GREETING = {
  role: 'assistant',
  content: 'Hi, I can help you find something from the NOVA range. What are you looking for?',
  productIds: [],
};

export default function AssistantWidget() {
  const { addItem } = useCart();
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState([GREETING]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const endRef = useRef(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: 'end' });
  }, [messages, loading, open]);

  const send = async (text) => {
    const content = text.trim();
    if (!content || loading) return;

    const next = [...messages, { role: 'user', content }];
    setMessages(next);
    setInput('');
    setLoading(true);

    try {
      // Only role and text go to the server; product cards are rebuilt from ids.
      const history = next.map(({ role, content: c }) => ({ role, content: c }));
      const res = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ messages: history }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Something went wrong.');
      setMessages((m) => [...m, { role: 'assistant', content: data.reply, productIds: data.productIds || [] }]);
    } catch (err) {
      setMessages((m) => [
        ...m,
        {
          role: 'assistant',
          content:
            err.message && err.message !== 'Failed to fetch'
              ? err.message
              : 'The assistant is unavailable right now. You can still browse the shop.',
          productIds: [],
          isError: true,
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      {!open && (
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="btn-dark fixed bottom-4 right-4 z-40 rounded-full px-4 py-3 shadow-lg"
          aria-label="Open shopping assistant"
        >
          <MessageCircle size={18} />
          Ask NOVA
        </button>
      )}

      {open && (
        <section
          className="fixed bottom-0 right-0 z-40 flex h-[100dvh] w-full flex-col border border-line bg-paper shadow-xl sm:bottom-4 sm:right-4 sm:h-[560px] sm:w-[380px] sm:rounded-md"
          aria-label="Shopping assistant"
        >
          <header className="flex items-center justify-between border-b border-line px-4 py-3">
            <div>
              <h2 className="font-sans text-sm font-bold tracking-normal">NOVA assistant</h2>
              <p className="text-xs text-muted">AI answers can be wrong. Check details on the product page.</p>
            </div>
            <button type="button" onClick={() => setOpen(false)} aria-label="Close assistant" className="icon-btn h-9 w-9">
              <X size={18} />
            </button>
          </header>

          <div className="flex-1 space-y-4 overflow-y-auto px-4 py-4" aria-live="polite">
            {messages.map((m, i) => (
              <div key={i} className={m.role === 'user' ? 'flex justify-end' : ''}>
                <div className={m.role === 'user' ? 'max-w-[85%]' : 'max-w-full'}>
                  <p
                    className={`whitespace-pre-wrap rounded-md px-3 py-2 text-sm leading-relaxed ${
                      m.role === 'user'
                        ? 'bg-ink text-white'
                        : m.isError
                        ? 'border border-red-200 bg-red-50 text-red-800'
                        : 'bg-white text-ink'
                    }`}
                  >
                    {m.content}
                  </p>

                  {m.productIds?.length > 0 && (
                    <ul className="mt-2 space-y-2">
                      {m.productIds
                        .map((id) => products.find((p) => p.id === id))
                        .filter(Boolean)
                        .map((p) => (
                          <li key={p.id} className="flex items-center gap-3 border border-line bg-white p-2">
                            <Link to={`/product/${p.id}`} onClick={() => setOpen(false)} className="shrink-0">
                              <SafeImage src={p.image} alt={p.name} className="h-14 w-12 rounded-sm" />
                            </Link>
                            <div className="min-w-0 flex-1">
                              <Link
                                to={`/product/${p.id}`}
                                onClick={() => setOpen(false)}
                                className="block truncate text-sm font-medium hover:text-accent"
                              >
                                {p.name}
                              </Link>
                              <p className="text-sm font-bold">{formatPrice(p.price)}</p>
                            </div>
                            <button
                              type="button"
                              onClick={() => addItem(p.id)}
                              aria-label={`Add ${p.name} to cart`}
                              className="btn-outline btn-sm shrink-0"
                            >
                              <ShoppingBag size={14} />
                            </button>
                          </li>
                        ))}
                    </ul>
                  )}
                </div>
              </div>
            ))}

            {loading && <p className="text-sm text-muted">Thinking...</p>}

            {messages.length === 1 && !loading && (
              <div className="flex flex-wrap gap-2">
                {SUGGESTIONS.map((s) => (
                  <button
                    key={s}
                    type="button"
                    onClick={() => send(s)}
                    className="rounded-sm border border-line bg-white px-3 py-1.5 text-xs hover:border-ink focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent"
                  >
                    {s}
                  </button>
                ))}
              </div>
            )}
            <div ref={endRef} />
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(input);
            }}
            className="flex gap-2 border-t border-line p-3"
          >
            <label htmlFor="assistant-input" className="sr-only">
              Message the assistant
            </label>
            <input
              id="assistant-input"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              maxLength={500}
              placeholder="Ask about a product"
              className="input flex-1"
              autoComplete="off"
            />
            <button type="submit" disabled={loading || !input.trim()} className="btn-primary px-3" aria-label="Send message">
              <Send size={16} />
            </button>
          </form>
        </section>
      )}
    </>
  );
}
