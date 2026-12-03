import { useEffect, useState } from 'react';
import { useLocation, useNavigate, useSearchParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { CheckCircle, Home, Loader } from 'lucide-react';
import { useCart } from '../context/CartContext';

//  Only accept references that match the format Checkout generates: shop_<timestamp>_<random>
const REFERENCE_REGEX = /^shop_\d+_[a-z0-9]+$/i;

export default function SuccessPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { clearCart } = useCart();

  const reference = location.state?.reference || searchParams.get('reference');

  const [status, setStatus] = useState<'loading' | 'success' | 'redirecting'>('loading');
  const [details, setDetails] = useState<any>(null);

  //  Helper: bounce anyone who didn't go through the real flow
  const kickHome = () => {
    setStatus('redirecting');
    navigate('/', { replace: true });
  };

  useEffect(() => {
    // No reference at all → not a real success → redirect
    if (!reference) {
      kickHome();
      return;
    }

    //
    if (!REFERENCE_REGEX.test(reference)) {
      kickHome();
      return;
    }

 
    if (location.state?.verified) {
      setStatus('success');
      setDetails({
        reference,
        amount: location.state.amount,
        email: location.state.email,
      });
      return;
    }

    // 4. Otherwise re-verify with the backend (survives refresh & direct URL)
    const verify = async () => {
      try {
        const res = await fetch(`/api/payment/verify/${reference}`);
        const data = await res.json();
        if (data.status === true) {
          clearCart();
          setStatus('success');
          setDetails({
            reference: data.data?.reference || reference,
            amount: data.data?.amount / 100,
            email: data.data?.customer?.email,
          });
        } else {
          // Not actually paid → redirect home instead of showing a card
          kickHome();
        }
      } catch (err) {
        console.error('Verification failed:', err);
        kickHome();
      }
    };

    verify();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [reference]);

  // ---------- LOADING / REDIRECTING (render nothing, no shell) ----------
  if (status === 'loading' || status === 'redirecting') {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <Loader className="w-10 h-10 text-[#FFB600] animate-spin" />
      </div>
    );
  }

  // ---------- SUCCESS ----------
  return (
    <div className="min-h-[60vh] flex items-center justify-center px-4 py-10">
      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-md w-full border border-gray-100"
      >
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 0.2, type: 'spring' }}
        >
          <CheckCircle className="w-20 h-20 text-green-500 mx-auto mb-6" />
        </motion.div>

        <h1 className="font-serif text-2xl font-bold text-gray-900 mb-2">Payment Successful!</h1>
        <p className="text-gray-600 mb-6">
          Thank you for your purchase. Your order has been confirmed and verified.
        </p>

        <div className="bg-gray-50 p-4 rounded-xl mb-6 text-sm space-y-2">
          <div className="flex justify-between">
            <span className="text-gray-500">Reference:</span>
            <span className="font-mono font-semibold text-gray-900 break-all">{details.reference}</span>
          </div>
          <div className="flex justify-between">
            <span className="text-gray-500">Amount Paid:</span>
            <span className="font-bold text-gray-900">₦{details.amount?.toLocaleString()}</span>
          </div>
          {details.email && (
            <div className="flex justify-between">
              <span className="text-gray-500">Email:</span>
              <span className="font-semibold text-gray-900">{details.email}</span>
            </div>
          )}
        </div>

        <button
          onClick={() => navigate('/')}
          className="w-full bg-[#060735] text-white py-3 rounded-xl font-semibold hover:bg-[#060735]/90 transition-all flex items-center justify-center gap-2"
        >
          <Home className="w-4 h-4" /> Continue Shopping
        </button>
      </motion.div>
    </div>
  );
}