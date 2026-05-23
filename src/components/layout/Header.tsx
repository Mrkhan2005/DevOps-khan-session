import { useState, useEffect } from 'react';
import { ShoppingCart, Search, Menu, X } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const NAV_LINKS = ['Men', 'Women', 'Kids', 'Toys', 'Shoes', 'Accessories', 'Electronics', 'New Arrivals', 'Flash Sale'];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <>
      <div className="bg-primary text-secondary text-xs text-center py-2 font-medium tracking-wide">
        Free Shipping Above ₹999
      </div>
      <header className={`sticky top-0 z-50 transition-all duration-300 ${isScrolled ? 'py-3' : 'py-5'}`}>
        <div className="container mx-auto px-4 max-w-7xl">
          <div className={`flex items-center justify-between rounded-full px-6 py-3 transition-all duration-300 ${isScrolled ? 'glass' : 'bg-white/90 shadow-sm'}`}>
            {/* Mobile Menu Button */}
            <button
              className="lg:hidden p-2 -ml-2 text-primary hover:text-gold transition-colors"
              onClick={() => setIsMobileMenuOpen(true)}
              aria-label="Open Menu"
            >
              <Menu className="w-5 h-5" />
            </button>

            {/* Logo */}
            <a href="/" className="text-xl md:text-2xl font-bold tracking-tight text-primary">
              Clicky<span className="text-accent">deals</span>.
            </a>

            {/* Desktop Navigation */}
            <nav className="hidden lg:flex items-center space-x-6">
              {NAV_LINKS.slice(0, 6).map((link) => (
                <a key={link} href={`#${link.toLowerCase().replace(' ', '-')}`} className="text-sm font-medium text-primary/80 hover:text-primary transition-colors">
                  {link}
                </a>
              ))}
            </nav>

            {/* Icons */}
            <div className="flex items-center space-x-4">
              <button aria-label="Search" className="p-2 text-primary/80 hover:text-primary transition-colors">
                <Search className="w-5 h-5" />
              </button>
              <button aria-label="Cart" className="p-2 text-primary/80 hover:text-primary transition-colors relative">
                <ShoppingCart className="w-5 h-5" />
                <span className="absolute top-1 right-1 w-2 h-2 bg-accent rounded-full"></span>
              </button>
            </div>
          </div>
        </div>
      </header>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm lg:hidden"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="absolute top-0 left-0 bottom-0 w-3/4 max-w-sm bg-white shadow-2xl overflow-y-auto"
              onClick={e => e.stopPropagation()}
            >
              <div className="p-6 flex flex-col h-full">
                <div className="flex items-center justify-between mb-8">
                  <a href="/" className="text-xl font-bold tracking-tight text-primary">
                    Clicky<span className="text-accent">deals</span>.
                  </a>
                  <button
                    onClick={() => setIsMobileMenuOpen(false)}
                    className="p-2 text-gray-500 hover:text-primary bg-gray-100 rounded-full"
                    aria-label="Close Menu"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <nav className="flex flex-col space-y-4 mb-8">
                  {NAV_LINKS.map((link) => (
                    <a
                      key={link}
                      href={`#${link.toLowerCase().replace(' ', '-')}`}
                      className="text-lg font-medium text-primary border-b border-gray-100 pb-4"
                      onClick={() => setIsMobileMenuOpen(false)}
                    >
                      {link}
                    </a>
                  ))}
                </nav>

                <div className="mt-auto">
                  <a href="#" className="flex items-center justify-center w-full py-3 bg-primary text-white rounded-lg font-medium">
                    Sign In / Register
                  </a>
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
