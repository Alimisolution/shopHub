import { useRef } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useProducts } from '../context/ProductContext';

export default function CategoryPills() {
  const { categories, selectedCategory, setSelectedCategory } = useProducts();
  const scrollRef = useRef<HTMLDivElement>(null);

  const formatLabel = (cat: string) => {
    if (cat === 'all') return 'All Products';
    return cat.replace(/-/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
  };

  const scroll = (dir: 'left' | 'right') => {
    const el = scrollRef.current;
    if (!el) return;
    const amount = el.clientWidth * 0.8;
    el.scrollBy({ left: dir === 'left' ? -amount : amount, behavior: 'smooth' });
  };

  return (
    <div className="relative flex items-center gap-2">
      {/* Arrows: mobile/tablet only */}
      <button
        onClick={() => scroll('left')}
        className="lg:hidden flex-shrink-0 w-9 h-9 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-gray-700 active:scale-90"
        aria-label="Scroll categories left"
      >
        <ChevronLeft className="w-5 h-5" />
      </button>

      <div
        ref={scrollRef}
        className="hide-scrollbar flex gap-3 overflow-x-auto scroll-smooth py-1 px-1"
      >
        {categories.map((cat) => {
          const catStr = String(cat);
          const isActive = catStr === selectedCategory;
          return (
            <button
              key={catStr}
              onClick={() => setSelectedCategory(catStr)}
              className={`flex-shrink-0 px-5 py-2.5 rounded-full text-sm transition-all whitespace-nowrap ${
                isActive
                  ? 'border-2 border-secondary text-secondary font-bold shadow-sm'
                  : 'border border-gray-300 text-gray-700 hover:border-gray-500'
              }`}
            >
              {formatLabel(catStr)}
            </button>
          );
        })}
      </div>

      <button
        onClick={() => scroll('right')}
        className="lg:hidden flex-shrink-0 w-9 h-9 rounded-full bg-white border border-gray-200 shadow-sm flex items-center justify-center text-gray-700 active:scale-90"
        aria-label="Scroll categories right"
      >
        <ChevronRight className="w-5 h-5" />
      </button>

      <style>{`
        .hide-scrollbar::-webkit-scrollbar { display: none; }
        .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
      `}</style>
    </div>
  );
}