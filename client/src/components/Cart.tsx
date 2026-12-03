import { motion, AnimatePresence } from 'framer-motion';
import { Link, useNavigate } from 'react-router-dom';
import { ShoppingBag, Trash2, Minus, Plus, ArrowRight, ArrowLeft, Truck } from 'lucide-react';
import { useCart } from '../context/CartContext';
import { formatPrice } from '../utils/formatPrice';

export default function Cart() {
  const { cart, removeFromCart, updateQuantity, totalPrice } = useCart();
  const navigate = useNavigate();

  const handleCheckout = () => navigate('/checkout');

  return (
    <div className="relative min-h-screen bg-background">
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-8 sm:py-12">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-2xl sm:text-4xl font-bold text-secondary mb-6 sm:mb-8 flex items-center gap-2 sm:gap-3"
        >
          <ShoppingBag className="w-6 h-6 sm:w-8 sm:h-8 text-primary" />
          Your Cart
        </motion.h1>

        {cart.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white border border-gray-200 rounded-2xl sm:rounded-3xl p-6 sm:p-12 text-center max-w-md mx-auto shadow-lg"
          >
            <div className="w-20 h-20 sm:w-24 sm:h-24 bg-primary/10 border border-primary/20 rounded-full flex items-center justify-center mx-auto mb-6">
              <ShoppingBag className="w-10 h-10 sm:w-12 sm:h-12 text-primary" />
            </div>

            <h2 className="text-xl sm:text-2xl font-bold text-secondary mb-3">Your cart is empty.</h2>

            <p className="text-gray-500 mb-8 text-sm sm:text-base">
              Looks like you haven't added anything yet. Start exploring our collection.
            </p>

            <Link
              to="/products"
              className="inline-flex items-center gap-2 text-primary font-bold hover:text-primary-hover transition-colors group"
            >
              <ArrowLeft className="w-4 h-4 group-hover:-translate-x-1 transition-transform" />
              Continue shopping
              <ArrowRight className="w-4 h-4 opacity-0 group-hover:opacity-100 group-hover:translate-x-1 transition-all" />
            </Link>
          </motion.div>
        ) : (
          /* FILLED STATE */
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-8">
            {/* Items */}
            <div className="lg:col-span-2 space-y-3 sm:space-y-4">
              <AnimatePresence mode="popLayout">
                {cart.map((item) => (
                  <motion.div
                    key={item.id}
                    layout
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className="flex gap-3 sm:gap-4 bg-white rounded-xl sm:rounded-2xl p-3 sm:p-4 border border-gray-200 shadow-sm"
                  >
                    <div className="w-20 h-20 sm:w-24 sm:h-24 bg-gray-50 rounded-xl overflow-hidden flex-shrink-0 flex items-center justify-center p-2">
                      <img src={item.image} alt={item.title} className="w-full h-full object-contain" />
                    </div>

                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div>
                        <h3 className="font-semibold text-sm sm:text-base text-secondary line-clamp-2">{item.title}</h3>
                        <p className="text-xs text-gray-500 capitalize mt-1">{item.category}</p>
                      </div>

                      {/* ✅ Stacks on mobile, horizontal on desktop — no overflow */}
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between mt-3">
                        <div className="flex items-center gap-1 bg-gray-50 border border-gray-200 rounded-full p-1 w-fit">
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity - 1)}
                            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center hover:bg-primary/20 hover:text-primary text-gray-700 transition-colors"
                          >
                            <Minus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          </button>
                          <span className="text-sm font-semibold w-7 sm:w-8 text-center text-secondary">{item.quantity}</span>
                          <button
                            onClick={() => updateQuantity(item.id, item.quantity + 1)}
                            className="w-7 h-7 sm:w-8 sm:h-8 rounded-full flex items-center justify-center hover:bg-primary/20 hover:text-primary text-gray-700 transition-colors"
                          >
                            <Plus className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between sm:justify-end gap-3">
                          <span className="font-bold text-sm sm:text-base text-primary">{formatPrice(item.price * item.quantity)}</span>
                          <button
                            onClick={() => removeFromCart(item.id)}
                            className="p-1.5 sm:p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors flex-shrink-0"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Summary */}
            <div className="lg:col-span-1">
              <div className="bg-white p-5 sm:p-6 rounded-2xl sm:rounded-3xl border border-gray-200 h-fit lg:sticky lg:top-28 shadow-lg">
                <h2 className="text-lg sm:text-xl font-semibold text-secondary mb-4">Order Summary</h2>

                <div className="space-y-2 mb-6">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="text-secondary">{formatPrice(totalPrice)}</span>
                  </div>
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Shipping</span>
                    <span className="text-emerald-600 flex items-center gap-1">
                      <Truck className="w-3 h-3" /> {totalPrice >= 50 ? 'Free' : formatPrice(5)}
                    </span>
                  </div>
                </div>

                <div className="border-t border-gray-200 pt-4 flex justify-between font-bold text-lg mb-6">
                  <span className="text-secondary">Total</span>
                  <span className="text-primary text-xl sm:text-2xl">
                    {formatPrice(totalPrice + (totalPrice >= 50 ? 0 : 5))}
                  </span>
                </div>

                <button
                  onClick={handleCheckout}
                  className="w-full bg-primary text-[#060735] py-3.5 sm:py-4 rounded-full font-bold hover:bg-primary-hover transition-all flex items-center justify-center gap-2 group shadow-md hover:shadow-lg"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>

                <Link
                  to="/"
                  className="block text-center text-sm text-gray-500 hover:text-primary transition-colors mt-4"
                >
                  Continue shopping
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}