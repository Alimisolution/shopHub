import { motion } from 'framer-motion';
import { ShieldCheck, Lock } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import Particles from '../components/Particles';

export default function PrivacyPage() {
  const sections = [
    {
      title: '1. Information We Collect',
      content: 'We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us for support. This includes your name, email address, shipping address, and payment information.'
    },
    {
      title: '2. How We Use Your Information',
      content: 'We use the information we collect to process your orders, communicate with you about your purchases, provide customer support, and send you promotional offers (if you have opted in).'
    },
    {
      title: '3. Cookies and Tracking',
      content: 'We use cookies and similar tracking technologies to track activity on our service and hold certain information. You can instruct your browser to refuse all cookies or to indicate when a cookie is being sent.'
    },
    {
      title: '4. Data Security',
      content: 'We implement appropriate technical and organizational security measures to protect your personal data against unauthorized access, alteration, disclosure, or destruction.'
    },
    {
      title: '5. Third-Party Services',
      content: 'We may employ third-party companies and individuals to facilitate our service, such as payment processors (e.g., Paystack) and shipping providers. These third parties have access to your personal data only to perform these tasks on our behalf.'
    },
    {
      title: '6. Your Rights',
      content: 'You have the right to access, update, or delete the information we have on you. You can do this by logging into your account or contacting our support team directly.'
    },
  ];

  return (
    <PageTransition>
      {/* HERO with Particles */}
      <section className="relative py-16 sm:py-20 overflow-hidden bg-background">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[140px] animate-float" />
        <Particles quantity={35} color="#060735" linkColor="rgba(6,7,53,0.08)" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="w-16 h-16 bg-primary/10 border border-primary/30 rounded-full flex items-center justify-center mx-auto mb-6"
          >
            <ShieldCheck className="w-8 h-8 text-primary" />
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
            className="font-serif text-4xl sm:text-5xl font-bold text-secondary mb-4"
          >
            Privacy <span className="text-primary italic">Policy</span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-500 flex items-center justify-center gap-2"
          >
            <Lock className="w-4 h-4 text-primary" />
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
            transition={{ delay: 0.2 }}
            className="bg-white rounded-3xl p-8 sm:p-12 border border-gray-200 shadow-lg"
          >
            <p className="text-gray-600 mb-10 leading-relaxed text-lg">
              At ShopHub, your privacy is important to us. This Privacy Policy explains how we collect, use, disclose,
              and safeguard your information when you visit our website or make a purchase.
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
                If you have any questions about this Privacy Policy, please contact us at{' '}
                <a href="mailto:privacy@shophub.com" className="text-primary hover:underline font-semibold">
                  privacy@shophub.com
                </a>
              </p>
            </div>
          </motion.div>
        </div>
      </section>
    </PageTransition>
  );
}