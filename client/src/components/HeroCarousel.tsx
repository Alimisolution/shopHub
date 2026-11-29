import { useState, useEffect, useRef } from 'react';
import { ArrowRight } from 'lucide-react';
import StrokeText from './StrokeText';
import DecryptedText from './DecryptedText';
import ShinyText from './ShinyText';

interface Slide {
  id: number;
  tagline: string;
  headline: string;
  subheadline: string;
  accentColor: string;
  image: string;
}

const slides: Slide[] = [
  { id: 1, tagline: 'FRAGRANCE FRENZY', headline: 'Scent of Luxury', subheadline: 'Designer perfumes at bold prices', accentColor: '#FF6B35', image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=600&h=600&fit=crop' },
  { id: 2, tagline: 'MEGA BEAUTY SALE', headline: 'Glow Up Season', subheadline: 'Premium beauty, unbeatable value', accentColor: '#E91E63', image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=600&h=600&fit=crop' },
  { id: 3, tagline: 'HOME SANCTUARY', headline: 'Rest in Style', subheadline: 'Luxury furniture for modern living', accentColor: '#9C27B0', image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=600&h=600&fit=crop' },
  { id: 4, tagline: 'FARM FRESH DEALS', headline: 'Daily Essentials', subheadline: 'Fresh groceries to your doorstep', accentColor: '#4CAF50', image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=600&h=600&fit=crop' },
  { id: 5, tagline: 'FLASH SALE', headline: 'Last Chance Deals', subheadline: 'Hurry — offers expire soon', accentColor: '#FF5722', image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=600&h=600&fit=crop' },
];

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);
  const isAutoScrolling = useRef(false);

  // Autoplay every 5 seconds
  useEffect(() => {
    if (isPaused) return;
    const i = setInterval(() => {
      isAutoScrolling.current = true;
      setCurrent((prev) => (prev + 1) % slides.length);
      setTimeout(() => { isAutoScrolling.current = false; }, 600);
    }, 5000);
    return () => clearInterval(i);
  }, [isPaused]);

  // Sync scroll position when current changes
  useEffect(() => {
    const el = trackRef.current;
    if (el) {
      el.scrollTo({ left: current * el.clientWidth, behavior: 'smooth' });
    }
  }, [current]);

  // Detect manual swipe via scroll
  const onScroll = () => {
    if (isAutoScrolling.current) return;
    const el = trackRef.current;
    if (!el) return;
    const idx = Math.round(el.scrollLeft / el.clientWidth);
    if (idx !== current) setCurrent(idx);
  };

  return (
    <section className="w-full bg-gray-100">
      <div className="max-w-[1200px] mx-auto px-3 sm:px-4 pt-3 pb-4 sm:pt-4 sm:pb-6">
        
        {/*  Lavender/Light Purple Gradient Background  */}
        <div
          className="relative rounded-2xl shadow-lg overflow-hidden border border-purple-100/60"
          style={{ 
            height: 'clamp(180px, 28vw, 280px)',
            background: 'linear-gradient(135deg, #F5F3FF 0%, #EDE9FE 40%, #F5F3FF 100%)' 
          }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          {/* Native scroll-snap track */}
          <div
            ref={trackRef}
            onScroll={onScroll}
            className="hide-scrollbar flex overflow-x-auto snap-x snap-mandatory scroll-smooth h-full w-full"
          >
            {slides.map((s) => (
              <div
                key={s.id}
                className="snap-center flex-shrink-0 w-full h-full flex items-center px-4 sm:px-8 lg:px-12"
              >
                {/* LEFT: Text */}
                <div className="flex-1 min-w-0 flex flex-col justify-center text-left relative z-10">
                  
                  {/* Tagline badge */}
                  <span
                    className="inline-block w-fit px-2.5 py-0.5 rounded-full text-white text-[9px] sm:text-[10px] font-bold uppercase tracking-wide mb-1.5 sm:mb-2"
                    style={{ backgroundColor: s.accentColor }}
                  >
                    <ShinyText text={s.tagline} />
                  </span>

                  {/* Headline */}
                  <div className="hidden md:block max-w-[320px]">
                    <StrokeText
                      key={`stroke-${s.id}`}
                      text={s.headline}
                      strokeColor={s.accentColor}
                      fillColor="#060735"
                      strokeWidth={1.2}
                      drawDuration={0.8}
                      fillDelay={0.1}
                      trigger="mount"
                      fillMode="wipe"
                      wipeFrom="left"
                      fontSize={90}
                      fontWeight={800}
                      letterSpacing={-2}
                      className="font-serif w-full"
                    />
                  </div>
                  <h1 className="md:hidden font-serif text-lg sm:text-xl font-extrabold text-[#060735] leading-tight">
                    {s.headline}
                  </h1>

                  {/* Subheadline */}
                  <div className="hidden md:block mt-1">
                    <DecryptedText
                      key={`decrypt-${s.id}`}
                      text={s.subheadline}
                      speed={35}
                      maxIterations={6}
                      className="text-gray-600 text-xs sm:text-sm font-medium"
                    />
                  </div>
                  <p className="md:hidden text-gray-600 text-[10px] sm:text-xs mt-1 font-medium line-clamp-2">
                    {s.subheadline}
                  </p>

                  {/* Small unclickable button */}
                  <button
                    disabled
                    className="mt-2 sm:mt-3 w-fit inline-flex items-center gap-1 px-3 py-1 sm:px-4 sm:py-1.5 rounded-full font-bold text-[10px] sm:text-xs text-white bg-[#060735] cursor-default"
                  >
                    Explore <ArrowRight className="w-3 h-3" />
                  </button>
                </div>

                {/* RIGHT: Image */}
                <div className="w-[35%] sm:w-[30%] lg:w-[28%] h-[75%] relative flex items-center justify-center flex-shrink-0">
                  <img
                    src={s.image}
                    alt={s.headline}
                    className="w-full h-full object-cover rounded-xl shadow-sm"
                  />
                </div>
              </div>
            ))}
          </div>

          {/* Dots */}
          <div className="absolute bottom-2.5 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
            {slides.map((_, idx) => (
              <button
                key={idx}
                onClick={() => {
                  isAutoScrolling.current = true;
                  setCurrent(idx);
                  setTimeout(() => { isAutoScrolling.current = false; }, 600);
                }}
                className={`transition-all duration-300 rounded-full ${
                  idx === current ? 'w-5 h-1.5 bg-[#060735]' : 'w-1.5 h-1.5 bg-gray-400'
                }`}
              />
            ))}
          </div>

          <style>{`
            .hide-scrollbar::-webkit-scrollbar { display: none; }
            .hide-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
          `}</style>
        </div>
      </div>
    </section>
  );
}