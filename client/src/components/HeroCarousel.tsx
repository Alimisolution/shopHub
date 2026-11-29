import { useState, useEffect } from 'react';
import { motion, AnimatePresence, type PanInfo } from 'framer-motion';
import StrokeText from './StrokeText';
import DecryptedText from './DecryptedText';
import ShinyText from './ShinyText';
import { Flame } from 'lucide-react';

interface Slide {
  id: number; tagline: string; headline: string; subheadline: string;
  discount: string; accentColor: string; image: string;
}

const slides: Slide[] = [
  { id: 1, tagline: 'FRAGRANCE FRENZY', headline: 'Scent of Luxury', subheadline: 'Designer perfumes at bold prices', discount: 'Up to 60% off',  accentColor: '#FF6B35',
    image: 'https://images.unsplash.com/photo-1594035910387-fea47794261f?w=800&h=800&fit=crop' },
  { id: 2, tagline: 'MEGA BEAUTY SALE', headline: 'Glow Up Season', subheadline: 'Premium beauty, unbeatable value', discount: 'Up to 40% off', accentColor: '#E91E63',
    image: 'https://images.unsplash.com/photo-1596462502278-27bfdc403348?w=800&h=800&fit=crop' },
  

  { id: 3, tagline: 'HOME SANCTUARY', headline: 'Rest in Style', subheadline: 'Luxury furniture for modern living', discount: 'Up to 30% off', accentColor: '#9C27B0',
    image: 'https://images.unsplash.com/photo-1505693416388-ac5ce068fe85?w=800&h=800&fit=crop' },
  
  { id: 4, tagline: 'FARM FRESH DEALS', headline: 'Daily Essentials', subheadline: 'Fresh groceries to your doorstep', discount: 'Up to 25% off', accentColor: '#4CAF50',
    image: 'https://images.unsplash.com/photo-1610832958506-aa56368176cf?w=800&h=800&fit=crop' },
  
  { id: 5, tagline: 'FLASH SALE', headline: 'Last Chance Deals', subheadline: 'Hurry — offers expire soon', discount: 'Up to 50% off', accentColor: '#FF5722',
    image: 'https://images.unsplash.com/photo-1483985988355-763728e1935b?w=800&h=800&fit=crop' },
];

function useCountdown() {
  const [time, setTime] = useState(17 * 3600 + 25 * 60 + 40);
  useEffect(() => { const t = setInterval(() => setTime((s) => (s <= 0 ? 24 * 3600 : s - 1)), 1000); return () => clearInterval(t); }, []);
  const h = String(Math.floor(time / 3600)).padStart(2, '0');
  const m = String(Math.floor((time % 3600) / 60)).padStart(2, '0');
  const s = String(time % 60).padStart(2, '0');
  return `${h}:${m}:${s}`;
}

const slideVariants = {
  enter: (direction: number) => ({
    x: direction > 0 ? '100%' : '-100%',
    opacity: 0,
  }),
  center: { x: 0, opacity: 1 },
  exit: (direction: number) => ({
    x: direction < 0 ? '100%' : '-100%',
    opacity: 0,
  }),
};

