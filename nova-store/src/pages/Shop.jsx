import { useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { SlidersHorizontal } from 'lucide-react';
import products, { CATEGORIES } from '../data/products.js';
import SearchBar from '../components/SearchBar.jsx';
import FilterSidebar from '../components/FilterSidebar.jsx';
import ProductGrid from '../components/ProductGrid.jsx';

const SORTS = {
  popular: { label: 'Popularity', fn: (a, b) => b.reviews - a.reviews },
  'price-asc': { label: 'Price: low to high', fn: (a, b) => a.price - b.price },
  'price-desc': { label: 'Price: high to low', fn: (a, b) => b.price - a.price },
  newest: { label: 'Newest', fn: (a, b) => new Date(b.createdAt) - new Date(a.createdAt) },
};

const categoryCounts = products.reduce((acc, p) => {
  acc[p.category] = (acc[p.category] || 0) + 1;
  return acc;
}, {});

export default function Shop() {
  // The URL is the single source of truth for filters, so filtered views can
  // be linked to, bookmarked, and survive a refresh or the back button.
  const [params, setParams] = useSearchParams();
  const [showFilters, setShowFilters] = useState(false);

  const q = params.get('q') || '';
  const rawCategory = params.get('category') || '';
  const category = CATEGORIES.includes(rawCategory) ? rawCategory : '';
  const min = params.get('min') || '';
  const max = params.get('max') || '';
  const rawSort = params.get('sort') || 'popular';
  const sort = SORTS[rawSort] ? rawSort : 'popular';

  const update = (patch) => {
    const next = new URLSearchParams(params);
    Object.entries(patch).forEach(([key, value]) => {
      if (value === '' || value == null || (key === 'sort' && value === 'popular')) next.delete(key);
      else next.set(key, value);
    });
    setParams(next, { replace: true });
  };

  const clearAll = () => setParams(new URLSearchParams(), { replace: true });
  const hasFilters = Boolean(q || category || min || max);

  const visible = useMemo(() => {
    const term = q.trim().toLowerCase();
    const lo = min === '' ? 0 : Number(min);
    const hi = max === '' ? Infinity : Number(max);

    return products
      .filter(
        (p) =>
          (!term || p.name.toLowerCase().includes(term)) &&
          (!category || p.category === category) &&
          p.price >= lo &&
          p.price <= hi
      )
      .sort(SORTS[sort].fn);
  }, [q, category, min, max, sort]);

  return (
    <div className="container-x py-10">
      <header className="mb-8">
        <h1 className="text-3xl">{category || 'All products'}</h1>
        <p className="mt-1 text-sm text-muted">
          {q ? `Results for "${q}"` : 'Browse the full range, or narrow it down with filters.'}
        </p>
      </header>

      <div className="grid gap-8 lg:grid-cols-[240px_1fr] lg:gap-12">
        <aside>
          <button
            type="button"
            onClick={() => setShowFilters((v) => !v)}
            aria-expanded={showFilters}
            className="btn-outline mb-4 w-full lg:hidden"
          >
            <SlidersHorizontal size={16} />
            {showFilters ? 'Hide filters' : 'Show filters'}
          </button>
          <div className={`${showFilters ? 'block' : 'hidden'} border border-line bg-white p-5 lg:block lg:border-0 lg:bg-transparent lg:p-0`}>
            <FilterSidebar
              category={category}
              min={min}
              max={max}
              counts={categoryCounts}
              total={products.length}
              onChange={update}
              onClear={clearAll}
              hasFilters={hasFilters}
            />
          </div>
        </aside>

        <section aria-label="Products">
          <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <div className="sm:w-80">
              <SearchBar
                value={q}
                onChange={(v) => update({ q: v })}
                onClear={() => update({ q: '' })}
                placeholder="Search products by name"
              />
            </div>
            <div className="flex items-center justify-between gap-4 sm:justify-end">
              <p className="text-sm text-muted" aria-live="polite">
                {visible.length} {visible.length === 1 ? 'product' : 'products'}
              </p>
              <div className="flex items-center gap-2">
                <label htmlFor="sort" className="text-sm text-muted">
                  Sort by
                </label>
                <select
                  id="sort"
                  value={sort}
                  onChange={(e) => update({ sort: e.target.value })}
                  className="input w-auto py-2"
                >
                  {Object.entries(SORTS).map(([value, { label }]) => (
                    <option key={value} value={value}>
                      {label}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {visible.length === 0 ? (
            <div className="border border-dashed border-line py-20 text-center">
              <p className="font-medium">No products match these filters</p>
              <p className="mx-auto mt-1 max-w-sm text-sm text-muted">
                Try a different spelling, a wider price range, or remove the category.
              </p>
              <button type="button" onClick={clearAll} className="btn-primary mt-6">
                Clear all filters
              </button>
            </div>
          ) : (
            <ProductGrid products={visible} className="grid-cols-2 md:grid-cols-3" />
          )}
        </section>
      </div>
    </div>
  );
}
