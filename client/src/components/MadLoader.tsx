import { motion } from 'framer-motion';

export default function MadLoader() {
  return (
    <div className="flex flex-col items-center justify-center py-32">
      {/*  SPINNING RING WITH GLOWING DOTS */}
      <div className="relative w-32 h-32 mb-8">
        {/* Outer spinning ring */}
        <motion.div
          className="absolute inset-0 rounded-full border-4 border-primary/20 border-t-primary"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'linear' }}
        />
        
        {/* Middle counter-rotating ring */}
        <motion.div
          className="absolute inset-3 rounded-full border-4 border-secondary/20 border-b-secondary"
          animate={{ rotate: -360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        />
        
        {/* Inner pulsing core */}
        <motion.div
          className="absolute inset-6 rounded-full bg-primary/20"
          animate={{ scale: [1, 1.2, 1], opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity }}
        />

        {/* Floating dots */}
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="absolute w-3 h-3 rounded-full bg-primary"
            style={{
              top: '50%',
              left: '50%',
              transform: `rotate(${i * 90}deg) translateX(50px)`,
            }}
            animate={{
              scale: [1, 1.5, 1],
              opacity: [1, 0.5, 1],
            }}
            transition={{
              duration: 1,
              repeat: Infinity,
              delay: i * 0.25,
            }}
          />
        ))}
      </div>

      {/* Loading text with scramble effect */}
      <motion.p
        className="text-white/60 text-lg font-medium"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Loading amazing products...
      </motion.p>
    </div>
  );
}