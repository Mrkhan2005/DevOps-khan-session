import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';

export function FlashSale() {
  const [timeLeft, setTimeLeft] = useState({ hours: 12, minutes: 45, seconds: 30 });

  useEffect(() => {
    const timer = setInterval(() => {
      setTimeLeft(prev => {
        if (prev.seconds > 0) return { ...prev, seconds: prev.seconds - 1 };
        if (prev.minutes > 0) return { ...prev, minutes: prev.minutes - 1, seconds: 59 };
        if (prev.hours > 0) return { hours: prev.hours - 1, minutes: 59, seconds: 59 };
        return { hours: 24, minutes: 0, seconds: 0 }; // Reset for demo
      });
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-24 bg-accent text-white relative overflow-hidden">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden opacity-10 pointer-events-none">
        <div className="absolute -top-24 -left-24 w-96 h-96 rounded-full bg-white blur-3xl"></div>
        <div className="absolute bottom-0 right-0 w-[500px] h-[500px] rounded-full bg-black blur-3xl"></div>
      </div>

      <div className="container mx-auto px-6 max-w-7xl relative z-10">
        <div className="flex flex-col lg:flex-row items-center justify-between">
          <div className="lg:w-1/2 mb-12 lg:mb-0 text-center lg:text-left">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <span className="bg-white/20 text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wider mb-6 inline-block">
                Limited Time Offer
              </span>
              <h2 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                Flash Sale End In
              </h2>
              <p className="text-white/80 text-lg mb-8 max-w-md mx-auto lg:mx-0">
                Get up to 70% off on premium collections. Don't miss out on these exclusive deals.
              </p>

              <div className="flex items-center justify-center lg:justify-start space-x-4 mb-10">
                {[
                  { label: 'Hours', value: timeLeft.hours },
                  { label: 'Mins', value: timeLeft.minutes },
                  { label: 'Secs', value: timeLeft.seconds }
                ].map((time) => (
                  <div key={time.label} className="flex flex-col items-center">
                    <div className="bg-white text-accent w-16 h-16 rounded-xl flex items-center justify-center text-2xl font-bold shadow-lg mb-2">
                      {time.value.toString().padStart(2, '0')}
                    </div>
                    <span className="text-xs uppercase tracking-wider text-white/80">{time.label}</span>
                  </div>
                ))}
              </div>

              <a href="#flash-sale" className="bg-primary text-white px-8 py-4 rounded-full font-medium hover:bg-black transition-colors inline-block">
                Shop Sale Now
              </a>
            </motion.div>
          </div>

          <div className="lg:w-1/2 w-full">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              className="relative rounded-2xl overflow-hidden aspect-[4/3] shadow-2xl"
            >
              <img
                src="https://images.unsplash.com/photo-1607083206869-4c7672e72a8a?q=80&w=1470&auto=format&fit=crop"
                alt="Flash Sale"
                className="w-full h-full object-cover"
              />
              <div className="absolute top-4 right-4 bg-white text-accent font-bold px-4 py-2 rounded-full shadow-lg transform rotate-12">
                -70%
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
