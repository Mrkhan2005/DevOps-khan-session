import { Heart, ShoppingBag, Eye } from 'lucide-react';

export interface Product {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  image: string;
  hoverImage?: string;
  isNew?: boolean;
  salePercentage?: number;
}

interface ProductCardProps {
  product: Product;
}

export function ProductCard({ product }: ProductCardProps) {
  return (
    <div className="group flex flex-col cursor-pointer">
      <div className="relative aspect-[3/4] overflow-hidden bg-gray-100 rounded-lg mb-4">
        {/* Badges */}
        <div className="absolute top-3 left-3 z-20 flex flex-col gap-2">
          {product.salePercentage && (
            <span className="bg-accent text-white text-xs font-bold px-2 py-1 rounded">
              -{product.salePercentage}%
            </span>
          )}
          {product.isNew && (
            <span className="bg-primary text-white text-xs font-bold px-2 py-1 rounded">
              NEW
            </span>
          )}
        </div>

        {/* Wishlist Button */}
        <button
          className="absolute top-3 right-3 z-20 p-2 rounded-full bg-white/80 hover:bg-white text-gray-400 hover:text-accent transition-colors shadow-sm opacity-0 group-hover:opacity-100 translate-x-2 group-hover:translate-x-0 duration-300"
          aria-label="Add to wishlist"
        >
          <Heart className="w-4 h-4" />
        </button>

        {/* Images */}
        <img
          src={product.image}
          alt={product.name}
          className={`w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 ${product.hoverImage ? 'group-hover:opacity-0' : ''}`}
        />
        {product.hoverImage && (
          <img
            src={product.hoverImage}
            alt={`${product.name} alternate view`}
            className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105 opacity-0 group-hover:opacity-100"
          />
        )}

        {/* Quick Actions (Desktop) */}
        <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 z-20 hidden md:flex gap-2">
          <button className="flex-1 bg-white text-primary py-2.5 rounded font-medium text-sm hover:bg-primary hover:text-white transition-colors shadow-md flex items-center justify-center gap-2">
            <ShoppingBag className="w-4 h-4" /> Add
          </button>
          <button className="w-10 bg-white text-primary py-2.5 rounded hover:bg-primary hover:text-white transition-colors shadow-md flex items-center justify-center">
            <Eye className="w-4 h-4" />
          </button>
        </div>

        {/* Quick Add (Mobile) */}
        <button className="absolute bottom-3 right-3 z-20 p-3 rounded-full bg-primary text-white shadow-lg md:hidden opacity-90 hover:opacity-100">
          <ShoppingBag className="w-5 h-5" />
        </button>
      </div>

      {/* Product Info */}
      <div className="flex flex-col">
        <h3 className="text-sm font-medium text-primary hover:text-gold transition-colors line-clamp-1 mb-1">
          {product.name}
        </h3>
        <div className="flex items-center gap-2">
          <span className="text-sm font-bold text-primary">₹{product.price.toLocaleString()}</span>
          {product.oldPrice && (
            <span className="text-xs text-gray-400 line-through">₹{product.oldPrice.toLocaleString()}</span>
          )}
        </div>
      </div>
    </div>
  );
}
