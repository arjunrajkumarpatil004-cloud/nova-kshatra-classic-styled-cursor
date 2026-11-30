import { RotateCcw } from 'lucide-react';
import { CATEGORIES, PRICE_CEILING } from '../data/products.js';
import { formatPrice } from '../utils/format.js';

export default function FilterSidebar({ category, min, max, counts, total, onChange, onClear, hasFilters }) {
  const sliderValue = max === '' ? PRICE_CEILING : Math.min(Number(max), PRICE_CEILING);

  return (
    <div className="space-y-8">
      <fieldset>
        <legend className="text-sm font-bold">Category</legend>
        <ul className="mt-3 space-y-2">
          {[{ name: '', label: 'All products', count: total }, ...CATEGORIES.map((c) => ({ name: c, label: c, count: counts[c] || 0 }))].map(
            (opt) => (
              <li key={opt.label}>
                <label className="flex cursor-pointer items-center justify-between gap-2 text-sm">
                  <span className="flex items-center gap-2">
                    <input
                      type="radio"
                      name="category"
                      checked={category === opt.name}
                      onChange={() => onChange({ category: opt.name })}
                      className="h-4 w-4 accent-accent"
                    />
                    {opt.label}
                  </span>
                  <span className="text-xs text-muted">{opt.count}</span>
                </label>
              </li>
            )
          )}
        </ul>
      </fieldset>

      <fieldset>
        <legend className="text-sm font-bold">Price</legend>
        <div className="mt-3 grid grid-cols-2 gap-3">
          <div>
            <label htmlFor="min-price" className="text-xs text-muted">
              Minimum
            </label>
            <input
              id="min-price"
              type="number"
              inputMode="numeric"
              min="0"
              placeholder="0"
              value={min}
              onChange={(e) => onChange({ min: e.target.value })}
              className="input mt-1"
            />
          </div>
          <div>
            <label htmlFor="max-price" className="text-xs text-muted">
              Maximum
            </label>
            <input
              id="max-price"
              type="number"
              inputMode="numeric"
              min="0"
              placeholder={String(PRICE_CEILING)}
              value={max}
              onChange={(e) => onChange({ max: e.target.value })}
              className="input mt-1"
            />
          </div>
        </div>

        <label htmlFor="max-slider" className="mt-5 block text-xs text-muted">
          Up to {formatPrice(sliderValue)}
        </label>
        <input
          id="max-slider"
          type="range"
          min="0"
          max={PRICE_CEILING}
          step="100"
          value={sliderValue}
          onChange={(e) => {
            const v = Number(e.target.value);
            onChange({ max: v >= PRICE_CEILING ? '' : String(v) });
          }}
          className="mt-2 w-full accent-accent"
        />
      </fieldset>

      <button type="button" onClick={onClear} disabled={!hasFilters} className="btn-outline btn-sm w-full">
        <RotateCcw size={14} />
        Clear all filters
      </button>
    </div>
  );
}
