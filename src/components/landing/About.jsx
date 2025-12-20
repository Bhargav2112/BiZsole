import React from 'react';
import { motion } from 'framer-motion';
import { useInView } from 'framer-motion';
import { useRef } from 'react';
import { Shield, Award, TrendingUp } from 'lucide-react';

export default function About() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  const features = [
    { icon: Shield, label: "UAE Compliant", desc: "100% regulatory compliance" },
    { icon: Award, label: "Certified Team", desc: "Licensed professionals" },
    { icon: TrendingUp, label: "Growth Focused", desc: "Strategic partnerships" }
  ];

  return (
    <section ref={ref} className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Subtle Background */}
      <div className="absolute top-0 right-0 w-1/2 h-full bg-gradient-to-l from-gray-50 to-transparent" />
      
      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
            >
              <span className="text-[#0FB9B1] font-semibold tracking-widest uppercase text-sm">About BizSole</span>
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B1C2D] mt-4 leading-tight">
                Your Gateway to 
                <span className="text-[#0FB9B1]"> Success</span> in the UAE Market
              </h2>
            </motion.div>

            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-gray-600 text-lg leading-relaxed mt-6"
            >
              BizSole is a premier UAE-based business consultancy dedicated to helping 
              entrepreneurs, startups, and international companies navigate the complexities 
              of company formation and financial management in the Emirates.
            </motion.p>

            <motion.p
              initial={{ opacity: 0, x: -30 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="text-gray-600 text-lg leading-relaxed mt-4"
            >
              With deep expertise in UAE regulations and a commitment to accuracy and 
              reliability, we ensure your business journey is seamless from inception to growth.
            </motion.p>

            {/* Feature Pills */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="flex flex-wrap gap-4 mt-8"
            >
              {features.map((feature, i) => (
                <motion.div
                  key={feature.label}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={isInView ? { opacity: 1, scale: 1 } : {}}
                  transition={{ duration: 0.5, delay: 0.5 + i * 0.1 }}
                  className="flex items-center gap-3 bg-gray-50 rounded-full px-5 py-3"
                >
                  <feature.icon className="w-5 h-5 text-[#0FB9B1]" />
                  <div>
                    <p className="font-semibold text-[#0B1C2D] text-sm">{feature.label}</p>
                    <p className="text-gray-500 text-xs">{feature.desc}</p>
                  </div>
                </motion.div>
              ))}
            </motion.div>
          </div>

          {/* Right Visual */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="relative"
          >
            <div className="relative rounded-3xl overflow-hidden">
              <img 
                src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?w=800&q=80"
                alt="UAE Skyline"
                className="w-full h-[500px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#0B1C2D]/60 to-transparent" />
              
              {/* Floating Stats Card */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.6 }}
                className="absolute bottom-6 left-6 right-6 bg-white/95 backdrop-blur-sm rounded-2xl p-6"
              >
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div>
                    <p className="text-2xl md:text-3xl font-bold text-[#0FB9B1]">15+</p>
                    <p className="text-xs md:text-sm text-gray-600">Years Experience</p>
                  </div>
                  <div className="border-x border-gray-200">
                    <p className="text-2xl md:text-3xl font-bold text-[#C9A24D]">5000+</p>
                    <p className="text-xs md:text-sm text-gray-600">Companies Formed</p>
                  </div>
                  <div>
                    <p className="text-2xl md:text-3xl font-bold text-[#0B1C2D]">100%</p>
                    <p className="text-xs md:text-sm text-gray-600">Compliance Rate</p>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Decorative Elements */}
            <div className="absolute -top-4 -right-4 w-24 h-24 border-2 border-[#0FB9B1]/20 rounded-2xl -z-10" />
            <div className="absolute -bottom-4 -left-4 w-32 h-32 bg-[#C9A24D]/10 rounded-2xl -z-10" />
          </motion.div>
        </div>
      </div>
    </section>
  );
}