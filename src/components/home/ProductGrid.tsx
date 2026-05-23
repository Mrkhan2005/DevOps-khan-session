import { ProductCard, type Product } from '../product/ProductCard';

interface ProductGridProps {
  title: string;
  products: Product[];
}

export function ProductGrid({ title, products }: ProductGridProps) {
  return (
    <section className="py-16 md:py-24 bg-secondary">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="flex flex-col md:flex-row items-end justify-between mb-10 md:mb-16">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold mb-2">{title}</h2>
            <div className="w-16 h-1 bg-gold rounded-full"></div>
          </div>
          <a href="#" className="hidden md:inline-block text-sm font-medium text-primary hover:text-gold transition-colors border-b border-primary hover:border-gold pb-1">
            View All
          </a>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-8">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>

        <div className="mt-8 text-center md:hidden">
          <a href="#" className="inline-block border border-primary text-primary px-8 py-3 rounded-full text-sm font-medium">
            View All Products
          </a>
        </div>
      </div>
    </section>
  );
}
