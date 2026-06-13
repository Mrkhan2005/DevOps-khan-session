import { motion } from 'framer-motion';

export function Hero() {
  return (
    <section className="relative h-[90vh] min-h-[600px] flex items-center justify-center overflow-hidden">
      {/* Background Image Placeholder */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-black/40 z-10" />
        <img
          src="https://images.unsplash.com/photo-1441984904996-e0b6ba687e04?q=80&w=2070&auto=format&fit=crop"
          alt="Fashion Hero Background"
          className="w-full h-full object-cover"
        />
      </div>

      <div className="container mx-auto px-6 relative z-20 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          className="max-w-3xl mx-auto"
        >
          <span className="text-white/90 text-sm md:text-base tracking-[0.2em] uppercase mb-4 block font-medium">
            New Collection 2024
          </span>
          <h1 className="text-5xl md:text-7xl lg:text-8xl font-bold text-white mb-6 tracking-tight leading-tight">
            Elevate Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-gold to-white italic font-serif">Style</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl mb-10 font-light max-w-xl mx-auto">
            Discover the latest trends in modern fashion. Designed for elegance, comfort, and luxury.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-6">
            <a
              href="#shop"
              className="bg-white text-primary px-8 py-4 rounded-full font-medium hover:bg-gray-100 transition-colors w-full sm:w-auto shadow-[0_0_20px_rgba(255,255,255,0.3)]"
            >
              Shop Collection
            </a>
            <a
              href="#explore"
              className="bg-transparent text-white border border-white/30 px-8 py-4 rounded-full font-medium hover:bg-white/10 transition-colors w-full sm:w-auto backdrop-blur-sm"
            >
              Explore Lookbook
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
