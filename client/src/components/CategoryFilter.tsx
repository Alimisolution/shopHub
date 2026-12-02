import { useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Check, X } from 'lucide-react';
import { useProducts } from '../context/ProductContext';

const formatLabel = (cat: string) => {
  if (cat === 'all') return 'All Products';
  return cat.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
};

/* Shared checkbox list (desktop sidebar + mobile drawer) */
export function FilterContent() {
  const { categories, selectedCategory, setSelectedCategory, allProducts } = useProducts();

  const counts = useMemo(() => {
    const map: Record<string, number> = {};
    allProducts.forEach((p) => { map[p.category] = (map[p.category] || 0) + 1; });
    return map;
  }, [allProducts]);

  const countFor = (cat: string) =>
    cat === 'all' ? allProducts.length : counts[cat] || 0;

  return (
    <div className="space-y-6">
      <div>
        <h4 className="text-xs font-bold uppercase tracking-wider text-gray-500 mb-3">
          Category
        </h4>
        <ul className="space-y-1">
          {categories.map((cat) => {
            const catStr = String(cat);
            const isActive = catStr === selectedCategory;
            return (
              <li key={catStr}>
                <button
                  onClick={() => setSelectedCategory(catStr)}
                  className="w-full flex items-center justify-between py-2 px-2 rounded-lg hover:bg-gray-50 transition-colors group"
                >
                  <span className="flex items-center gap-2.5">
                    <span
                      className={`w-5 h-5 rounded flex items-center justify-center border transition-all ${
                        isActive
                          ? 'bg-[#060735] border-[#060735] text-white'
                          : 'bg-white border-gray-300 group-hover:border-[#060735]/40'
                      }`}
                    >
                      {isActive && <Check className="w-3.5 h-3.5" strokeWidth={3} />}
                    </span>
                    <span
                      className={`text-sm ${
                        isActive ? 'text-[#060735] font-semibold' : 'text-gray-700'
                      }`}
                    >
                      {formatLabel(catStr)}
                    </span>
                  </span>
                  <span className="text-xs text-gray-400 font-medium">{countFor(catStr)}</span>
                </button>
              </li>
            );
          })}
        </ul>
      </div>
    </div>
  );
}

/* Mobile drawer that slides in from the LEFT */
export function FilterDrawer({ open, onClose }: { open: boolean; onClose: () => void }) {
  return (
    <AnimatePresence>
      {open && (
        <>
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40 lg:hidden"
          />
          <motion.aside
            initial={{ x: '-100%' }} animate={{ x: 0 }} exit={{ x: '-100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 260 }}
            className="fixed left-0 top-0 h-full w-[85%] max-w-[320px] bg-white z-50 shadow-2xl p-6 overflow-y-auto lg:hidden"
          >
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-lg font-bold text-[#060735]">Filters</h3>
              <button onClick={onClose} className="p-2 rounded-full hover:bg-gray-100 text-gray-600">
                <X className="w-5 h-5" />
              </button>
            </div>
            <FilterContent />
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}