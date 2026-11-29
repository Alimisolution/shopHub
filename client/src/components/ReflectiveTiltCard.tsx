import { useRef, useState } from 'react';
import { motion } from 'framer-motion';

interface Props {
  children: React.ReactNode;
  className?: string;
  index?: number;
}

export default function ReflectiveTiltCard({ children, className = '', index = 0 }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const [pos, setPos] = useState({ x: 50, y: 50 });
  const [active, setActive] = useState(false);

  const onMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current; if (!el) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    setTilt({ rx: (py - 0.5) * -14, ry: (px - 0.5) * 14 });
    setPos({ x: px * 100, y: py * 100 });
  };

  return (
    <motion.div
      // Gentle default float + pulsing glow (staggered by index)
      animate={{
        y: [0, -8, 0],
        boxShadow: [
          '0 10px 30px -10px rgba(255,182,0,0.18)',
          '0 18px 40px -10px rgba(255,182,0,0.45)',
          '0 10px 30px -10px rgba(255,182,0,0.18)',
        ],
      }}
      transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut', delay: index * 0.2 }}
      className="relative [transform-style:preserve-3d]"
      style={{
        transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
        transition: 'transform 0.15s ease-out',
      }}
    >
      <div
        ref={ref}
        onMouseMove={onMove}
        onMouseEnter={() => setActive(true)}
        onMouseLeave={() => { setActive(false); setTilt({ rx: 0, ry: 0 }); }}
        className={`relative rounded-2xl overflow-hidden border border-primary/30 bg-surface h-full ${className}`}
      >

        <div
          className="pointer-events-none absolute inset-0 z-20"
          style={{
            background:
              'linear-gradient(115deg, transparent 30%, rgba(255,182,0,0.28) 48%, rgba(2,179,233,0.22) 52%, transparent 70%)',
            backgroundSize: '250% 250%',
            animation: 'sheen 3s linear infinite',
            animationDelay: `${index * 0.4}s`,
          }}
        />

        {/* Mouse-follow spotlight: dim by default, bright on hover */}
        <div
          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
          style={{
            opacity: active ? 1 : 0.18,
            background: `radial-gradient(500px circle at ${pos.x}% ${pos.y}%, rgba(255,255,255,0.16), transparent 45%)`,
          }}
        />

        <div className="relative z-10 h-full">{children}</div>
      </div>
    </motion.div>
  );
}