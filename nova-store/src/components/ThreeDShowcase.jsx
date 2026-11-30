import { Link } from 'react-router-dom';
import products from '../data/products.js';

const EDIT_IDS = [7, 8, 16, 19];
export default function ThreeDShowcase() {
  const items = EDIT_IDS.map((id) => products.find((item) => item.id === id)).filter(Boolean);
  return (
    <section className="heritage-edit border-y border-line" aria-label="The Kshatra edit">
      <div className="container-x py-14 sm:py-16">
        <div className="flex flex-wrap items-end justify-between gap-5">
          <div><span className="heritage-kicker">✦ THE KSHATRA EDIT / 01</span><h2 className="mt-3 text-3xl sm:text-4xl">Strength in the <em>details.</em></h2><p className="mt-2 max-w-lg text-sm text-muted">A considered selection of pieces made for movement, craft and everyday confidence.</p></div>
          <Link to="/shop" className="heritage-text-link">Explore all pieces ↗</Link>
        </div>
        <div className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4 lg:gap-6">
          {items.map((item, index) => <Link key={item.id} to={`/product/${item.id}`} className="heritage-edit-card group">
            <div className="heritage-edit-image"><img src={item.image} alt={item.name} loading="lazy"/><span>0{index + 1}</span></div>
            <p className="mt-3 text-[10px] uppercase tracking-[.2em] text-muted">{item.category}</p><h3 className="mt-1 text-sm font-semibold">{item.name}</h3>
          </Link>)}
        </div>
      </div>
    </section>
  );
}
