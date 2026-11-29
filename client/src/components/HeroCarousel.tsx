import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ArrowRight, ChevronLeft, ChevronRight, Flame } from 'lucide-react';
import StrokeText from './StrokeText';
import DecryptedText from './DecryptedText';
import ShinyText from './ShinyText';

interface Slide {
  id: number;
  tagline: string;
  headline: string;
  subheadline: string;
  discount: string;
  cta: string;
  accentColor: string;
  image: string; 
}

const slides: Slide[] = [
  {
    id: 1, tagline: 'FRAGRANCE FRENZY', headline: 'Scent of Luxury',
    subheadline: 'Designer perfumes at bold prices', discount: 'Up to 60% off',
    cta: 'Shop Fragrances', accentColor: '#FF6B35',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&h=800&fit=crop', // Perfume
  },
  {
    id: 2, tagline: 'MEGA BEAUTY SALE', headline: 'Glow Up Season',
    subheadline: 'Premium beauty, unbeatable value', discount: 'Up to 40% off',
    cta: 'Shop Beauty', accentColor: '#E91E63',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop', // Makeup
  },
  {
    id: 3, tagline: 'HOME SANCTUARY', headline: 'Rest in Style',
    subheadline: 'Luxury furniture for modern living', discount: 'Up to 30% off',
    cta: 'Shop Home', accentColor: '#9C27B0',
    image: 'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=800&h=800&fit=crop', // Sofa
  },
  {
    id: 4, tagline: 'FARM FRESH DEALS', headline: 'Daily Essentials',
    subheadline: 'Fresh groceries to your doorstep', discount: 'Up to 25% off',
    cta: 'Shop Groceries', accentColor: '#4CAF50',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=800&h=800&fit=crop', // Fresh Fruits
  },
  {
    id: 5, tagline: 'FLASH SALE', headline: 'Last Chance Deals',
    subheadline: 'Hurry — offers expire soon', discount: 'Up to 50% off',
    cta: 'Grab Deals', accentColor: '#FF5722',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=800&h=800&fit=crop', // Shopping Bags/Deals
  },
];

function useCountdown() {
  const [time, setTime] = useState(17 * 3600 + 25 * 60 + 40);
  useEffect(() => { const t = setInterval(() => setTime((s) => (s <= 0 ? 24 * 3600 : s - 1)), 1000); return () => clearInterval(t); }, []);
  const h = String(Math.floor(time / 3600)).padStart(2, '0');
  const m = String(Math.floor((time % 3600) / 60)).padStart(2, '0');
  const s = String(time % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}


const textContainer = { hidden: {}, visible: { transition: { staggerChildren: 0.14, delayChildren: 0.15 } } };
const textItem = { hidden: { opacity: 0, y: 28 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: [0.25, 1, 0.5, 1] as const } } };
const imageItem = { hidden: { opacity: 0, scale: 0.8, y: 30 }, visible: { opacity: 1, scale: 1, y: 0, transition: { duration: 0.7, ease: [0.25, 1, 0.5, 1] as const } } };

