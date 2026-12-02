import { useState, useEffect } from "react";
import { PaystackButton } from "react-paystack";
import { useCart } from "../context/CartContext";
import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { ShoppingBag, AlertCircle, Lock, CreditCard } from "lucide-react";
import SpotlightInput from "../components/SpotlightInput";
import { formatPrice } from "../utils/formatPrice";

interface PaystackConfig {
  reference: string;
  email: string;
  amount: number;
  publicKey: string;
  currency: string;
}

const API_URL = import.meta.env.VITE_API_URL || "http://localhost:5000";

export default function Checkout() {
  const { cart, totalPrice, clearCart } = useCart();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  const [isProcessing, setIsProcessing] = useState(false);
  const [error, setError] = useState("");
  const [errors, setErrors] = useState<{
    email?: string;
    phone?: string;
    address?: string;
  }>({});

  useEffect(() => {
    if (cart.length === 0 && window.location.pathname === "/checkout") {
      navigate("/cart", { replace: true });
    }
  }, [cart.length, navigate]);

  if (cart.length === 0) return null;

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  const generateReference = () =>
    `shop_${Date.now()}_${Math.floor(Math.random() * 1000)}`;

  const amountInNaira = Math.round(totalPrice * 100);
  const amountInKobo = amountInNaira * 100;

  const config: PaystackConfig = {
    reference: generateReference(),
    email,
    amount: amountInKobo,
    publicKey: import.meta.env.VITE_PAYSTACK_PUBLIC_KEY,
    currency: "NGN",
  };

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  const phoneRegex = /^[+]?[\d\s-]{10,15}$/;
  const isEmailValid = emailRegex.test(email);
  const isPhoneValid = phoneRegex.test(phone);
  const isAddressValid = address.trim().length >= 10;
  const formValid = isEmailValid && isPhoneValid && isAddressValid;

  const validateField = (field: "email" | "phone" | "address") => {
    const newErrors = { ...errors };
    if (field === "email") {
      newErrors.email = !email
        ? "Email address is required"
        : !isEmailValid
          ? "Please enter a valid email format (e.g., user@example.com)"
          : undefined;
    }
    if (field === "phone") {
      newErrors.phone = !phone
        ? "Phone number is required"
        : !isPhoneValid
          ? "Please enter a valid phone number (10-15 digits)"
          : undefined;
    }
    if (field === "address") {
      newErrors.address = !address.trim()
        ? "Delivery address is required"
        : address.trim().length < 10
          ? "Please enter a more detailed address"
          : undefined;
    }
    setErrors(newErrors);
  };

  const clearError = (field: "email" | "phone" | "address") => {
    setErrors((prev) => ({ ...prev, [field]: undefined }));
    setError("");
  };

  const handleSuccess = async (reference: any) => {
    setIsProcessing(true);
    setError("");
    try {
      const response = await fetch(
        `${API_URL}/api/payment/verify/${reference.reference}`,
      );
      const data = await response.json();

      await new Promise((r) => setTimeout(r, 500));

      if (data.status === true) {
        clearCart();
        navigate(`/checkout/success?reference=${reference.reference}`, {
          state: {
            reference: reference.reference,
            amount: amountInNaira,
            verified: true,
            email: data.data?.customer?.email || email,
          },
          replace: true,
        });
      } else {
        setError(
          "Payment could not be verified. Your cart is still saved. Please try again or contact support.",
        );
      }
    } catch (err) {
      console.error("Verification failed:", err);
      setError(
        "Payment verification service is unavailable. Your cart is still saved. Please try again.",
      );
    } finally {
      setIsProcessing(false);
    }
  };

  const handleClose = () => {
    setIsProcessing(false);
  };

  return (
    <div className="relative min-h-screen bg-background">
      <div className="relative z-10 max-w-6xl mx-auto px-4 py-10">
        {/* Title */}
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-3xl sm:text-4xl font-bold text-secondary mb-2 flex items-center gap-3"
        >
          <Lock className="w-8 h-8 text-primary" />
          Secure Checkout
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="text-gray-500 mb-8"
        >
          Complete your order securely via Paystack
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Delivery Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="lg:col-span-2 bg-white p-6 sm:p-8 rounded-3xl border border-gray-200 shadow-lg"
          >
            <h2 className="text-xl font-semibold mb-6 flex items-center gap-2 text-secondary">
              <ShoppingBag className="w-5 h-5 text-primary" />
              Delivery Information
            </h2>

            {/* Global error banner */}
            {error && (
              <motion.div
                initial={{ opacity: 0, y: -5 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-5 bg-red-50 border border-red-200 text-red-600 p-4 rounded-xl flex items-start gap-2 text-sm"
              >
                <AlertCircle className="w-5 h-5 flex-shrink-0 mt-0.5" />
                <span>{error}</span>
              </motion.div>
            )}

            <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
              <SpotlightInput label="Email Address" error={errors.email}>
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    clearError("email");
                  }}
                  onBlur={() => validateField("email")}
                  className="w-full bg-transparent text-secondary placeholder-gray-400 px-4 py-3.5 outline-none"
                  placeholder="you@example.com"
                />
              </SpotlightInput>

              <SpotlightInput label="Phone Number" error={errors.phone}>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => {
                    setPhone(e.target.value);
                    clearError("phone");
                  }}
                  onBlur={() => validateField("phone")}
                  className="w-full bg-transparent text-secondary placeholder-gray-400 px-4 py-3.5 outline-none"
                  placeholder="+234 800 000 0000"
                />
              </SpotlightInput>

              <SpotlightInput label="Delivery Address" error={errors.address}>
                <textarea
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    clearError("address");
                  }}
                  onBlur={() => validateField("address")}
                  rows={3}
                  className="w-full bg-transparent text-secondary placeholder-gray-400 px-4 py-3.5 outline-none resize-none"
                  placeholder="Street, City, State"
                />
              </SpotlightInput>

              {/* Paystack Button */}
              <PaystackButton
                {...config}
                text={
                  isProcessing
                    ? "Verifying Payment..."
                    : `Pay ₦${amountInNaira.toLocaleString()} with Paystack`
                }
                className={`w-full py-4 rounded-xl font-bold flex items-center justify-center gap-2 mt-8 transition-all ${
                  formValid
                    ? "bg-primary text-[#060735] hover:bg-primary-hover shadow-md hover:shadow-lg hover:scale-[1.02] active:scale-[0.98]"
                    : "bg-gray-100 text-gray-400 cursor-not-allowed border border-gray-200"
                }`}
                onSuccess={handleSuccess}
                onClose={handleClose}
                disabled={!formValid || isProcessing}
              />

              {!formValid && (
                <p className="text-xs text-gray-500 text-center mt-3">
                  Fill in a valid email, phone number, and address to enable
                  payment.
                </p>
              )}
            </form>
          </motion.div>

          {/* Order Summary */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="lg:col-span-1 bg-white p-6 rounded-3xl border border-gray-200 h-fit lg:sticky lg:top-28 shadow-lg"
          >
            <h2 className="text-xl font-semibold mb-4 flex items-center gap-2 text-secondary">
              <CreditCard className="w-5 h-5 text-primary" />
              Order Summary
            </h2>

            <div className="space-y-3 mb-6 max-h-60 overflow-y-auto pr-1">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between text-sm">
                  <span className="text-gray-700 truncate mr-2">
                    {item.title} × {item.quantity}
                  </span>
                  <span className="font-semibold text-primary whitespace-nowrap">
                    {formatPrice(item.price * item.quantity)}
                  </span>
                </div>
              ))}
            </div>

            <div className="border-t border-gray-200 pt-4 flex justify-between font-bold text-lg">
              <span className="text-secondary">Total</span>
              <span className="text-primary text-2xl">
                {formatPrice(totalPrice)}
              </span>
            </div>

            <p className="text-xs text-gray-500 mt-2 text-right">
              * Charged as ₦{amountInNaira.toLocaleString()} in Test Mode
            </p>

            {/* Trust badges */}
            <div className="mt-6 pt-4 border-t border-gray-200 space-y-2">
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <Lock className="w-3 h-3 text-primary" />
                <span>256-bit SSL encrypted</span>
              </div>
              <div className="flex items-center gap-2 text-xs text-gray-600">
                <CreditCard className="w-3 h-3 text-primary" />
                <span>Secured by Paystack</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
