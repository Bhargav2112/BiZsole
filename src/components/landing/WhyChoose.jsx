import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { 
  MapPin, 
  Wallet, 
  Zap, 
  GraduationCap, 
  HeadphonesIcon,
  CheckCircle2
} from 'lucide-react';

const reasons = [
  {
    icon: MapPin,
    title: "UAE Expertise",
    description: "Deep knowledge of local regulations, free zones, and business requirements across all Emirates.",
    stat: "7",
    statLabel: "Emirates Covered"
  },
  {
    icon: Wallet,
    title: "Transparent Pricing",
    description: "No hidden fees or surprise charges. Clear, upfront pricing for all our services.",
    stat: "100%",
    statLabel: "Price Transparency"
  },
  {
    icon: Zap,
    title: "Fast Setup Process",
    description: "Streamlined procedures to get your business operational in record time.",
    stat: "48h",
    statLabel: "Average Setup"
  },
  {
    icon: GraduationCap,
    title: "Certified Accountants",
    description: "Team of qualified professionals with international certifications and local expertise.",
    stat: "50+",
    statLabel: "Certified Experts"
  },
  {
    icon: HeadphonesIcon,
    title: "Dedicated Support",
    description: "Personal account manager and 24/7 support to address all your business needs.",
    stat: "24/7",
    statLabel: "Availability"
  }
];

export default function WhyChoose() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#C9A24D] font-semibold tracking-widest uppercase text-sm">Why Choose Us</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B1C2D] mt-4">
            The BizSole
            <span className="text-[#C9A24D]"> Advantage</span>
          </h2>
          <p className="text-gray-600 text-lg mt-4 max-w-2xl mx-auto">
            What sets us apart as the preferred choice for business setup in UAE
          </p>
        </motion.div>

        {/* Reasons Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, index) => (
            <motion.div
              key={reason.title}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className={`group relative ${index === 4 ? 'lg:col-start-2' : ''}`}
            >
              <div className="relative p-8 rounded-2xl border border-gray-100 bg-white hover:border-[#C9A24D]/30 transition-all duration-500 hover:shadow-xl">
                {/* Icon with Animation */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  className="w-16 h-16 bg-gradient-to-br from-[#C9A24D]/10 to-[#C9A24D]/5 rounded-2xl flex items-center justify-center mb-6"
                >
                  <reason.icon className="w-8 h-8 text-[#C9A24D]" />
                </motion.div>

                {/* Content */}
                <h3 className="text-xl font-bold text-[#0B1C2D] mb-3">{reason.title}</h3>
                <p className="text-gray-600 leading-relaxed mb-6">{reason.description}</p>

                {/* Stat */}
                <div className="flex items-center gap-3 pt-4 border-t border-gray-100">
                  <span className="text-3xl font-bold text-[#0FB9B1]">{reason.stat}</span>
                  <span className="text-sm text-gray-500">{reason.statLabel}</span>
                </div>

                {/* Hover Effect */}
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-br from-[#C9A24D]/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              </div>
            </motion.div>
          ))}
        </div>

        {/* Bottom Feature List */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.6 }}
          className="mt-16 bg-gradient-to-r from-[#0B1C2D] to-[#0B1C2D]/95 rounded-3xl p-8 md:p-12"
        >
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              "Government-approved Agents",
              "Multi-currency Support",
              "Digital Documentation",
              "Confidential Handling"
            ].map((item, i) => (
              <motion.div
                key={item}
                initial={{ opacity: 0, x: -20 }}
                animate={isInView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.8 + i * 0.1 }}
                className="flex items-center gap-3"
              >
                <CheckCircle2 className="w-5 h-5 text-[#0FB9B1] flex-shrink-0" />
                <span className="text-white font-medium">{item}</span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}