import { motion } from 'framer-motion';
import ProductCard from './ProductCard';

interface Props {
  products: any[];
  direction: 'left' | 'right';
}

export default function InfiniteMarquee({ products, direction }: Props) {
  const loopItems = products.length > 0 ? [...products, ...products, ...products] : [];
  const duration = 80;
  const isRight = direction === 'right';

  if (products.length === 0) return null;

  return (
    <div className="relative w-full overflow-hidden py-8">
      <div className="absolute left-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-r from-[#EEF0F4] to-transparent pointer-events-none" />
      <div className="absolute right-0 top-0 bottom-0 w-16 z-10 bg-gradient-to-l from-[#EEF0F4] to-transparent pointer-events-none" />

      <motion.div
        className="flex gap-4 w-max"
        animate={{ x: isRight ? ['-100%', '0%'] : ['0%', '-100%'] }}
        transition={{ repeat: Infinity, ease: "linear", duration }}
      >
        {loopItems.map((product, index) => (
          <div key={`${product.id}-${index}`} className="w-[180px] flex-shrink-0">
            <ProductCard product={product} index={index} />
          </div>
        ))}
      </motion.div>
    </div>
  );
}