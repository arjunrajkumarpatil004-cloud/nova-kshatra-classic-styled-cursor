import ProductCard from './ProductCard.jsx';

export default function ProductGrid({ products, className = 'grid-cols-2 md:grid-cols-3 xl:grid-cols-4' }) {
  return (
    <div className={`grid gap-x-4 gap-y-9 sm:gap-x-6 ${className}`}>
      {products.map((p) => (
        <ProductCard key={p.id} product={p} />
      ))}
    </div>
  );
}
