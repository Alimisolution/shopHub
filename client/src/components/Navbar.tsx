import { useState, useEffect, useRef } from 'react';
import { Link, useSearchParams, useLocation } from 'react-router-dom';
import { ShoppingBag, Search, X, Home, Clock, Package, Bell } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { motion, AnimatePresence } from 'framer-motion';
import CartDrawer from './CartDrawer';

export default function Navbar() {
  const { totalItems, unreadCount } = useCart();
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const searchInputRef = useRef<HTMLInputElement>(null);
  const location = useLocation();
  const [searchParams, setSearchParams] = useSearchParams();

  const urlSearch = searchParams.get('search') || '';
  useEffect(() => { setSearchQuery(urlSearch); }, [urlSearch]);

  useEffect(() => {
    if (isSearchOpen && searchInputRef.current) {
      setTimeout(() => searchInputRef.current?.focus(), 100);
    }
  }, [isSearchOpen]);

  const handleSearchInput = (value: string) => {
    setSearchQuery(value);
    const trimmed = value.trim();
    if (trimmed.length >= 2) {
      setSearchParams({ search: trimmed }, { replace: true });
    } else if (trimmed.length === 0) {
      setSearchParams({}, { replace: true });
    }
  };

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
      <span>✨ Free shipping on orders over ₦75,000</span>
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

  const isActive = (path: string) => location.pathname === path;

  return (
    <>
      {/* ANNOUNCEMENT BAR */}
      <div className="w-full bg-[#060735] text-white overflow-hidden border-b border-white/10 sm:py-1">
        <div className="announcement-track py-2.5 text-sm font-bold">
          <MarqueeBlock />
        </div>
      </div>

      {/* MAIN NAVBAR */}
      <header className="sticky top-0 z-40 bg-white shadow-sm border-b border-border">
        <div className="max-w-7xl mx-auto px-4 h-16 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-2 flex-shrink-0">
            <div className="w-8 h-8 bg-secondary rounded-full flex items-center justify-center">
              <span className="text-primary font-bold text-lg">S</span>
            </div>
            <span className="text-xl font-bold text-secondary hidden sm:block">ShopHub</span>
          </Link>

          {/* DESKTOP SEARCH */}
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

          {/* Mobile: Search at TOP */}
          <div className="md:hidden flex items-center gap-1">
            <button onClick={() => setIsSearchOpen(true)} className="p-2 text-secondary">
              <Search className="w-6 h-6" />
            </button>
          </div>

          {/* Desktop: History + Notifications + Cart */}
          <div className="hidden md:flex items-center gap-2">
            <Link to="/history" className="flex items-center gap-2 text-sm font-medium text-secondary hover:text-primary transition-colors px-2 py-1.5">
              <Clock className="w-5 h-5" /> History
            </Link>

            {/*  Notifications*/}
            <Link
              to="/notifications"
              className="relative flex items-center gap-2 text-sm font-medium text-secondary hover:text-primary transition-colors px-2 py-1.5"
            >
              <Bell className="w-5 h-5" />
              Notifications
              {unreadCount > 0 && (
                <span className="absolute -top-0.5 -right-1 bg-[#FFB600] text-[#060735] text-[9px] font-bold rounded-full min-w-[18px] h-[18px] px-1 flex items-center justify-center border-2 border-white">
                  {unreadCount > 99 ? '99+' : unreadCount}
                </span>
              )}
            </Link>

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

      {/* STICKY BOTTOM APP MENU (mobile only) — 4 items */}
      <nav className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-white border-t border-gray-200 shadow-[0_-4px_12px_rgba(0,0,0,0.06)] pb-[env(safe-area-inset-bottom)]">
        <div className="grid grid-cols-4 h-16">
          <Link
            to="/"
            className={`flex flex-col items-center justify-center gap-1 transition-colors ${
              isActive('/') ? 'text-[#FFB600]' : 'text-gray-500'
            }`}
          >
            <Home className={`w-5 h-5 ${isActive('/') ? 'fill-[#FFB600]' : ''}`} />
            <span className="text-[9px] font-semibold">Home</span>
          </Link>

          {/* Notifications */}
          <Link
            to="/notifications"
            className={`relative flex flex-col items-center justify-center gap-1 transition-colors ${
              isActive('/notifications') ? 'text-[#FFB600]' : 'text-gray-500'
            }`}
          >
            <Bell className={`w-5 h-5 ${isActive('/notifications') ? 'fill-[#FFB600]' : ''}`} />
            <span className="text-[9px] font-semibold">Alerts</span>
            {unreadCount > 0 && (
              <span className="absolute top-1 right-[calc(50%-18px)] bg-[#FFB600] text-[#060735] text-[8px] font-bold rounded-full min-w-[16px] h-[16px] px-0.5 flex items-center justify-center border-2 border-white">
                {unreadCount > 9 ? '9+' : unreadCount}
              </span>
            )}
          </Link>

          <Link
            to="/history"
            className={`flex flex-col items-center justify-center gap-1 transition-colors ${
              isActive('/history') ? 'text-[#FFB600]' : 'text-gray-500'
            }`}
          >
            <Clock className={`w-5 h-5 ${isActive('/history') ? 'fill-[#FFB600]' : ''}`} />
            <span className="text-[9px] font-semibold">History</span>
          </Link>

          <Link
            to="/cart"
            className={`relative flex flex-col items-center justify-center gap-1 transition-colors ${
              isActive('/cart') ? 'text-[#FFB600]' : 'text-gray-500'
            }`}
          >
            <Package className={`w-5 h-5 ${isActive('/cart') ? 'fill-[#FFB600]' : ''}`} />
            <span className="text-[9px] font-semibold">Cart</span>
            {totalItems > 0 && (
              <span className="absolute top-1 right-[calc(50%-18px)] bg-[#FFB600] text-[#060735] text-[8px] font-bold rounded-full min-w-[16px] h-[16px] px-0.5 flex items-center justify-center border-2 border-white">
                {totalItems > 9 ? '9+' : totalItems}
              </span>
            )}
          </Link>
        </div>
      </nav>

      {/* FULL-SCREEN MOBILE SEARCH OVERLAY */}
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
              <form onSubmit={handleSearch} className="flex-1">
                <input
                  ref={searchInputRef}
                  type="text"
                  value={searchQuery}
                  onChange={(e) => handleSearchInput(e.target.value)}
                  placeholder="Search: mascara, lipstick, sofa, beauty..."
                  className="w-full pl-4 pr-4 py-3 rounded-full bg-gray-100 outline-none text-secondary font-medium border border-transparent focus:border-primary transition-colors"
                />
              </form>
            </div>
            <div className="flex-1 overflow-y-auto p-6 pb-24">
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