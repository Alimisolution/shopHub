import { useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import PageTransition from "../components/PageTransition";
import InfiniteMarquee from "../components/InfiniteMarquee";
import ProductList from "../components/ProductList";
import HeroCarousel from "../components/HeroCarousel";
import DecryptedText from "../components/DecryptedText";
import { useProducts } from "../context/ProductContext";
import AnimatedCategoryPills from "../components/AnimatedCategoryPills";

export default function HomePage() {
  const [searchParams] = useSearchParams();
  const { allProducts, setSearchQuery } = useProducts();
  const searchQuery = searchParams.get("search") || "";

  useEffect(() => {
    setSearchQuery(searchQuery);
  }, [searchQuery, setSearchQuery]);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const row1 = allProducts.slice(0, 15);
  const row2 = allProducts.slice(15, 30);

  return (
    <PageTransition>
      {/* HERO CAROUSEL */}
      <HeroCarousel />

      {/* INFINITE MARQUEE */}
      <section className="max-w-7xl mx-auto text-center px-4 py-6">
        <h3 className="text-2xl sm:text-4xl font-bold text-secondary mb-4">
          🔥 Trending Now
        </h3>
        <div className="space-y-4 pb-8">
          <InfiniteMarquee products={row1} direction="left" />
          <InfiniteMarquee products={row2} direction="right" />
        </div>
      </section>

      {/* NORMAL PRODUCTS SECTION */}
      <section id="products" className="max-w-7xl mx-auto px-4 py-8">
        {/* STATIC HEADING + DESCRIPTION */}
        <div className="text-center mb-8">
          <h2 className="font-serif text-3xl sm:text-5xl font-extrabold text-secondary mb-3">
            <DecryptedText
              text="Explore All "
              animateOn="inViewHover"
              effect="scramble"
              sequential
              revealDirection="start"
              speed={60}
              maxIterations={10}
              hoverRadius={100}
              scrambleColor="#000"
              loop={false}
              loopDelay={2000}
              useOriginalCharsOnly={false}
              characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+"
              className="revealed text-secondary"
              encryptedClassName="encrypted"
              clickMode="once"
            />
            <DecryptedText
              text="Products"
              animateOn="inViewHover"
              effect="scramble"
              sequential
              revealDirection="start"
              speed={60}
              maxIterations={10}
              hoverRadius={100}
              scrambleColor="#000"
              loop={false}
              loopDelay={2000}
              useOriginalCharsOnly={false}
              characters="ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz!@#$%^&*()_+"
              className="revealed text-primary"
              encryptedClassName="encrypted"
              clickMode="once"
            />
          </h2>
          <p className="text-text-secondary text-sm sm:text-base max-w-xl mx-auto">
            Handpicked essentials across every category designed for modern
            living at unbeatable prices.
          </p>
        </div>

        {!searchQuery && (
          <div className="mb-8">
             <AnimatedCategoryPills />
          </div>
        )}

        {/* Product grid (handles its own empty state + clear button) */}
        <ProductList />
      </section>
    </PageTransition>
  );
}
