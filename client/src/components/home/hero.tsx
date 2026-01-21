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

      {/* All content shifted to bottom right */}
      <div className="absolute bottom-24 right-6 md:right-12 z-20 container mx-auto flex justify-end pointer-events-none">
        <div className="max-w-xl text-right pointer-events-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
          >
            <span className="inline-block py-1 px-3 rounded-full bg-black/5 backdrop-blur-md border border-black/5 text-xs font-semibold tracking-wider mb-6 uppercase">
              New Collection 2026
            </span>

            <h1 className="text-5xl md:text-7xl font-display font-bold leading-[0.9] tracking-tight mb-8 text-balance text-black drop-shadow-sm">
              STEP INTO <br />
              <span className="text-[#ff5c00]">
                THE shooe
              </span>
            </h1>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
          >
            <p className="text-lg text-gray-700 mb-8 leading-relaxed backdrop-blur-sm lg:bg-white/5 p-4 rounded-2xl border border-white/10 shadow-sm ml-auto max-w-md">
              Experience the perfect blend of performance technology and premium aesthetics.
              Engineered for those who never stop moving.
            </p>

            <div className="flex items-center justify-end gap-4">
              <button className="group bg-black text-white px-8 py-4 rounded-full font-medium flex items-center gap-2 hover:bg-gray-800 transition-all hover:scale-105 active:scale-95 shadow-lg">
                Shop Now
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </button>
              <button className="px-8 py-4 rounded-full font-medium flex items-center gap-2 bg-white/50 backdrop-blur-md border border-white/40 hover:bg-white/80 transition-all shadow-lg">
                View Lookbook
              </button>
            </div>
          </motion.div>
        </div>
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
