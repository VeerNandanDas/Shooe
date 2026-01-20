import { ArrowRight, ShoppingBag } from "lucide-react";
import { Link } from "wouter";
import { cn } from "@/lib/utils";

interface ProductCardProps {
  image: string;
  title: string;
  category: string;
  price: string;
  isNew?: boolean;
  className?: string;
}

export default function ProductCard({ image, title, category, price, isNew, className }: ProductCardProps) {
  return (
    <div className={cn("group relative flex flex-col gap-3", className)}>
      <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-gray-100">
        {isNew && (
          <span className="absolute top-3 left-3 z-10 bg-white/90 backdrop-blur-md px-2 py-1 text-[10px] font-bold uppercase tracking-wider rounded-sm">
            New
          </span>
        )}
        
        <img 
          src={image} 
          alt={title} 
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-105"
        />
        
        {/* Quick Add Overlay */}
        <div className="absolute inset-x-0 bottom-0 p-4 translate-y-full transition-transform duration-300 group-hover:translate-y-0">
          <button className="w-full bg-white/90 backdrop-blur-md shadow-lg text-black py-3 rounded-xl font-medium text-sm flex items-center justify-center gap-2 hover:bg-black hover:text-white transition-colors">
            <ShoppingBag className="w-4 h-4" />
            Quick Add
          </button>
        </div>
      </div>
      
      <div className="space-y-1">
        <div className="flex justify-between items-start">
          <h3 className="font-display font-semibold text-lg leading-tight group-hover:text-gray-600 transition-colors">
            <Link href={`/product/1`}>{title}</Link>
          </h3>
          <span className="font-medium">{price}</span>
        </div>
        <p className="text-sm text-gray-500">{category}</p>
      </div>
    </div>
  );
}
