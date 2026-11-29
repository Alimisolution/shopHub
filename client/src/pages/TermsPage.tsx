import { motion } from 'framer-motion';
import { FileText, Calendar } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import Particles from '../components/Particles';

export default function TermsPage() {
  const sections = [
    {
      title: '1. Acceptance of Terms',
      content: 'By accessing and using ShopHub, you accept and agree to be bound by the terms and provisions of this agreement. If you do not agree, please do not use our services.'
    },
    {
      title: '2. Use of Service',
      content: 'You agree to use ShopHub only for lawful purposes and in accordance with these Terms. You are responsible for maintaining the confidentiality of your account information.'
    },
    {
      title: '3. Products & Pricing',
      content: 'All prices are displayed in USD and are subject to change without notice. We reserve the right to modify or discontinue products at any time. Prices shown during checkout are final.'
    },
    {
      title: '4. Payment & Billing',
      content: 'We accept payments through Paystack and other approved methods. By making a purchase, you warrant that you are authorized to use the payment method. All transactions are processed securely.'
    },
    {
      title: '5. Shipping & Delivery',
      content: 'Shipping times are estimates and not guaranteed. We are not liable for delays caused by customs, weather, or other factors beyond our control.'
    },
    {
      title: '6. Returns & Refunds',
      content: 'We offer a 30-day return policy for unused items in original packaging. Refunds are processed within 5-10 business days after we receive the returned item.'
    },
    {
      title: '7. Intellectual Property',
      content: 'All content on ShopHub, including text, graphics, logos, and images, is the property of ShopHub and protected by intellectual property laws.'
    },
    {
      title: '8. Limitation of Liability',
      content: 'ShopHub shall not be liable for any indirect, incidental, or consequential damages arising from your use of our services.'
    },
  ];

  return (
    <PageTransition>
      {/* HERO with Particles */}
      <section className="relative py-16 sm:py-20 overflow-hidden bg-background">
        <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[140px] animate-float" />
        <Particles quantity={35} color="#060735" linkColor="rgba(6,7,53,0.08)" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-16 h-16 bg-primary/10 border border-primary/30 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <FileText className="w-8 h-8 text-primary" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl font-bold text-secondary mb-4"
          >
            Terms & <span className="text-primary italic">Conditions</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 flex items-center justify-center gap-2"
          >
            <Calendar className="w-4 h-4 text-primary" />
            Last updated: November 2026
          </motion.p>
        </div>
      </section>

      {/* CONTENT Section */}
      <section className="relative py-16 overflow-hidden bg-background">
        <div className="relative z-10 max-w-4xl mx-auto px-4">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200 shadow-lg"
          >
            <p className="text-gray-600 mb-10 leading-relaxed text-lg">
              Welcome to ShopHub. These Terms and Conditions govern your use of our website and services.
              Please read them carefully before making a purchase.
            </p>

            <div className="space-y-8">
              {sections.map((section, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.05 }}
                  className="pl-5 border-l-2 border-primary/40 hover:border-primary transition-colors group"
                >
                  <h2 className="font-serif text-xl font-bold mb-3 text-secondary group-hover:text-primary transition-colors">
                    {section.title}
                  </h2>
                  <p className="text-gray-600 leading-relaxed">{section.content}</p>
                </motion.div>
              ))}
            </div>

            <div className="mt-12 pt-8 border-t border-gray-200">
              <p className="text-sm text-gray-500">
                If you have any questions about these Terms, please contact us at{' '}
                <a href="mailto:legal@shophub.com" className="text-primary hover:underline font-semibold">
                  legal@shophub.com
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}