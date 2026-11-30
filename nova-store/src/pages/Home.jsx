import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, RotateCcw, ShieldCheck, Truck } from 'lucide-react';
import products, { CATEGORIES } from '../data/products.js';
import ProductGrid from '../components/ProductGrid.jsx';
import SafeImage from '../components/SafeImage.jsx';
import Newsletter from '../components/Newsletter.jsx';
import Rating from '../components/Rating.jsx';
import { useCart } from '../context/CartContext.jsx';
import { discountPercent, formatPrice } from '../utils/format.js';

const FEATURED_IDS = [1, 7, 14, 19];
const CATEGORY_COVER = { Apparel: 7, Footwear: 8, 'Tech & Gear': 1, Accessories: 16 };

const featured = FEATURED_IDS.map((id) => products.find((p) => p.id === id));
const bestSellers = [...products].sort((a, b) => b.reviews - a.reviews).slice(0, 6);
const newArrivals = [...products]
  .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  .slice(0, 4);
const maxDiscount = Math.max(...products.map(discountPercent));

function SectionHeader({ title, to, linkLabel = 'View all' }) {
  return (
    <div className="mb-7 flex items-end justify-between gap-4">
      <h2 className="text-2xl sm:text-3xl">{title}</h2>
      {to && (
        <Link
          to={to}
          className="inline-flex items-center gap-1 text-sm font-medium underline-offset-4 hover:text-accent hover:underline"
        >
          {linkLabel}
          <ArrowRight size={15} />
        </Link>
      )}
    </div>
  );
}

