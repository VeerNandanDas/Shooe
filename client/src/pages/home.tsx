import Navbar from "@/components/layout/navbar";
import Hero from "@/components/home/hero";
import ProductCard from "@/components/ui/product-card";
import { ArrowRight, Star, Truck, RefreshCw, ShieldCheck } from "lucide-react";
import { Link } from "wouter";

// Import stock images
import sneaker1 from "@assets/stock_images/premium_minimal_snea_2395be17.jpg";
import sneaker2 from "@assets/stock_images/premium_minimal_snea_7aa8203c.jpg";
import sneaker3 from "@assets/stock_images/premium_minimal_snea_def46950.jpg";
import lifestyle1 from "@assets/stock_images/lifestyle_fashion_st_0499310f.jpg";

export default function Home() {
  return (
    <div className="min-h-screen bg-background font-sans">
      <Navbar />
      
      <main>
        <Hero />
        
        {/* Trending Section */}
        <section className="py-24 px-6 container mx-auto">
          <div className="flex justify-between items-end mb-12">
            <div>
              <h2 className="text-3xl md:text-4xl font-display font-bold mb-2">Weekly Icons</h2>
              <p className="text-gray-500">Most coveted styles this week.</p>
            </div>
            <Link href="/shop" className="hidden md:flex items-center gap-2 text-sm font-medium hover:underline">
              View all <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <ProductCard 
              image={sneaker1}
              title="AirWalker One"
              category="Performance / Running"
              price="$180"
              isNew={true}
            />
            <ProductCard 
              image={sneaker2}
              title="Urban Drift"
              category="Lifestyle / Casual"
              price="$145"
            />
            <ProductCard 
              image={sneaker3}
              title="Court Legacy"
              category="Retro / Court"
              price="$160"
            />
            <ProductCard 
              image={lifestyle1}
              title="Street Pulse"
              category="Streetwear"
              price="$130"
            />
          </div>
          
          <div className="mt-12 text-center md:hidden">
            <button className="border border-gray-300 rounded-full px-8 py-3 text-sm font-medium hover:bg-black hover:text-white transition-colors">
              View All Products
            </button>
          </div>
        </section>

        {/* Categories Section - Apple Style Grid */}
        <section className="py-12 px-6 container mx-auto">
          <h2 className="text-3xl md:text-4xl font-display font-bold mb-12">Shop by Category</h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 h-[800px] md:h-[600px]">
            {/* Large Card */}
            <div className="lg:col-span-2 md:row-span-2 group relative overflow-hidden rounded-3xl bg-gray-100">
              <img 
                src={lifestyle1} 
                alt="Running" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent flex flex-col justify-end p-8 md:p-12">
                <h3 className="text-white text-3xl font-display font-bold mb-2">Performance Running</h3>
                <p className="text-white/80 mb-6 max-w-sm">Engineered for speed, stability, and endless miles. Push your limits.</p>
                <button className="w-fit bg-white text-black px-6 py-3 rounded-full text-sm font-medium hover:bg-white/90 transition-colors">
                  Shop Running
                </button>
              </div>
            </div>
            
            {/* Smaller Card 1 */}
            <div className="group relative overflow-hidden rounded-3xl bg-gray-100">
              <img 
                src={sneaker2} 
                alt="Lifestyle" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 hover:bg-black/20 transition-colors p-8 flex flex-col justify-end">
                <h3 className="text-black text-2xl font-display font-bold">Everyday Lifestyle</h3>
              </div>
            </div>
            
            {/* Smaller Card 2 */}
            <div className="group relative overflow-hidden rounded-3xl bg-gray-100">
              <img 
                src={sneaker3} 
                alt="Training" 
                className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-black/10 hover:bg-black/20 transition-colors p-8 flex flex-col justify-end">
                <h3 className="text-black text-2xl font-display font-bold">Training & Gym</h3>
              </div>
            </div>
          </div>
        </section>

        {/* Feature/Brand Story Section */}
        <section className="py-24 bg-gray-50 relative overflow-hidden">
          <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <div className="order-2 lg:order-1">
              <h2 className="text-4xl md:text-5xl font-display font-bold mb-6">Designed for the <br/>Modern Mover.</h2>
              <div className="space-y-6">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">
                    <Star className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Premium Materials</h4>
                    <p className="text-gray-600">Sourced from the finest tanneries and textile mills across the globe.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">
                    <ShieldCheck className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Durability Guaranteed</h4>
                    <p className="text-gray-600">Built to withstand the rigors of daily wear and high-performance activity.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm shrink-0">
                    <Truck className="w-5 h-5 text-black" />
                  </div>
                  <div>
                    <h4 className="font-bold text-lg mb-1">Global Shipping</h4>
                    <p className="text-gray-600">We deliver style to your doorstep, no matter where you are.</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="order-1 lg:order-2 relative">
               <div className="relative z-10 rounded-2xl overflow-hidden shadow-2xl rotate-3 hover:rotate-0 transition-transform duration-500">
                 <img src={sneaker1} alt="Brand Story" className="w-full h-auto" />
               </div>
               <div className="absolute inset-0 bg-black/5 rounded-2xl transform -rotate-3 scale-95 z-0"></div>
            </div>
          </div>
        </section>

        {/* Newsletter / Footer CTA */}
        <section className="py-24 px-6 container mx-auto text-center">
          <div className="max-w-2xl mx-auto">
            <h2 className="text-3xl font-display font-bold mb-4">Join the Movement</h2>
            <p className="text-gray-500 mb-8">Sign up for exclusive drops, early access, and special offers.</p>
            <form className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
              <input 
                type="email" 
                placeholder="Enter your email" 
                className="flex-1 bg-gray-50 border border-gray-200 rounded-full px-6 py-3 focus:outline-none focus:ring-2 focus:ring-black/5"
              />
              <button className="bg-black text-white px-8 py-3 rounded-full font-medium hover:bg-gray-800 transition-colors">
                Subscribe
              </button>
            </form>
          </div>
        </section>

        {/* Footer */}
        <footer className="bg-white border-t border-gray-100 py-12">
          <div className="container mx-auto px-6">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-12">
              <div>
                <Link href="/" className="text-xl font-display font-bold tracking-tighter mb-4 block">
                  AIRWALKER
                </Link>
                <p className="text-gray-500 text-sm">
                  Fueling your every move with style and performance since 2024.
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-4">Shop</h4>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li><Link href="#" className="hover:text-black">New Arrivals</Link></li>
                  <li><Link href="#" className="hover:text-black">Best Sellers</Link></li>
                  <li><Link href="#" className="hover:text-black">Men</Link></li>
                  <li><Link href="#" className="hover:text-black">Women</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4">Support</h4>
                <ul className="space-y-2 text-sm text-gray-500">
                  <li><Link href="#" className="hover:text-black">Help Center</Link></li>
                  <li><Link href="#" className="hover:text-black">Returns</Link></li>
                  <li><Link href="#" className="hover:text-black">Shipping</Link></li>
                  <li><Link href="#" className="hover:text-black">Contact Us</Link></li>
                </ul>
              </div>
              <div>
                <h4 className="font-bold mb-4">Social</h4>
                <div className="flex gap-4">
                  <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-black hover:text-white transition-colors">IG</a>
                  <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-black hover:text-white transition-colors">TW</a>
                  <a href="#" className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center hover:bg-black hover:text-white transition-colors">TT</a>
                </div>
              </div>
            </div>
            <div className="border-t border-gray-100 pt-8 flex flex-col md:flex-row justify-between items-center text-xs text-gray-400">
              <p>&copy; 2026 AirWalker Inc. All rights reserved.</p>
              <div className="flex gap-4 mt-4 md:mt-0">
                <Link href="#">Privacy Policy</Link>
                <Link href="#">Terms of Service</Link>
              </div>
            </div>
          </div>
        </footer>
      </main>
    </div>
  );
}
