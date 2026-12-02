import { useEffect, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { SlidersHorizontal } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import ProductList from '../components/ProductList';
import { FilterContent, FilterDrawer } from '../components/CategoryFilter';
import StrokeText from '../components/StrokeText';
import { useProducts } from '../context/ProductContext';

const floatingImages = [
  'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=300&h=300&fit=crop',
  'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=300&h=300&fit=crop',
];

export default function ProductsPage() {
  const [searchParams] = useSearchParams();
  const { setSelectedCategory, setSearchQuery, products, allProducts } = useProducts();
  const [filtersOpen, setFiltersOpen] = useState(false);

  const category = searchParams.get('category') || 'all';
  const search = searchParams.get('search') || '';

  //  Sync BOTH url params to context
  useEffect(() => { setSelectedCategory(category); }, [category, setSelectedCategory]);
  useEffect(() => { setSearchQuery(search); }, [search, setSearchQuery]);

  useEffect(() => { window.scrollTo(0, 0); }, []);

  return (
    <PageTransition>
      {/* BANNER */}
      <section className="relative overflow-hidden">
        <div
          className="absolute inset-0"
          style={{ background: 'linear-gradient(135deg,#F5F3FF 0%,#EDE9FE 45%,#F5F3FF 100%)' }}
        />
        <motion.div
          className="absolute -top-10 -left-10 w-72 h-72 bg-[#FFB600]/20 rounded-full blur-3xl"
          animate={{ y: [0, 20, 0], scale: [1, 1.1, 1] }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.div
          className="absolute -bottom-16 right-0 w-80 h-80 bg-[#9C27B0]/15 rounded-full blur-3xl"
          animate={{ y: [0, -20, 0], scale: [1, 1.15, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        />

        {floatingImages.map((img, i) => (
          <motion.img
            key={i}
            src={img}
            alt=""
            initial={{ opacity: 0, scale: 0.6, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: [0, -12, 0] }}
            transition={{
              opacity: { duration: 0.6, delay: 0.3 + i * 0.15 },
              scale: { duration: 0.6, delay: 0.3 + i * 0.15 },
              y: { duration: 4 + i, repeat: Infinity, ease: 'easeInOut', delay: i * 0.4 },
            }}
            className="hidden lg:block absolute w-24 h-24 object-cover rounded-2xl shadow-lg border-4 border-white"
            style={{ top: ['18%', '55%', '25%'][i], right: ['8%', '22%', '4%'][i] }}
          />
        ))}

        <div className="relative z-10 max-w-4xl mx-auto px-4 py-14 sm:py-20 text-center">
          <motion.span
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }}
            className="inline-block px-4 py-1.5 rounded-full bg-white/70 border border-purple-200 text-[#060735] text-xs sm:text-sm font-bold uppercase tracking-widest mb-5 backdrop-blur-sm"
          >
            Shop The Collection
          </motion.span>

          <div className="max-w-xl mx-auto mb-4">
            <StrokeText
              text="Discover Everything" strokeColor="#FFB600" fillColor="#060735"
              strokeWidth={1.4} drawDuration={1.2} fillDelay={0.2} trigger="mount"
              fillMode="wipe" wipeFrom="left" fontSize={64} fontWeight={800}
              letterSpacing={-3} className="font-serif w-full"
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.4 }}
            className="text-gray-600 text-sm sm:text-base font-medium max-w-xl mx-auto"
          >
            Browse every category in one place. Filter, search, and discover handpicked essentials at unbeatable prices.
          </motion.p>
        </div>
      </section>

      {/* FILTER + GRID */}
      <section className="max-w-7xl mx-auto px-4 py-6">
        {/* Header row: Filters button (mobile) + count */}
        <div className="flex items-center justify-between gap-3 mb-6">
          <div className="flex items-center gap-3">
            <button
              onClick={() => setFiltersOpen(true)}
              className="lg:hidden inline-flex items-center gap-2 px-4 py-2 rounded-full border border-gray-300 bg-white text-sm font-semibold text-[#060735] active:scale-95 transition-transform"
            >
              <SlidersHorizontal className="w-4 h-4" /> Filters
            </button>
            <span className="text-sm text-gray-500">
              Showing <b className="text-[#060735]">{products.length}</b> of {allProducts.length} products
            </span>
          </div>
        </div>

               {/* Desktop: sidebar LEFT + grid RIGHT */}
        <div className="lg:grid lg:grid-cols-[240px_1fr] lg:gap-8 items-start">
          
          {/*Sticky Sidebar: self-start prevents it from stretching, max-h keeps it in viewport */}
          <aside className="hidden lg:block sticky top-24 self-start max-h-[calc(100vh-8rem)] overflow-y-auto pr-2 pb-10">
            <h3 className="text-lg font-bold text-[#060735] mb-4">Filters</h3>
            <FilterContent />
          </aside>

          <div className="min-h-[500px]">
            <ProductList />
          </div>
        </div>
      </section>

      {/* Mobile drawer (slides from left) */}
      <FilterDrawer open={filtersOpen} onClose={() => setFiltersOpen(false)} />
    </PageTransition>
  );
}