export default function Home() {
  const { addItem } = useCart();

  useEffect(() => {
    const nodes = document.querySelectorAll('.reveal-on-scroll');
    if (!('IntersectionObserver' in window)) {
      nodes.forEach((node) => node.classList.add('is-visible'));
      return;
    }
    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);

  return (
    <div className="kshatra-home">
      <div className="temple-home-ornament" aria-hidden="true"><span>✦</span></div>
      {/* Hero */}
      <section className="nova-hero border-b border-line">
        <div className="container-x grid items-center gap-8 py-10 md:grid-cols-12 md:py-16">
          <div className="hero-copy md:col-span-5">
            <span className="hero-eyebrow"><span className="eyebrow-dot" /> THE KSHATRA EDIT — 2026</span>
            <h1 className="hero-title text-4xl leading-tight sm:text-5xl">The temple of<br /><em>modern heritage.</em></h1>
            <p className="mt-4 max-w-md text-base text-muted">
              Enter a considered collection of menswear, leather goods, footwear and everyday carry. Rooted in the artistry of Indian temples; made for the pace and purpose of modern life.
            </p>
            <p className="hero-note mt-5 text-xs uppercase tracking-[0.18em] text-muted">CRAFTED WITH CHARACTER · WORN WITH INTENT</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link to="/shop" className="btn-primary px-6 py-3">
                Shop now
              </Link>
              <Link to="/shop?sort=newest" className="btn-outline px-6 py-3">
                See what is new
              </Link>
            </div>
          </div>

          <div className="hero-visual md:col-span-7">
            <div className="hero-image-frame">
              <SafeImage src="/images/hero.jpg" alt="Curated everyday essentials" className="hero-image aspect-[4/3] w-full rounded-md md:aspect-[16/11]" />
              <div className="hero-image-shade" />
              <div className="hero-image-caption"><span>01 / THE KSHATRA COLLECTION</span><strong>An heirloom spirit.<br />A modern way of life.</strong></div>
              <span className="hero-orbit orbit-one" /><span className="hero-orbit orbit-two" />
            </div>
            <div className="hero-float-card"><span className="float-card-icon">✳</span><span><b>The Kshatra collection</b><small>Distinctive essentials, chosen to endure.</small></span></div>
          </div>
        </div>
      </section>

      <div className="nova-marquee" aria-label="NOVA Store values"><div className="marquee-track">{Array.from({ length: 2 }).map((_, i) => <span key={i}>TEMPLE CRAFT <b>✳</b> MEN’S STYLE <b>✳</b> BUILT TO ENDURE <b>✳</b> FREE SHIPPING OVER ₹2,999 <b>✳</b> </span>)}</div></div>

      {/* Reassurance strip */}
      <section className="border-b border-line bg-white">
        <ul className="container-x grid gap-4 py-5 text-sm sm:grid-cols-3">
          <li className="flex items-center gap-3">
            <Truck size={20} className="text-accent" />
            Free shipping above ₹2,999
          </li>
          <li className="flex items-center gap-3">
            <RotateCcw size={20} className="text-accent" />
            30-day returns on unused items
          </li>
          <li className="flex items-center gap-3">
            <ShieldCheck size={20} className="text-accent" />
            12-month warranty on electronics
          </li>
        </ul>
      </section>

      {/* Categories */}
      <section className="container-x py-14 reveal-on-scroll">
        <SectionHeader title="The curated treasury" to="/shop" linkLabel="All products" />
        <div className="grid grid-cols-2 gap-4 md:grid-cols-4 md:gap-6">
          {CATEGORIES.map((c, i) => {
            const cover = products.find((p) => p.id === CATEGORY_COVER[c]);
            const count = products.filter((p) => p.category === c).length;
            return (
              <Link
                key={c}
                to={`/shop?category=${encodeURIComponent(c)}`}
                className={`category-tile group block ${i % 2 === 1 ? 'md:mt-8' : ''}`}
              >
                <SafeImage
                  src={cover.image}
                  alt={`${c} products`}
                  className="aspect-[3/4] w-full rounded-sm"
                />
                <div className="mt-3 flex items-baseline justify-between">
                  <h3 className="font-sans text-base font-bold tracking-normal group-hover:text-accent">{c}</h3>
                  <span className="text-xs text-muted">{count} items</span>
                </div>
              </Link>
            );
          })}
        </div>
      </section>

      {/* Featured */}
      <section className="container-x pb-14 reveal-on-scroll">
        <SectionHeader title="Objects of distinction" to="/shop" />
        <ProductGrid products={featured} className="grid-cols-2 lg:grid-cols-4" />
      </section>


      {/* Chosen for character: a ranked list, so numbering is meaningful */}
      <section className="border-y border-line bg-white reveal-on-scroll">
        <div className="container-x py-14">
          <SectionHeader title="Chosen for character" to="/shop?sort=popular" />
          <ol className="grid gap-x-10 md:grid-cols-2">
            {bestSellers.map((p, i) => (
              <li key={p.id} className="flex items-center gap-4 border-b border-line py-4">
                <span className="w-5 shrink-0 font-display text-lg text-muted">{i + 1}</span>
                <Link to={`/product/${p.id}`} className="shrink-0">
                  <SafeImage src={p.image} alt={p.name} className="h-16 w-16 rounded-sm" />
                </Link>
                <div className="min-w-0 flex-1">
                  <Link to={`/product/${p.id}`} className="block truncate text-sm font-medium hover:text-accent">
                    {p.name}
                  </Link>
                  <Rating value={p.rating} reviews={p.reviews} />
                  <p className="mt-0.5 text-sm font-bold">{formatPrice(p.price)}</p>
                </div>
                <button
                  type="button"
                  onClick={() => addItem(p.id)}
                  className="btn-outline btn-sm shrink-0"
                  aria-label={`Add ${p.name} to cart`}
                >
                  Add
                </button>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Newly gathered */}
      <section className="container-x py-14 reveal-on-scroll">
        <SectionHeader title="Newly gathered" to="/shop?sort=newest" />
        <ProductGrid products={newArrivals} className="grid-cols-2 lg:grid-cols-4" />
      </section>

      {/* Promo banner */}
      <section className="container-x pb-14 reveal-on-scroll">
        <div className="promo-panel grid overflow-hidden rounded-md bg-accent text-white md:grid-cols-2">
          <div className="flex flex-col justify-center p-8 sm:p-12">
            <h2 className="text-2xl sm:text-3xl">A rare find, now up to {maxDiscount}% off</h2>
            <p className="mt-3 max-w-sm text-sm text-white/85">
              Distinctive menswear and everyday gear, selected for fit, function and character.
            </p>
            <Link
              to="/shop?sort=price-asc"
              className="btn mt-6 w-fit bg-white text-ink hover:bg-paper focus-visible:ring-white focus-visible:ring-offset-accent"
            >
              Browse the shop
            </Link>
          </div>
          <SafeImage
            src="/images/promo.jpg"
            alt="Folded knitwear and clothing on a shelf"
            className="h-56 w-full md:h-full md:min-h-[300px]"
          />
        </div>
      </section>

      <Newsletter />
    </div>
  );
}
