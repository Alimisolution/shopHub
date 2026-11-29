import { useEffect, useState } from 'react';
import { useParams, useNavigate, Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingCart, Star, Sparkles, Truck, Shield } from 'lucide-react';
import { useProducts } from '../context/ProductContext';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';
import { useToast } from '../context/ToastContext';
import ProductCard from '../components/ProductCard';

export default function ProductDetailPage() {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const { products } = useProducts();
  const { addToCart } = useCart();
  const { showToast } = useToast();
  const [addedToCart, setAddedToCart] = useState(false);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [id]);

  const product = products.find((p) => p.id === Number(id));

  const relatedProducts = products
    .filter((p) => p.category === product?.category && p.id !== product?.id)
    .slice(0, 5); // Increased to 5 to fill the row nicely

  const handleAddToCart = () => {
    if (product) {
      addToCart(product);
      showToast(`${product.title} added to cart!`);
      setAddedToCart(true);
      setTimeout(() => setAddedToCart(false), 2000);
    }
  };

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center px-4 bg-background">
        <div className="text-center bg-white border border-gray-200 rounded-3xl p-12 max-w-md shadow-lg">
          <h2 className="text-2xl font-bold text-secondary mb-4">Product not found</h2>
          <p className="text-gray-500 mb-6">The product you're looking for doesn't exist.</p>
          <button
            onClick={() => navigate('/')}
            className="bg-primary text-[#060735] px-6 py-3 rounded-full font-bold hover:bg-primary-hover transition-colors shadow-md"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-background">
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">

        {/* Back Button */}
        <button
          onClick={() => navigate(-1)}
          className="inline-flex items-center gap-2 text-sm font-semibold text-gray-600 hover:text-primary transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to products
        </button>

        {/* Main Product Card (Static) */}
        <div className="bg-white rounded-3xl shadow-lg border border-gray-200 overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-2">

            {/* Left: Static Product Image */}
            <div className="p-8 sm:p-12 flex items-center justify-center min-h-[400px] relative bg-gray-50">
              <div className="w-full max-w-md bg-white rounded-2xl border border-gray-100 shadow-sm p-8 sm:p-12 flex items-center justify-center">
                <img
                  src={product.image}
                  alt={product.title}
                  className="max-h-[350px] object-contain drop-shadow-xl"
                />
              </div>
            </div>

            {/* Right: Product Details (Static) */}
            <div className="p-8 sm:p-12 flex flex-col justify-center">
              <span className="inline-flex items-center gap-2 py-1 px-3 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-bold tracking-widest uppercase mb-4 w-fit">
                <Sparkles className="w-3 h-3" />
                {product.category}
              </span>

              <h1 className="font-serif text-3xl sm:text-4xl font-bold text-secondary mb-4 leading-tight">
                {product.title}
              </h1>

              <p className="text-gray-600 leading-relaxed mb-6 text-sm sm:text-base">
                {product.description || 'No description available.'}
              </p>

              <div className="flex items-center gap-2 mb-8">
                <div className="flex items-center gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star
                      key={i}
                      className={`w-5 h-5 ${
                        i < Math.floor(product.rating?.rate || 0)
                          ? 'fill-primary text-primary'
                          : 'text-gray-300'
                      }`}
                    />
                  ))}
                </div>
                <span className="text-sm text-gray-500">
                  ({product.rating?.count || 0} reviews)
                </span>
              </div>

              <div className="mb-8">
                <span className="font-serif text-3xl sm:text-4xl font-bold text-primary">
                  {formatPrice(product.price)}
                </span>
              </div>

              <button
                onClick={handleAddToCart}
                className={`w-full flex items-center justify-center gap-2 px-8 py-4 rounded-full font-bold transition-all text-base shadow-md ${
                  addedToCart
                    ? 'bg-emerald-500 text-white shadow-md'
                    : 'bg-primary text-[#060735] hover:bg-primary-hover hover:shadow-lg'
                }`}
              >
                <ShoppingCart className="w-5 h-5" />
                {addedToCart ? 'Added to Cart!' : 'Add to Cart'}
              </button>

              <div className="mt-8 grid grid-cols-2 gap-3">
                <div className="flex items-center gap-2 text-gray-600 text-xs">
                  <Truck className="w-4 h-4 text-primary" />
                  <span>Free shipping over $50</span>
                </div>
                <div className="flex items-center gap-2 text-gray-600 text-xs">
                  <Shield className="w-4 h-4 text-primary" />
                  <span>Secure checkout</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products Section */}
        {relatedProducts.length > 0 && (
          <section className="mt-20">
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-secondary mb-8">
              You might also <span className="text-primary">like</span>
            </h2>
            
            {/* Same grid layout as the homepage */}
            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-3 sm:gap-4">
              {relatedProducts.map((item, index) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.4, delay: index * 0.1 }}
                >
                  <ProductCard product={item} index={index} />
                </motion.div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}