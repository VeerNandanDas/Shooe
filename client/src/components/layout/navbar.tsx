import { Link } from "wouter";
import { Search, ShoppingBag, Menu, User } from "lucide-react";
import { useState, useEffect } from "react";
import { cn } from "@/lib/utils";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav
      className={cn(
        "fixed top-0 left-0 right-0 z-50 transition-all duration-300 border-b border-transparent",
        scrolled ? "bg-white/80 backdrop-blur-md border-white/20 py-4 shadow-sm" : "bg-transparent py-6"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between">
        <Link href="/" className="text-4xl font-display font-bold tracking-tighter text-[#ff5c00]">
          shooe
        </Link>

        <div className="hidden md:flex items-center space-x-8">
          <Link href="/shop" className="text-sm font-medium hover:text-black/60 transition-colors">
            New Arrivals
          </Link>
          <Link href="/shop?category=men" className="text-sm font-medium hover:text-black/60 transition-colors">
            Men
          </Link>
          <Link href="/shop?category=women" className="text-sm font-medium hover:text-black/60 transition-colors">
            Women
          </Link>
          <Link href="/collections" className="text-sm font-medium hover:text-black/60 transition-colors">
            Collections
          </Link>
        </div>

        <div className="flex items-center space-x-6">
          <button className="hover:opacity-70 transition-opacity">
            <Search className="w-5 h-5" />
          </button>
          <button className="hover:opacity-70 transition-opacity">
            <User className="w-5 h-5" />
          </button>
          <button className="relative hover:opacity-70 transition-opacity">
            <ShoppingBag className="w-5 h-5" />
            <span className="absolute -top-1 -right-1 w-4 h-4 bg-black text-white text-[10px] flex items-center justify-center rounded-full">
              2
            </span>
          </button>
          <button className="md:hidden">
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </div>
    </nav>
  );
}
