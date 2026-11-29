import { motion } from 'framer-motion';
import { useProducts } from '../context/ProductContext';

const container = {
  hidden: { opacity: 0 },
  show: { opacity: 1, transition: { staggerChildren: 0.06, delayChildren: 0.1 } }
};

const item = {
  hidden: { opacity: 0, y: 30, scale: 0.8 },
  show: { opacity: 1, y: 0, scale: 1, transition: { type: "spring", stiffness: 400, damping: 20 } as const }
};

export default function AnimatedCategoryPills() {
  const { categories, selectedCategory, setSelectedCategory } = useProducts();

  const formatLabel = (cat: string) => {
    if (cat === 'all') return 'All Products';
    return cat.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  };

  return (
    <motion.div 
      variants={container} 
      initial="hidden" 
      animate="show" 
      className="flex flex-wrap justify-center gap-1.5 sm:gap-4 py-6"
    >
      {categories.map((cat) => {
        const catStr = String(cat);
        const isActive = catStr === selectedCategory;
        
        return (
          <motion.button
            key={catStr}
            variants={item}
            whileHover={{ scale: 1.05, y: -2 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setSelectedCategory(catStr)}
            className={`relative w-[30%] sm:w-auto px-1 py-1.5 sm:px-6 sm:py-2.5 rounded-full text-[10px] sm:text-sm font-bold transition-colors overflow-hidden ${
              isActive ? 'text-[#FFB600]' : 'text-[#060735] bg-white border border-gray-200 hover:border-[#060735]/30'
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="activePillGlow"
                className="absolute inset-0 bg-[#060735] rounded-full -z-10 shadow-[0_0_20px_rgba(6,7,53,0.4)]"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}
            {formatLabel(catStr)}
          </motion.button>
        );
      })}
    </motion.div>
  );
}