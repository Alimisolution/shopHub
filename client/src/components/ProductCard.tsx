import { Link } from "react-router-dom";
import { ShoppingCart, Star } from "lucide-react";
import { motion } from "framer-motion";
import type { Product } from "../types";
import { useCart } from "../context/CartContext";
import { formatPrice } from "../utils/formatPrice";

interface Props { 
  product: Product; 
  index?: number;
}

export default function ProductCard({ product, index = 0 }: Props) {
  const { addToCart } = useCart();
  const discount = Math.floor(Math.random() * 45) + 10;
  const rating = (Math.random() * 2 + 3).toFixed(1);

  const handleAddToCart = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    addToCart(product);
  };

  return (
    // PUNCHY E-COMMERCE SHADOW: Crisp border + deep drop shadow
    <Link 
      to={`/product/${product.id}`} 
      className="group block bg-white rounded-xl overflow-hidden border border-gray-200 
                 shadow-[0_2px_8px_rgba(0,0,0,0.06)] 
                 hover:shadow-[0_12px_24px_rgba(6,7,53,0.15)] 
                 hover:-translate-y-1 transition-all duration-300 h-full flex flex-col"
    >
      {/* Compact Image Container */}
      <div className="relative h-36 bg-gray-50 overflow-hidden flex items-center justify-center border-b border-gray-100">
        <motion.img 
          whileHover={{ scale: 1.08 }}
          transition={{ duration: 0.4 }}
          src={product.image} 
          alt={product.title} 
          className="w-full h-full object-contain p-3" 
        />
        <span className="absolute top-2 right-2 bg-red-500 text-white text-[9px] font-bold px-1.5 py-0.5 rounded shadow-sm">
          -{discount}%
        </span>
      </div>

      {/* Compact Content */}
      <div className="p-3 flex flex-col flex-1">
        <h3 className="text-xs text-gray-800 line-clamp-2 mb-2 group-hover:text-primary transition-colors leading-tight h-8">
          {product.title}
        </h3>
        
        <div className="mt-auto">
          <div className="flex items-center justify-between mb-2">
            <span className="text-sm font-bold text-secondary">{formatPrice(product.price)}</span>
            <div className="flex items-center gap-0.5 text-[10px] text-gray-500">
              <Star className="w-2.5 h-2.5 fill-yellow-400 text-yellow-400" />
              <span>{rating}</span>
            </div>
          </div>
          
          <motion.button
            whileTap={{ scale: 0.95 }}
            onClick={handleAddToCart}
            className="w-full py-1.5 bg-primary text-secondary text-[10px] font-bold rounded-lg hover:bg-primary-hover transition-colors flex items-center justify-center gap-1 shadow-sm"
          >
            <ShoppingCart className="w-3 h-3" /> ADD
          </motion.button>
        </div>
      </div>
    </Link>
  );
}