export default function HeroCarousel() {
  const [[current, direction], setCurrent] = useState([0, 0]);
  const [isPaused, setIsPaused] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const countdown = useCountdown();

  const slide = slides[current];

  const paginate = (newDirection: number) => {
    const next = (current + newDirection + slides.length) % slides.length;
    setCurrent([next, newDirection]);
  };

  const goTo = (idx: number) => {
    const newDirection = idx > current ? 1 : -1;
    setCurrent([idx, newDirection]);
  };

  useEffect(() => {
    if (isPaused) return;
    const i = setInterval(() => paginate(1), 5000);
    return () => clearInterval(i);
  }, [current, isPaused]);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  const handleDragEnd = (_: any, info: PanInfo) => {
    if (info.offset.x > 80) paginate(-1);
    else if (info.offset.x < -80) paginate(1);
  };

  return (
    <section className="w-full bg-gray-100">
      <div className="max-w-[1200px] mx-auto px-3 sm:px-4 pt-3 pb-4 sm:pt-4 sm:pb-6">
        <div
          className="relative rounded-2xl shadow-2xl overflow-hidden"
          style={{ height: 'clamp(220px, 35vw, 360px)' }}
          onMouseEnter={() => setIsPaused(true)}
          onMouseLeave={() => setIsPaused(false)}
        >
          <AnimatePresence initial={false} custom={direction} mode="popLayout">
            <motion.div
              key={slide.id}
              custom={direction}
              variants={slideVariants}
              initial="enter"
              animate="center"
              exit="exit"
              transition={{ duration: 0.4, ease: [0.25, 1, 0.5, 1] }}
              drag="x"
              dragConstraints={{ left: 0, right: 0 }}
              dragElastic={0.3}
              onDragEnd={handleDragEnd}
              className="absolute inset-0 flex items-center"
              style={{ background: 'linear-gradient(135deg,#0a0a0a 0%,#16213e 100%)' }}
            >
              {/* LEFT: TEXT */}
              <div className="flex-1 min-w-0 h-full flex flex-col justify-center px-4 sm:px-8 lg:px-10 py-4 text-left relative z-10">
                <span
                  className="inline-block w-fit px-3 py-1 rounded-full text-white text-[10px] sm:text-xs font-bold uppercase tracking-wide mb-2 sm:mb-3"
                  style={{ backgroundColor: slide.accentColor }}
                >
                  <ShinyText text={slide.tagline} />
                </span>

                {/* Desktop: StrokeText */}
                <div className="hidden md:block max-w-[380px]">
                  <StrokeText
                    key={`stroke-${slide.id}-${isMounted}`}
                    text={slide.headline} strokeColor={slide.accentColor} fillColor="#FFFFFF"
                    strokeWidth={1.5} drawDuration={1} fillDelay={0.2} trigger="mount"
                    fillMode="wipe" wipeFrom="left" fontSize={100} fontWeight={800}
                    letterSpacing={-3} className="font-serif w-full"
                  />
                </div>

                {/* Mobile: StrokeText mimic */}
                <motion.h1
                  key={`mobile-stroke-${slide.id}-${isMounted}`}
                  initial={{ color: 'transparent', WebkitTextStroke: `1.5px ${slide.accentColor}`, opacity: 0.7 } as any}
                  animate={{ color: '#FFFFFF', WebkitTextStroke: '0px transparent', opacity: 1 } as any}
                  transition={{ duration: 1.2, ease: "easeOut", delay: 0.3 }}
                  className="md:hidden font-serif text-xl sm:text-2xl font-extrabold leading-tight drop-shadow-md"
                >
                  {slide.headline}
                </motion.h1>

                {/* Desktop: DecryptedText */}
                <div className="hidden md:block mt-2">
                  <DecryptedText
                    key={`decrypt-${slide.id}-${isMounted}`}
                    text={slide.subheadline} speed={40} maxIterations={8}
                    className="text-white/85 text-sm font-medium"
                  />
                </div>

                {/* Mobile: DecryptedText mimic */}
                <motion.p
                  key={`mobile-decrypt-${slide.id}-${isMounted}`}
                  initial={{ opacity: 0.3, filter: 'blur(3px)' }}
                  animate={{ opacity: 1, filter: 'blur(0px)' }}
                  transition={{ duration: 1, ease: "easeOut", delay: 0.6 }}
                  className="md:hidden text-white text-xs sm:text-sm mt-2 font-medium drop-shadow-sm"
                >
                  {slide.subheadline}
                </motion.p>

                <div className="flex flex-wrap items-center gap-2 mt-3 sm:mt-4">
                  <span className="px-3 py-1 sm:px-4 sm:py-1.5 bg-white rounded-full text-gray-900 font-extrabold text-xs sm:text-sm shadow">
                    {slide.discount}
                  </span>
                  <span className="flex items-center gap-1.5 px-3 py-1 sm:py-1.5 bg-black/40 border border-white/10 rounded-full text-white text-xs font-bold backdrop-blur-sm">
                    <Flame className="w-3 h-3 text-[#FFB600]" /> {countdown}
                  </span>
                </div>
              </div>

              {/* RIGHT: IMAGE */}
              <div className="w-[40%] sm:w-[44%] lg:w-[46%] h-full relative flex items-center justify-center pr-2 sm:pr-6">
                <div className="absolute rounded-full opacity-25 blur-2xl" style={{ backgroundColor: slide.accentColor, width: '80%', height: '80%' }} />
                <img src={slide.image} alt={slide.headline} className="relative z-10 max-h-[78%] max-w-full object-contain drop-shadow-2xl" />
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Desktop arrows */}
          <button onClick={() => paginate(-1)} className="hidden md:flex absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full items-center justify-center shadow-lg z-20"></button>
          <button onClick={() => paginate(1)} className="hidden md:flex absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/90 hover:bg-white rounded-full items-center justify-center shadow-lg z-20"></button>

          {/* Dots */}
          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 flex gap-2 z-20">
            {slides.map((_, idx) => (
              <button key={idx} onClick={() => goTo(idx)} className={`transition-all duration-300 rounded-full ${idx === current ? 'w-7 h-2.5 bg-white' : 'w-2.5 h-2.5 bg-white/50 hover:bg-white/70'}`} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}