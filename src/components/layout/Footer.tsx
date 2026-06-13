

export function Footer() {
  return (
    <footer className="bg-primary text-secondary pt-16 pb-8">
      <div className="container mx-auto px-6 max-w-7xl">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          <div>
            <h3 className="text-2xl font-bold tracking-tight text-white mb-6">
              Clicky<span className="text-accent">deals</span>.
            </h3>
            <p className="text-gray-400 text-sm leading-relaxed mb-6">
              Premium fashion and lifestyle products curated for the modern individual. Experience luxury in every detail.
            </p>
            <div className="flex space-x-4">
              {/* Social Icons Placeholders */}
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors" aria-label="Instagram">
                <span className="sr-only">Instagram</span>
                <div className="w-4 h-4 border-2 border-current rounded-sm"></div>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors" aria-label="Twitter">
                <span className="sr-only">Twitter</span>
                <div className="w-4 h-4 border-2 border-current rounded-full"></div>
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center hover:bg-accent transition-colors" aria-label="Facebook">
                <span className="sr-only">Facebook</span>
                <div className="w-4 h-4 bg-current"></div>
              </a>
            </div>
          </div>

          <div>
            <h4 className="text-white font-medium mb-6">Shop</h4>
            <ul className="space-y-4">
              {['New Arrivals', 'Best Sellers', 'Men', 'Women', 'Accessories'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-6">Help</h4>
            <ul className="space-y-4">
              {['Customer Service', 'Track Order', 'Returns & Exchanges', 'Shipping', 'Contact Us'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-gray-400 text-sm hover:text-white transition-colors">{item}</a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="text-white font-medium mb-6">Newsletter</h4>
            <p className="text-gray-400 text-sm mb-4">
              Subscribe to get special offers, free giveaways, and once-in-a-lifetime deals.
            </p>
            <form className="relative" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-white/5 border border-white/10 rounded-lg py-3 px-4 text-sm text-white placeholder-gray-500 focus:outline-none focus:border-white/30"
                required
              />
              <button
                type="submit"
                className="absolute right-2 top-2 bottom-2 bg-white text-primary px-4 rounded-md text-sm font-medium hover:bg-gray-200 transition-colors"
              >
                Subscribe
              </button>
            </form>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between">
          <p className="text-gray-500 text-xs mb-4 md:mb-0">
            &copy; {new Date().getFullYear()} Clickydeals. All rights reserved.
          </p>
          <div className="flex space-x-6">
            <a href="#" className="text-gray-500 text-xs hover:text-white transition-colors">Privacy Policy</a>
            <a href="#" className="text-gray-500 text-xs hover:text-white transition-colors">Terms of Service</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
