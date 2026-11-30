# NOVA – Everyday Essentials Store

A React e-commerce demo: product search, category and price filters, sorting,
a persistent cart drawer with free-shipping progress, wishlist, product pages
driven by URL routes, and a validated demo checkout.

**Stack:** React 18, Vite, Tailwind CSS 3, React Router 7, Context API, Lucide React.

## Run it

```bash
npm install
npm run dev      # http://localhost:5173
npm run build    # production build in dist/
```

## How it is organised

| Area | Where | Interview talking point |
| --- | --- | --- |
| Global state | `src/context/CartContext.jsx`, `WishlistContext.jsx` | Providers wrap the app in `main.jsx`; components read state with `useCart()` / `useWishlist()`. Only product ids and quantities are stored, prices are always derived from the dataset. |
| Persistence | `src/hooks/useLocalStorage.js` | A `useState` wrapper that syncs to localStorage with guarded reads and writes. |
| Filtering and sorting | `src/pages/Shop.jsx` | Filters live in the URL (`useSearchParams`), and the visible list is derived with `useMemo`. Filtered views can be bookmarked and survive refresh. |
| Routing | `src/App.jsx` | Nested layout route, dynamic `/product/:id`, a 404 route, scroll reset on navigation. |
| Cart maths | `CartContext.jsx` | Subtotal, shipping (free above ₹2,999) and total are derived values, never stored. |
| Checkout | `src/pages/Checkout.jsx` | Controlled form, per-field validation, focus moves to the first error, order passed to the success page through router state. |
| Resilient images | `src/components/SafeImage.jsx` | Falls back to a neutral placeholder if a photo URL fails. |

Product photos are local files in `public/images/` (`1.jpg` to `20.jpg`, `hero.jpg`,
`promo.jpg`). Run `npm run images` once to download starter photos; existing files
are never overwritten, so you can replace any of them with your own.

Checkout is a demo only. No payment details are collected.

## AI shopping assistant

A chat widget ("Ask NOVA") answers product questions using Claude. The API key
stays on a small Express server (`server/index.js`), never in the browser.

1. Copy `.env.example` to `.env` and paste your Anthropic API key.
2. Run the server in one terminal: `npm run server`
3. Run the site in a second terminal: `npm run dev`

How it works: the server sends the product catalogue as the system prompt, so the
model can only recommend real products. It replies with `[[id]]` tags, which the
server turns into a list of valid product ids; the widget shows those as product
cards. The server limits message length, conversation size and requests per IP.
If the server or API is down, the widget shows a friendly message and the rest of
the store keeps working.
