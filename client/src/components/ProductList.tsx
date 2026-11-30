import { useState, useEffect, useRef } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { useProducts } from "../context/ProductContext";
import ProductCard from "./ProductCard";
import MadLoader from "./MadLoader"; 
import { motion } from "framer-motion";
import { Search } from "lucide-react";

//   SCROLL ANIMATION COMPONENT
const AnimatedProduct = ({ product, index }: { product: any, index: number }) => {
  const ref = useRef<HTMLDivElement>(null);
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setIsVisible(true); },
      { threshold: 0.1, rootMargin: '50px' }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 30 }}
      animate={isVisible ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.4, delay: (index % 10) * 0.05 }}
    >
      <ProductCard product={product} index={index} />
    </motion.div>
  );
};

export default function ProductList() {
  const { loading, error, products, selectedCategory } = useProducts();
  const [searchParams, setSearchParams] = useSearchParams();
  const navigate = useNavigate();
  const searchQuery = searchParams.get('search') || '';
  
  //   BATCH STATE: Starts at 15
  const [visibleCount, setVisibleCount] = useState(15); 

  // Reset batch when filters change
  useEffect(() => {
    setVisibleCount(15);
  }, [selectedCategory, searchQuery]);

  //   SMART BATCH LOGIC: 15 -> 25 -> 30 (or max available)
  const loadMore = () => {
    const remaining = products.length - visibleCount;
    if (remaining <= 0) return;
    
    if (visibleCount === 15) setVisibleCount(25);
    else if (visibleCount === 25) setVisibleCount(Math.min(30, products.length));
    else setVisibleCount(products.length);
  };

  const clearSearch = () => {
    setSearchParams({});
    navigate('/', { replace: true });
  };

  if (loading && visibleCount === 15) return <MadLoader />;
  if (error) return <div className="text-center py-20 text-red-500">⚠️ {error}</div>;

  //   LOADING STATE
  if (loading && visibleCount === 15) return <MadLoader />;

  //   NO PRODUCTS FOUND STATE
  if (products.length === 0) {
    return (
      <div className="text-center py-16 bg-white rounded-2xl border border-gray-200 shadow-sm max-w-md mx-auto my-8">
        <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Search className="w-8 h-8 text-gray-400" />
        </div>
        <h3 className="text-xl font-bold text-secondary mb-2">No products found</h3>
        <p className="text-gray-500 mb-6 px-4">
          {searchQuery 
            ? `We couldn't find any products matching "${searchQuery}". Try a different keyword.` 
            : 'No products available in this category.'}
        </p>
        <button 
          onClick={clearSearch} 
          className="px-6 py-2.5 bg-[#060735] text-white text-sm font-bold rounded-full hover:bg-[#060735]/90 transition-colors shadow-md"
        >
          Clear Search & Show All
        </button>
      </div>
    );
  }

  return (
    <>
      {/*   EXACT COUNTER */}
      <div className="mb-4 text-sm text-text-muted font-medium">
        Showing {Math.min(visibleCount, products.length)} of {products.length} products
      </div>

      {/*   GRID WITH SCROLL REVEAL */}
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
        {products.slice(0, visibleCount).map((product, index) => (
          <AnimatedProduct key={product.id} product={product} index={index} />
        ))}
      </div>

      {/*   SEE MORE BUTTON */}
      {visibleCount < products.length && (
        <div className="mt-12 mb-8 text-center">
          <motion.button
            whileHover={{ scale: 1.03 }} whileTap={{ scale: 0.97 }}
            onClick={loadMore} disabled={loading}
            className="sm:px-12 px-8 sm:py-3 py-2 text-sm sm:text-lg  bg-white border-2 border-secondary text-secondary font-bold rounded-full hover:bg-secondary hover:text-white transition-all shadow-md flex items-center justify-center gap-2 mx-auto disabled:opacity-50"
          >
            {loading ? 'Loading...' : `See More`}
          </motion.button>
        </div>
      )}
    </>
  );
}