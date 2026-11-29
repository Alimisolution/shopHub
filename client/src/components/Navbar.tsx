import { useState, useEffect, useRef } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { ShoppingBag, Search, X, User } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import CartDrawer from './CartDrawer';

export default function Navbar() {
  const { totalItems } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const [searchParams, setSearchParams] = useSearchParams();

  //   Sync URL search -> input (Clear Search - wipes the box)
  const urlSearch = searchParams.get('search') || '';
  useEffect(() => {
    setSearchQuery(urlSearch);
  }, [urlSearch]);

  // Auto-focus mobile overlay input
  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  }, [isSearchOpen]);

  //   LIVE FILTER: runs on every keystroke
  const handleSearchInput = (value: string) => {
    setSearchQuery(value);
    const trimmed = value.trim();

    if (trimmed.length >= 2) {
      // 2+ chars → filter live (replace: true avoids spamming history)
      setSearchParams({ search: trimmed }, { replace: true });
    } else if (trimmed.length === 0) {
      // Empty → show all products
      setSearchParams({}, { replace: true });
    }
    // 1 char → do nothing (wait for more input)
  };

  // Form submit (Enter key or search button)
  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = searchQuery.trim();
    if (trimmed.length >= 2) {
      setSearchParams({ search: trimmed }, { replace: true });
    } else {
      setSearchParams({}, { replace: true });
    }
    setIsSearchOpen(false);
  };

  const trendingSearches = ['Mascara', 'Lipstick', 'Sofa', 'Beauty', 'Fragrances', 'Furniture', 'Groceries'];

  const MarqueeBlock = () => (
    <div className="flex items-center gap-10 pr-10 whitespace-nowrap text-sm font-bold">
      <span>✨ Free shipping on orders over $50</span>
      <span className="text-[#FFB600]">•</span>
      <span className="text-[#FFB600]">🔥 MEGA DEALS LIVE NOW</span>
      <span className="text-[#FFB600]">•</span>
      <span>🚚 Fast Delivery Nationwide</span>
      <span className="text-[#FFB600]">•</span>
      <span>💳 Secure Payment Guaranteed</span>
      <span className="text-[#FFB600]">•</span>
      <span>🎁 New Collection 2026 is Live</span>
    </div>
  );

  return (
    <>
      {/* ANNOUNCEMENT BAR */}
      <div className="w-full bg-[#060735] text-white overflow-hidden border-b border-white/10 py-6">
        <div className="announcement-track py-2.5 text-sm font-bold">
          <MarqueeBlock />
        </div>
      </div>

      {/*  MAIN NAVBAR */}
      <header className="sticky top-0 z-40 bg-white shadow-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
              <span className="text-primary font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold text-secondary hidden sm:block">ShopHub</span>
          </Link>

          {/*   DESKTOP SEARCH — live filter */}
          <div className="flex-1 max-w-2xl hidden md:block">
            <form onSubmit={handleSearch} className="relative">
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => handleSearchInput(e.target.value)}
                placeholder="Search: mascara, lipstick, sofa, beauty, fragrances, furniture..."
                className="w-full pl-4 pr-12 py-2.5 rounded-lg bg-gray-100 border border-transparent focus:border-primary focus:bg-white outline-none transition-all text-sm"
              />
              <button type="submit" className="absolute right-1 top-1 bottom-1 px-4 bg-primary rounded-md hover:bg-primary-hover transition-colors">
                <Search className="w-4 h-4 text-secondary" />
              </button>
              {/*   Clear X when there's text */}
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => handleSearchInput('')}
                  className="absolute right-12 top-1/2 -translate-y-1/2 p-1 text-gray-400 hover:text-gray-700"
                >
                  <X className="w-4 h-4" />
                </button>
              )}
            </form>
          </div>

          {/* Mobile search icon */}
          <button onClick={() => setIsSearchOpen(true)} className="md:hidden p-2 text-secondary">
            <Search className="w-6 h-6" />
          </button>

          <div className="flex items-center gap-3">
            <button className="hidden sm:flex items-center gap-2 text-sm font-medium text-secondary hover:text-primary">
              <User className="w-5 h-5" /> Account
            </button>
            <button onClick={() => setIsCartOpen(true)} className="relative p-2 text-secondary">
              <ShoppingBag className="w-6 h-6" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-primary text-secondary text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
                  {totalItems}
                </span>
              )}
            </button>
          </div>
        </div>
      </header>

      {/*  FULL-SCREEN MOBILE SEARCH OVERLAY */}
      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-white flex flex-col"
          >
            <div className="flex items-center gap-3 p-4 border-b border-border">
              <button onClick={() => setIsSearchOpen(false)} className="p-2">
                <X className="w-6 h-6 text-secondary" />
              </button>

              <form onSubmit={handleSearch} className="flex-1 flex items-center gap-2">
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchInput(e.target.value)}
                  placeholder="Search: mascara, lipstick, sofa, beauty..."
                  className="flex-1 pl-4 pr-4 py-3 rounded-full bg-gray-100 outline-none text-secondary font-medium border border-transparent focus:border-primary transition-colors"
                />
                <button
                  type="submit"
                  className="bg-[#FFB600] text-[#060735] p-3 rounded-full hover:bg-[#E5A400] transition-colors shadow-sm flex-shrink-0"
                >
                  <Search className="w-5 h-5" />
                </button>
              </form>
            </div>
            <div className="flex-1 overflow-y-auto p-6">
              <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-text-secondary uppercase">Trending Searches</h3>
                <button onClick={() => handleSearchInput('')} className="text-xs text-primary font-medium">Clear All</button>
              </div>
              <div className="flex flex-wrap gap-2">
                {trendingSearches.map((term) => (
                  <button
                    key={term}
                    onClick={() => { handleSearchInput(term); setIsSearchOpen(false); }}
                    className="px-4 py-2 bg-gray-100 rounded-full text-sm text-secondary hover:bg-primary/10 transition-colors"
                  >
                    {term}
                  </button>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CartDrawer isOpen={isCartOpen} onClose={() => setIsCartOpen(false)} />
    </>
  );
}