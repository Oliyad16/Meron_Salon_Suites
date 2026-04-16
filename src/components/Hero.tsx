import { motion } from "motion/react";

export default function Hero() {
  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image with Overlay */}
      <div className="absolute inset-0 z-0">
        <img
          src="https://images.unsplash.com/photo-1560066984-138dadb4c035?auto=format&fit=crop&q=80&w=1920"
          alt="Luxury Salon Interior"
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
        <div className="absolute inset-0 bg-luxury-black/40 backdrop-brightness-75" />
      </div>

      <div className="relative z-10 text-center px-4 max-w-4xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
        >
          <span className="text-luxury-gold uppercase tracking-[0.3em] text-xs mb-6 block font-medium">
            Elevate Your Craft
          </span>
          <h1 className="text-5xl md:text-8xl text-white font-serif mb-8 leading-tight">
            Your Business, <br />
            <span className="italic">Your Way.</span>
          </h1>
          <p className="text-white/80 text-lg md:text-xl mb-12 max-w-2xl mx-auto font-light leading-relaxed">
            Premium salon suites designed for independent beauty entrepreneurs. 
            Join a community of elite professionals and take control of your future.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center gap-6">
            <a
              href="#directory"
              className="w-full sm:w-auto px-10 py-5 bg-white text-luxury-black uppercase tracking-widest text-xs font-semibold hover:bg-luxury-gold hover:text-white transition-all duration-300"
            >
              Book a Professional
            </a>
            <a
              href="#leasing"
              className="w-full sm:w-auto px-10 py-5 bg-transparent border border-white text-white uppercase tracking-widest text-xs font-semibold hover:bg-white hover:text-luxury-black transition-all duration-300"
            >
              Lease a Suite
            </a>
          </div>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 text-white/50"
      >
        <div className="w-[1px] h-12 bg-gradient-to-b from-white/50 to-transparent mx-auto" />
      </motion.div>
    </section>
  );
}
