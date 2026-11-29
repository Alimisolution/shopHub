import { motion } from "framer-motion";
import { Target, Heart, Leaf, Award, Sparkles } from "lucide-react";
import PageTransition from "../components/PageTransition";
import Particles from "../components/Particles";
import ReflectiveTiltCard from "../components/ReflectiveTiltCard";
import StrokeText from "../components/StrokeText";

export default function AboutPage() {
  const values = [
    {
      icon: Target,
      title: "Our Mission",
      desc: "To make premium quality accessible to everyone, without compromise.",
    },
    {
      icon: Heart,
      title: "Crafted with Care",
      desc: "Every product is thoughtfully selected for quality, durability, and design.",
    },
    {
      icon: Leaf,
      title: "Sustainable",
      desc: "We partner with ethical manufacturers who share our commitment to the planet.",
    },
    {
      icon: Award,
      title: "Quality First",
      desc: "Rigorous testing ensures every item meets our high standards before it reaches you.",
    },
  ];

  return (
    <PageTransition>
      {/* HERO with Particles */}
      <section className="relative py-20 sm:py-28 overflow-hidden bg-background">
        <div className="absolute top-0 left-1/4 w-[500px] h-[500px] bg-primary/10 rounded-full blur-[140px] animate-float" />
        <Particles quantity={40} color="#060735" linkColor="rgba(6,7,53,0.08)" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 text-center">
          <motion.span
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="inline-flex items-center gap-2 py-1 px-4 rounded-full bg-primary/10 border border-primary/30 text-primary font-medium tracking-wider text-sm uppercase mb-6"
          >
            <Sparkles className="w-3 h-3" /> Our Story
          </motion.span>

          <div className="mt-4 mb-6">
            <StrokeText
              text="Building a Better Way to Shop"
              className="font-serif w-full font-bold"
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
            className="text-gray-600 text-lg max-w-2xl mx-auto leading-relaxed"
          >
            ShopHub was founded in 2024 with a simple belief: everyone deserves
            access to beautifully designed, high-quality products without the
            luxury markup.
          </motion.p>
        </div>
      </section>

      {/* STORY Section */}
      <section className="relative py-16 overflow-hidden bg-background">
        <div className="relative z-10 max-w-6xl mx-auto px-4">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <ReflectiveTiltCard className="h-full">
                <div className="rounded-2xl overflow-hidden">
                  <img
                    src="https://images.unsplash.com/photo-1441986300917-64674bd600d8?q=80&w=1000&auto=format&fit=crop"
                    alt="Our store"
                    className="w-full h-80 object-cover"
                  />
                </div>
              </ReflectiveTiltCard>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
            >
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-secondary mb-6">
                From Idea to <span className="text-primary">Reality</span>
              </h2>
              <p className="text-gray-600 mb-4 leading-relaxed">
                What started as a small passion project has grown into a trusted
                destination for thousands of customers worldwide. We believe
                shopping should be joyful, transparent, and effortless.
              </p>
              <p className="text-gray-600 leading-relaxed">
                Our team carefully curates every product in our collection,
                working directly with artisans and manufacturers who share our
                commitment to quality and ethical practices.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* VALUES Section */}
      <section className="relative py-16 overflow-hidden bg-background">
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="font-serif text-3xl sm:text-4xl font-bold text-center mb-12 text-secondary"
          >
            What We <span className="text-primary italic">Stand For</span>
          </motion.h2>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {values.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
              >
                <ReflectiveTiltCard className="h-full" index={idx}>
                  <div className="p-6 flex flex-col h-full">
                    <div className="w-12 h-12 bg-primary/10 border border-primary/30 rounded-xl flex items-center justify-center mb-4">
                      <item.icon className="w-6 h-6 text-primary" />
                    </div>
                    <h3 className="font-semibold text-lg text-secondary mb-2">
                      {item.title}
                    </h3>
                    <p className="text-sm text-gray-600 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </ReflectiveTiltCard>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* STATS Section */}
      <section className="relative py-16 overflow-hidden bg-background">
        <div className="relative z-10 max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { num: "10K+", label: "Happy Customers" },
              { num: "500+", label: "Products" },
              { num: "50+", label: "Countries" },
              { num: "4.9", label: "Average Rating" },
            ].map((stat, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: idx * 0.1 }}
                className="text-center bg-white border border-gray-200 rounded-2xl p-6 shadow-sm"
              >
                <div className="font-serif text-4xl sm:text-5xl font-bold text-primary mb-2">
                  {stat.num}
                </div>
                <div className="text-gray-600 text-sm">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </PageTransition>
  );
}