interface Props {
  text: string;
  className?: string;
}

export default function ShinyText({ text, className = '' }: Props) {
  return (
    <span className={`relative inline-block overflow-hidden ${className}`}>
      {text}
      <span className="pointer-events-none absolute inset-0 shine-sweep" />
      <style>{`
        @keyframes shineSweep {
          0% { transform: translateX(-150%) skewX(-20deg); }
          60%, 100% { transform: translateX(250%) skewX(-20deg); }
        }
        .shine-sweep {
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.55), transparent);
          width: 50%;
          animation: shineSweep 2.8s ease-in-out infinite;
        }
      `}</style>
    </span>
  );
}