export default function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [paused, setPaused] = useState(false);
  const touchX = useRef<number | null>(null);
  const countdown = useCountdown();

  useEffect(() => { if (paused) return; const i = setInterval(() => setCurrent((p) => (p + 1) % slides.length), 6000); return () => clearInterval(i); }, [paused]);
  const goTo = (idx: number) => { setCurrent((idx + slides.length) % slides.length); setPaused(true); setTimeout(() => setPaused(false), 9000); };
  const onTouchStart = (e: React.TouchEvent) => { touchX.current = e.touches[0].clientX; };
  const onTouchEnd = (e: React.TouchEvent) => { if (touchX.current === null) return; const delta = e.changedTouches[0].clientX - touchX.current; if (Math.abs(delta) > 50) goTo(current + (delta < 0 ? 1 : -1)); touchX.current = null; };

  const slide = slides[current];

  return (
    <section className="w-full bg-gray-100">
      <div className="max-w-[1400px] mx-auto px-3 sm:px-4 pt-3 pb-4 sm:pt-4 sm:pb-6">
        <div
          className="relative rounded-2xl overflow-hidden shadow-2xl lg:h-[440px]"
          style={{ background: 'linear-gradient(135deg,#0a0a0a 0%,#16213e 100%)' }}
          onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}
          onTouchStart={onTouchStart} onTouchEnd={onTouchEnd}
        >
          <AnimatePresence mode="wait">
            <motion.div key={slide.id} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="flex flex-col lg:flex-row h-full">

              {/* LEFT: STAGGERED TEXT */}
              <div className="flex-1 flex flex-col justify-center text-center lg:text-left px-6 py-8 sm:px-10 sm:py-10 lg:px-14 lg:py-0 relative z-10">
                <motion.div variants={textContainer} initial="hidden" animate="visible" className="flex flex-col items-center lg:items-start">

                  <motion.div variants={textItem} className="mb-4">
                    <span className="inline-block px-4 py-1.5 rounded-full text-white text-xs sm:text-sm font-bold uppercase tracking-wide" style={{ backgroundColor: slide.accentColor }}>
                      <ShinyText text={slide.tagline} />
                    </span>
                  </motion.div>

                  <motion.div variants={textItem} className="mb-4 flex justify-center lg:justify-start w-full">
                    <div className="w-full max-w-[280px] sm:max-w-[340px] lg:max-w-[440px]">
                      <StrokeText text={slide.headline} strokeColor={slide.accentColor} fillColor="#FFFFFF" strokeWidth={1.5} drawDuration={1} fillDelay={0.2} trigger="mount" fillMode="wipe" wipeFrom="left" fontSize={140} fontWeight={800} letterSpacing={-3} className="font-serif w-full" />
                    </div>
                  </motion.div>

                  <motion.div variants={textItem} className="mb-6">
                    <DecryptedText key={slide.id} text={slide.subheadline} speed={40} maxIterations={8} className="text-white/90 text-sm sm:text-base font-medium max-w-md mx-auto lg:mx-0" />
                  </motion.div>

                  <motion.div variants={textItem} className="flex flex-wrap items-center justify-center lg:justify-start gap-3 mb-6">
                    <span className="px-5 py-2 bg-white rounded-full text-gray-900 font-extrabold text-sm sm:text-base shadow-lg">{slide.discount}</span>
                    <span className="flex items-center gap-2 px-4 py-2 bg-black/40 border border-white/10 rounded-full text-white text-sm font-bold backdrop-blur-sm">
                      <Flame className="w-4 h-4 text-[#FFB600]" /> {countdown}
                    </span>
                  </motion.div>

                  <motion.div variants={textItem}>
                    <button className="inline-flex items-center gap-2 px-8 py-3.5 rounded-full font-bold text-sm sm:text-base transition-all hover:scale-105 active:scale-95 shadow-xl text-white" style={{ backgroundColor: slide.accentColor }}>
                      {slide.cta} <ArrowRight className="w-4 h-4" />
                    </button>
                  </motion.div>

                </motion.div>
              </div>

              {/* SINGLE BIG CIRCULAR IMAGE*/}
              <div className="flex-1 flex items-center justify-center px-4 pb-10 pt-2 lg:pb-0 relative overflow-hidden">
                
                {/* The Big Circle Background */}
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ duration: 0.6, ease: "easeOut" }}
                  className="absolute rounded-full"
                  style={{ 
                    backgroundColor: slide.accentColor, 
                    width: 'min(350px, 80vw)', 
                    height: 'min(350px, 80vw)',
                    opacity: 0.9
                  }}
                />

                {/* The Hero Image */}
                <motion.img
                  key={slide.image}
                  variants={imageItem}
                  initial="hidden"
                  animate="visible"
                  src={slide.image}
                  alt={slide.headline}
                  className="relative z-10 object-contain drop-shadow-2xl"
                  style={{ 
                    width: 'min(300px, 70vw)', 
                    height: 'min(300px, 70vw)' 
                  }}
                />
              </div>

            </motion.div>
          </AnimatePresence>

          {/* Navigation Arrows */}
          <button onClick={() => goTo(current - 1)} className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full items-center justify-center shadow-lg z-20"><ChevronLeft className="w-5 h-5 text-gray-800" /></button>
          <button onClick={() => goTo(current + 1)} className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full items-center justify-center shadow-lg z-20"><ChevronRight className="w-5 h-5 text-gray-800" /></button>

          {/* Dots */}
          <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {slides.map((_, idx) => (
              <button key={idx} onClick={() => goTo(idx)} className={`transition-all duration-300 rounded-full ${idx === current ? 'w-7 h-2.5 bg-white' : 'w-2.5 h-2.5 bg-white/50 hover:bg-white/70'}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}