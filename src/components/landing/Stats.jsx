import React, { useState, useEffect, useRef } from 'react';
import { motion, useInView } from 'framer-motion';
import { Building2, Users, Calendar, Award } from 'lucide-react';

const stats = [
  { 
    icon: Building2, 
    value: 5000, 
    suffix: "+",
    label: "Companies Formed",
    description: "Successfully established businesses"
  },
  { 
    icon: Users, 
    value: 10000, 
    suffix: "+",
    label: "Clients Served",
    description: "Trusted by entrepreneurs worldwide"
  },
  { 
    icon: Calendar, 
    value: 15, 
    suffix: "+",
    label: "Years of Experience",
    description: "Proven track record in UAE"
  },
  { 
    icon: Award, 
    value: 98, 
    suffix: "%",
    label: "Client Satisfaction",
    description: "Based on client feedback"
  }
];

function AnimatedCounter({ value, suffix, isInView }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isInView) return;
    
    let start = 0;
    const end = value;
    const duration = 2000;
    const increment = end / (duration / 16);

    const timer = setInterval(() => {
      start += increment;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);

    return () => clearInterval(timer);
  }, [value, isInView]);

  return (
    <span className="text-4xl md:text-5xl lg:text-6xl font-bold">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

export default function Stats() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section ref={ref} className="py-24 md:py-32 bg-white relative overflow-hidden">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-[0.02]">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 2px 2px, #0B1C2D 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }} />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#0FB9B1] font-semibold tracking-widest uppercase text-sm">Our Impact</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B1C2D] mt-4">
            Numbers That
            <span className="text-[#0FB9B1]"> Speak</span>
          </h2>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: index * 0.1 }}
              className="group text-center"
            >
              <div className="relative p-8 rounded-2xl bg-gradient-to-b from-gray-50 to-white border border-gray-100 hover:border-[#0FB9B1]/30 transition-all duration-500 hover:shadow-xl">
                {/* Icon */}
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 10 }}
                  className="w-16 h-16 mx-auto bg-gradient-to-br from-[#0B1C2D] to-[#0B1C2D]/80 rounded-2xl flex items-center justify-center mb-6 group-hover:shadow-lg transition-shadow duration-300"
                >
                  <stat.icon className="w-8 h-8 text-[#0FB9B1]" />
                </motion.div>

                {/* Value */}
                <div className="text-[#0B1C2D] mb-2">
                  <AnimatedCounter value={stat.value} suffix={stat.suffix} isInView={isInView} />
                </div>

                {/* Label */}
                <h3 className="text-lg font-bold text-[#0B1C2D] mb-2">{stat.label}</h3>
                <p className="text-gray-500 text-sm">{stat.description}</p>

                {/* Accent Line */}
                <motion.div
                  initial={{ scaleX: 0 }}
                  animate={isInView ? { scaleX: 1 } : {}}
                  transition={{ duration: 0.8, delay: 0.5 + index * 0.1 }}
                  className="absolute bottom-0 left-1/4 right-1/4 h-1 bg-gradient-to-r from-[#0FB9B1] to-[#C9A24D] rounded-full origin-center"
                />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}