import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { ShoppingBag } from 'lucide-react';

export default function InitialLoader() {
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    const hasVisited = sessionStorage.getItem('shophub_initial_load');
    
    if (!hasVisited) {
      const timer = setTimeout(() => {
        setIsLoading(false);
        sessionStorage.setItem('shophub_initial_load', 'true');
      }, 2500); 

      return () => clearTimeout(timer);
    } else {
      setIsLoading(false);
    }
  }, []);

  if (!isLoading) return null;

  return (
    <motion.div
      exit={{ opacity: 0, scale: 1.05 }}
      transition={{ duration: 0.5, ease: "easeInOut" }}
      className="fixed inset-0 z-[9999] flex flex-col items-center justify-center bg-[#060735] text-white overflow-hidden"
    >
      {/* Background Gradient & Glow */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#060735] via-[#1a1b4b] to-[#060735]" />
      <motion.div 
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-[#FFB600]/10 rounded-full blur-3xl"
        animate={{ scale: [1, 1.2, 1], opacity: [0.3, 0.6, 0.3] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center">
        
        {/* Animated Icon */}
        <motion.div
          initial={{ scale: 0, rotate: -180 }}
          animate={{ scale: 1, rotate: 0 }}
          transition={{ type: "spring", stiffness: 200, damping: 15, delay: 0.2 }}
          className="w-20 h-20 bg-[#FFB600] rounded-2xl flex items-center justify-center mb-6 shadow-2xl shadow-[#FFB600]/30"
        >
          <ShoppingBag className="w-10 h-10 text-[#060735]" />
        </motion.div>

        {/* Brand Text */}
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6, duration: 0.5 }}
          className="text-4xl sm:text-5xl font-extrabold tracking-tight mb-2"
        >
          <span className="text-white">Shop</span>
          <span className="text-[#FFB600]">Hub</span>
        </motion.h1>
        
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9, duration: 0.5 }}
          className="text-white/60 text-sm font-medium tracking-widest uppercase pt-2"
        >
          Premium Shopping Experience
        </motion.p>

        {/* Circular Spinning Loader */}
        <div className="mt-12 relative w-12 h-12">
          {/* Outer ring (faint track) */}
          <div className="absolute inset-0 rounded-full border-2 border-white/10" />
          
          {/* Spinning gold arc */}
          <motion.div
            className="absolute inset-0 rounded-full border-2 border-transparent border-t-[#FFB600]"
            animate={{ rotate: 360 }}
            transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
          />
          
          {/* Inner subtle pulse */}
          <motion.div
            className="absolute inset-2 rounded-full bg-[#FFB600]/10"
            animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
          />
        </div>
      </div>
    </motion.div>
  );
}