import { Header } from './components/layout/Header';
import { Footer } from './components/layout/Footer';
import { Hero } from './components/home/Hero';
import { Categories } from './components/home/Categories';
import { FlashSale } from './components/home/FlashSale';
import { Testimonials } from './components/home/Testimonials';
import { ProductGrid } from './components/home/ProductGrid';

const TRENDING_PRODUCTS = [
  {
    id: '1',
    name: 'Minimalist Cotton Blazer',
    price: 4999,
    image: 'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?q=80&w=1000&auto=format&fit=crop',
    isNew: true
  },
  {
    id: '2',
    name: 'Silk Blend Evening Dress',
    price: 8999,
    oldPrice: 12000,
    salePercentage: 25,
    image: 'https://images.unsplash.com/photo-1595777457583-95e059d581b8?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: '3',
    name: 'Classic Leather Loafers',
    price: 5499,
    image: 'https://images.unsplash.com/photo-1608256246200-53e635b5b65f?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: '4',
    name: 'Structured Crossbody Bag',
    price: 3299,
    image: 'https://images.unsplash.com/photo-1584916201218-f4242ceb4809?q=80&w=1000&auto=format&fit=crop'
  }
];

const BEST_SELLERS = [
  {
    id: '5',
    name: 'Ribbed Knit Sweater',
    price: 2499,
    image: 'https://images.unsplash.com/photo-1620799140408-edc6dcb6d633?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: '6',
    name: 'Tailored Wool Trousers',
    price: 4599,
    image: 'https://images.unsplash.com/photo-1594938298596-1c2554dfa52b?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: '7',
    name: 'Cashmere Blend Scarf',
    price: 1899,
    oldPrice: 2500,
    salePercentage: 24,
    image: 'https://images.unsplash.com/photo-1520903920243-00d872a2d1c9?q=80&w=1000&auto=format&fit=crop'
  },
  {
    id: '8',
    name: 'Oversized Trench Coat',
    price: 9999,
    image: 'https://images.unsplash.com/photo-1551028719-00167b16eac5?q=80&w=1000&auto=format&fit=crop'
  }
];

function App() {
  return (
    <div className="min-h-screen bg-secondary text-primary font-sans flex flex-col">
      <Header />
      <main className="flex-grow">
        <Hero />
        <Categories />
        <ProductGrid title="Trending Now" products={TRENDING_PRODUCTS} />
        <FlashSale />
        <ProductGrid title="Best Sellers" products={BEST_SELLERS} />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}

export default App;
