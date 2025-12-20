import React from 'react';
import { motion, useInView } from 'framer-motion';
import { useRef } from 'react';
import { ArrowRight, Phone, Mail, MapPin } from 'lucide-react';
import { Button } from "@/components/ui/button";

export default function CTA() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 md:py-32 relative overflow-hidden">
      {/* Gradient Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0B1C2D] via-[#0B1C2D] to-[#0B1C2D]/95" />
      
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ 
            scale: [1, 1.2, 1],
            opacity: [0.1, 0.15, 0.1]
          }}
          transition={{ duration: 8, repeat: Infinity }}
          className="absolute top-0 left-1/4 w-[600px] h-[600px] bg-[#0FB9B1] rounded-full blur-3xl"
        />
        <motion.div
          animate={{ 
            scale: [1, 1.3, 1],
            opacity: [0.08, 0.12, 0.08]
          }}
          transition={{ duration: 10, repeat: Infinity, delay: 1 }}
          className="absolute bottom-0 right-1/4 w-[500px] h-[500px] bg-[#C9A24D] rounded-full blur-3xl"
        />
      </div>

      {/* Grid Pattern */}
      <div 
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage: `linear-gradient(#fff 1px, transparent 1px), linear-gradient(90deg, #fff 1px, transparent 1px)`,
          backgroundSize: '80px 80px'
        }}
      />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-[#0FB9B1]/30 bg-[#0FB9B1]/10 mb-6"
            >
              <span className="w-2 h-2 bg-[#0FB9B1] rounded-full animate-pulse" />
              <span className="text-[#0FB9B1] text-sm font-medium">Get Started Today</span>
            </motion.div>

            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white leading-tight mb-6">
              Start Your UAE Business with
              <span className="block mt-2">
                <span className="text-[#0FB9B1]">BizSole</span>
                <span className="text-[#C9A24D]"> Today</span>
              </span>
            </h2>

            <p className="text-gray-400 text-lg leading-relaxed mb-8">
              Take the first step towards your UAE business success. Our experts are ready 
              to guide you through every stage of your journey.
            </p>

            <Button 
              size="lg"
              className="group bg-[#0FB9B1] hover:bg-[#0FB9B1]/90 text-white px-8 py-6 text-lg rounded-full transition-all duration-300 hover:shadow-[0_0_40px_rgba(15,185,177,0.4)]"
              onClick={() => window.open('https://wa.me/971525283863', '_blank')}
            >
              Schedule Free Consultation
              <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
            </Button>
          </motion.div>

          {/* Right Content - Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="space-y-6"
          >
            {[
              { icon: Phone, label: "Call Us", value: "+971 52 528 3863", desc: "Mon-Sat, 9AM-6PM GST" },
              { icon: Mail, label: "Email Us", value: "info@bizsolconsultancy.com", desc: "We reply within 24 hours" },
              { icon: MapPin, label: "Visit Us", value: "Al Abbas Building 2, Bur Dubai", desc: "United Arab Emirates" }
            ].map((item, i) => (
              <motion.div
                key={item.label}
                initial={{ opacity: 0, y: 20 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                className="group flex items-start gap-4 p-6 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 hover:border-white/20 transition-all duration-300 cursor-pointer"
              >
                <div className="w-14 h-14 rounded-xl bg-gradient-to-br from-[#C9A24D]/20 to-[#C9A24D]/10 flex items-center justify-center flex-shrink-0">
                  <item.icon className="w-6 h-6 text-[#C9A24D]" />
                </div>
                <div>
                  <p className="text-gray-500 text-sm mb-1">{item.label}</p>
                  <p className="text-white font-semibold text-lg group-hover:text-[#0FB9B1] transition-colors">{item.value}</p>
                  <p className="text-gray-500 text-sm mt-1">{item.desc}</p>
                </div>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  );
}