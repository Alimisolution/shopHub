import { useState } from 'react';
import { motion } from 'framer-motion';
import { Mail, Phone, MapPin, Clock, Send, CheckCircle } from 'lucide-react';
import PageTransition from '../components/PageTransition';
import Particles from '../components/Particles';
import SpotlightInput from '../components/SpotlightInput';
import StrokeText from '../components/StrokeText';

export default function ContactPage() {
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => {
      setIsSubmitted(false);
      setFormData({ name: '', email: '', subject: '', message: '' });
    }, 3000);
  };

  const contactInfo = [
    { icon: Mail, label: 'Email Us', value: 'hello@shophub.com', link: 'mailto:hello@shophub.com' },
    { icon: Phone, label: 'Call Us', value: '+1 (555) 123-4567', link: 'tel:+15551234567' },
    { icon: MapPin, label: 'Visit Us', value: '123 Fashion Ave, NY 10001', link: '#' },
    { icon: Clock, label: 'Working Hours', value: 'Mon - Fri: 9AM - 6PM', link: '#' },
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
            <Mail className="w-8 h-8 text-primary" />
          </motion.div>

          <div className="mt-4 mb-6">
            <StrokeText
              text="Get in Touch"
              className="font-serif font-bold"
              strokeColor="#FFB600"
              fillColor="#060735"
              strokeStyle="solid"
              strokeWidth={1.4}
              dashLength={10}
              drawDuration={1.6}
              fillDelay={0.2}
              stagger={0.05}
              ease="power2.out"
              trigger="mount"
              fillMode="wipe"
              wipeFrom="left"
              fontSize={128}
              fontWeight={800}
              letterSpacing={-4}
              marching={false}
              hoverRedraw
              shadow={false}
              fontFamily="inherit"
              reverse={false}
            />
          </div>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="text-gray-600 max-w-xl mx-auto"
          >
            Have a question about our products, shipping, or returns? We'd love to hear from you.
          </motion.p>
        </div>
      </section>

      {/* CONTENT Section */}
      <section className="relative py-16 overflow-hidden bg-background">
        <div className="relative z-10 max-w-6xl mx-auto px-4">
          <div className="grid lg:grid-cols-2 gap-12">

            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif text-3xl font-bold text-secondary mb-6">
                Contact <span className="text-primary">Information</span>
              </h2>
              <p className="text-gray-600 mb-8 leading-relaxed">
                Fill out the form and our team will get back to you within 24 hours. You can also reach us directly through the channels below.
              </p>

              <div className="space-y-6">
                {contactInfo.map((item, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + idx * 0.1 }}
                    className="flex items-start gap-4 group"
                  >
                    <div className="w-12 h-12 bg-primary/10 border border-primary/30 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:bg-primary/20 transition-colors">
                      <item.icon className="w-5 h-5 text-primary" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-secondary">{item.label}</h3>
                      <a href={item.link} className="text-gray-600 hover:text-primary transition-colors">
                        {item.value}
                      </a>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="bg-white rounded-3xl p-8 border border-gray-200 shadow-lg"
            >
              {isSubmitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex flex-col items-center justify-center h-full py-12 text-center"
                >
                  <div className="w-20 h-20 bg-emerald-50 border border-emerald-200 rounded-full flex items-center justify-center mb-4">
                    <CheckCircle className="w-10 h-10 text-emerald-600" />
                  </div>
                  <h3 className="font-serif text-2xl font-bold text-secondary mb-2">Message Sent!</h3>
                  <p className="text-gray-500">We'll get back to you shortly.</p>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <SpotlightInput label="Full Name" error="">
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-transparent text-secondary placeholder-gray-400 px-4 py-3.5 outline-none"
                      placeholder="John Doe"
                    />
                  </SpotlightInput>

                  <SpotlightInput label="Email Address" error="">
                    <input
                      type="email"
                      required
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-transparent text-secondary placeholder-gray-400 px-4 py-3.5 outline-none"
                      placeholder="john@example.com"
                    />
                  </SpotlightInput>

                  <SpotlightInput label="Subject" error="">
                    <input
                      type="text"
                      required
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full bg-transparent text-secondary placeholder-gray-400 px-4 py-3.5 outline-none"
                      placeholder="Order Inquiry"
                    />
                  </SpotlightInput>

                  <SpotlightInput label="Message" error="">
                    <textarea
                      rows={4}
                      required
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-transparent text-secondary placeholder-gray-400 px-4 py-3.5 outline-none resize-none"
                      placeholder="How can we help you?"
                    />
                  </SpotlightInput>

                  <motion.button
                    type="submit"
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    className="w-full bg-primary text-[#060735] py-4 rounded-xl font-bold hover:bg-primary-hover transition-all flex items-center justify-center gap-2 shadow-md hover:shadow-lg"
                  >
                    Send Message <Send className="w-4 h-4" />
                  </motion.button>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </PageTransition>
  );
}