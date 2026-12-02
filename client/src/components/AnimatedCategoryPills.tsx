import { useMemo } from 'react';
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
  const { categories, selectedCategory, setSelectedCategory, allProducts } = useProducts();

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    allProducts.forEach((p) => {
      map[p.category] = (map[p.category] || 0) + 1;
    });
    return map;
  }, [allProducts]);

  const formatLabel = (cat: string) => {
    if (cat === 'all') return 'All Products';
    return cat.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  };

  const getCount = (cat: string) =>
    cat === 'all' ? allProducts.length : counts[cat] || 0;

  return (
    <motion.div
      variants={container}
      initial="hidden"
      animate="show"
      className="flex flex-wrap justify-center gap-2 sm:gap-3 py-6"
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
            className={`relative w-[31%] sm:w-auto px-2 py-2 sm:px-5 sm:py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all overflow-hidden border ${
              isActive
                ? 'text-[#FFB600] border-[#FFB600] bg-[#060735]'
                : 'text-[#060735] bg-white border-gray-300 hover:border-[#060735]/50'
            }`}
          >
            {isActive && (
              <motion.div
                layoutId="activePillGlow"
                className="absolute inset-0 bg-[#060735] rounded-full -z-10 shadow-[0_0_20px_rgba(6,7,53,0.4)]"
                transition={{ type: "spring", stiffness: 300, damping: 30 }}
              />
            )}

            <span className="inline-flex items-center gap-1.5">
              {formatLabel(catStr)}
              {/* Count badge: desktop only, keeps mobile pills compact */}
              <span
                className={`hidden sm:inline-flex items-center justify-center min-w-[20px] h-5 px-1.5 rounded-full text-[10px] font-bold ${
                  isActive
                    ? 'bg-white/15 text-[#FFB600]'
                    : 'bg-gray-100 text-gray-500'
                }`}
              >
                {getCount(catStr)}
              </span>
            </span>
          </motion.button>
        );
      })}
    </motion.div>
  );
}