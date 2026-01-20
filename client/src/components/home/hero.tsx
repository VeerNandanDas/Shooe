import { ArrowRight } from "lucide-react";
import heroBg from "@assets/1768928157688_1768928277224.jpg";
import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image */}
      <div 
        className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroBg})` }}
      >
        {/* Overlay for text readability if needed, but keeping it light to show the image */}
        <div className="absolute inset-0 bg-gradient-to-r from-white/10 to-transparent" />
      </div>

      <div className="relative z-10 container mx-auto px-6 h-full flex flex-col justify-center">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="max-w-xl"
        >
          <span className="inline-block py-1 px-3 rounded-full bg-black/5 backdrop-blur-md border border-black/5 text-xs font-semibold tracking-wider mb-6 uppercase">
            New Collection 2026
          </span>
          {/* Since the image has text, we might want to position our text carefully or hide it if it conflicts. 
              The prompt asks to use it as background. I will assume the image text is part of the design 
              and I'll add a CTA that complements it. */}
          
          <h1 className="text-5xl md:text-7xl font-display font-bold leading-[0.9] tracking-tight mb-6 text-balance text-black drop-shadow-sm">
            STEP INTO <br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-black to-gray-500">
              THE FUTURE
            </span>
          </h1>
          
          <p className="text-lg text-gray-700 mb-8 max-w-md leading-relaxed backdrop-blur-sm">
            Experience the perfect blend of performance technology and premium aesthetics. 
            Engineered for those who never stop moving.
          </p>

          <div className="flex items-center gap-4">
            <button className="group bg-black text-white px-8 py-4 rounded-full font-medium flex items-center gap-2 hover:bg-gray-800 transition-all hover:scale-105 active:scale-95">
              Shop Now
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
            <button className="px-8 py-4 rounded-full font-medium flex items-center gap-2 bg-white/50 backdrop-blur-md border border-white/40 hover:bg-white/80 transition-all">
              View Lookbook
            </button>
          </div>
        </motion.div>
      </div>
      
      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-[10px] uppercase tracking-widest text-gray-500">Scroll</span>
        <div className="w-[1px] h-12 bg-gray-300 overflow-hidden">
          <div className="w-full h-1/2 bg-black animate-slide-down"></div>
        </div>
      </motion.div>
    </section>
  );
}
