import { useRef, useState, type ReactNode } from 'react';

interface SpotlightInputProps {
  label: string;
  error?: string;
  children: ReactNode; 
  className?: string;
}

export default function SpotlightInput({ label, error, children, className = '' }: SpotlightInputProps) {
  const divRef = useRef<HTMLDivElement>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [opacity, setOpacity] = useState(0);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!divRef.current) return;
    const rect = divRef.current.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  return (
    <div className={className}>
      <label className="block text-sm font-medium text-white/80 mb-2 ml-1">
        {label}
      </label>
      
      {/*  THE SPOTLIGHT CONTAINER */}
      <div
        ref={divRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setOpacity(1)}
        onMouseLeave={() => setOpacity(0)}
        className={`relative rounded-xl overflow-hidden bg-white/5 border transition-all duration-300 group ${
          error 
            ? 'border-red-500/50 shadow-[0_0_15px_rgba(239,68,68,0.2)]' 
            : 'border-white/10 focus-within:border-primary focus-within:shadow-[0_0_20px_rgba(255,182,0,0.3)]'
        }`}
      >
        {/*  MOUSE-FOLLOWING SPOTLIGHT GLOW */}
        <div
          className="pointer-events-none absolute -inset-px opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            opacity,
            background: `radial-gradient(600px circle at ${position.x}px ${position.y}px, rgba(255,182,0,0.1), transparent 40%)`,
          }}
        />

        {/*  THE ACTUAL INPUT/TEXTAREA */}
        <div className="relative z-10">
          {children}
        </div>
      </div>

      {/* Error Message */}
      {error && (
        <p className="text-red-400 text-xs mt-2 flex items-center gap-1 ml-1">
          <span className="w-1 h-1 rounded-full bg-red-400" /> {error}
        </p>
      )}
    </div>
  );
}