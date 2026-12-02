import { useEffect } from 'react';
import { useSearchParams, useNavigate } from 'react-router-dom';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, SearchX } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import InfiniteMarquee from '../components/InfiniteMarquee';
import HeroCarousel from '../components/HeroCarousel';
import ProductCard from '../components/ProductCard';
import DecryptedText from '../components/DecryptedText';
import { useProducts } from '../context/ProductContext';

export default function HomePage() {
  const [searchParams] = useSearchParams();
  const navigate = useNavigate();
  const { allProducts, products, searchQuery, setSearchQuery } = useProducts();
  const urlSearch = searchParams.get('search') || '';

  useEffect(() => { setSearchQuery(urlSearch); }, [urlSearch, setSearchQuery]);
  useEffect(() => { window.scrollTo(0, 0); }, []);

  const row1 = allProducts.slice(0, 15);
  const row2 = allProducts.slice(15, 30);

  const displayProducts = searchQuery ? products : products.slice(0, 15);

  const clearSearch = () => { setSearchQuery(''); navigate('/'); };

  return (
    <PageTransition>
      <HeroCarousel />

      <section className="max-w-7xl mx-auto text-center px-4 py-6">
        <h3 className="text-2xl sm:text-4xl font-bold text-secondary mb-4">🔥 Trending Now</h3>
        <div className="space-y-4 pb-8">
          <InfiniteMarquee products={row1} direction="left" />
          <InfiniteMarquee products={row2} direction="right" />
        </div>
      </section>

      <section id="products" className="max-w-7xl mx-auto px-4 py-8">
        <div className="text-center mb-8">
          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-secondary mb-3">
            <DecryptedText
              text="Explore All " animateOn="inViewHover" effect="scramble" sequential
              revealDirection="start" speed={60} maxIterations={10} hoverRadius={100}
              scrambleColor="#000" loop={false} loopDelay={2000} useOriginalCharsOnly={false}
              characters="Another Set Of New products" className="revealed text-secondary"
              encryptedClassName="encrypted" clickMode="once"
            />
            <DecryptedText
              text="Products" animateOn="inViewHover" effect="scramble" sequential
              revealDirection="start" speed={60} maxIterations={10} hoverRadius={100}
              scrambleColor="#000" loop={false} loopDelay={2000} useOriginalCharsOnly={false}
              characters="Latest Products" className="revealed text-primary"
              encryptedClassName="encrypted" clickMode="once"
            />
          </h2>
          <p className="text-text-secondary text-sm sm:text-base max-w-xl mx-auto">
            Handpicked essentials across every category designed for modern living at unbeatable prices.
          </p>
        </div>

        {displayProducts.length === 0 ? (
          <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="text-center py-16">
            <div className="w-20 h-20 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <SearchX className="w-9 h-9 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-secondary mb-2">No products match your search.</h3>
            <p className="text-gray-500 mb-6">Try a different keyword, or clear the search to see everything.</p>
            <button onClick={clearSearch} className="px-6 py-3 rounded-full bg-[#060735] text-[#FFB600] font-bold hover:bg-[#060735]/90 transition-colors">
              Clear Search
            </button>
          </motion.div>
        ) : (
          <>
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
              {displayProducts.map((product, index) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: '-40px' }}
                  transition={{ duration: 0.45, ease: 'easeOut', delay: (index % 5) * 0.06 }}
                >
                  <ProductCard product={product} index={index} />
                </motion.div>
              ))}
            </div>

            {!searchQuery && (
              <div className="flex justify-center mt-10">
                <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }}>
                  <Link
                    to="/products"
                    className="group inline-flex items-center gap-2 px-8 py-3.5 rounded-full bg-[#060735] text-[#FFB600] font-bold text-sm sm:text-base shadow-lg hover:shadow-xl hover:scale-[1.03] active:scale-95 transition-all"
                  >
                    View All Products
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </Link>
                </motion.div>
              </div>
            )}
          </>
        )}
      </section>
    </PageTransition>
  );
}