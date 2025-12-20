import React, { useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef } from 'react';
import { Quote, ChevronLeft, ChevronRight, Star } from 'lucide-react';

const testimonials = [
  {
    name: "Ahmed Al-Rashid",
    role: "CEO, Tech Ventures LLC",
    image: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=200&q=80",
    content: "BizSole made our UAE expansion seamless. Their expertise in free zone setups and regulatory compliance saved us months of effort. Highly professional team!",
    rating: 5,
    company: "Dubai Internet City"
  },
  {
    name: "Sarah Mitchell",
    role: "Founder, Global Imports Co.",
    image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&q=80",
    content: "From company formation to VAT registration, BizSole handled everything flawlessly. Their transparent pricing and dedicated support exceeded our expectations.",
    rating: 5,
    company: "DMCC Free Zone"
  },
  {
    name: "Raj Patel",
    role: "Managing Director, FinServ Group",
    image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200&q=80",
    content: "Outstanding accounting services! Their team's attention to detail and proactive compliance updates have been invaluable for our multi-entity operations.",
    rating: 5,
    company: "Abu Dhabi"
  },
  {
    name: "Maria Chen",
    role: "CFO, Asian Retail Holdings",
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=200&q=80",
    content: "We've worked with several consultancies, but BizSole stands out for their deep knowledge and genuine commitment to client success. Truly a partner, not just a service provider.",
    rating: 5,
    company: "Sharjah"
  }
];

export default function Testimonials() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [currentIndex, setCurrentIndex] = useState(0);

  const next = () => setCurrentIndex((prev) => (prev + 1) % testimonials.length);
  const prev = () => setCurrentIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length);

  return (
    <section ref={ref} className="py-24 md:py-32 bg-gray-50 relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 bg-[#0FB9B1]/5 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-0 w-96 h-96 bg-[#C9A24D]/5 rounded-full blur-3xl" />

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <span className="text-[#C9A24D] font-semibold tracking-widest uppercase text-sm">Testimonials</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-[#0B1C2D] mt-4">
            What Our Clients
            <span className="text-[#C9A24D]"> Say</span>
          </h2>
        </motion.div>

        {/* Main Testimonial */}
        <div className="relative max-w-4xl mx-auto">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="bg-white rounded-3xl p-8 md:p-12 shadow-xl relative"
            >
              {/* Quote Icon */}
              <div className="absolute -top-6 left-8 w-12 h-12 bg-gradient-to-br from-[#0FB9B1] to-[#0FB9B1]/70 rounded-2xl flex items-center justify-center shadow-lg">
                <Quote className="w-6 h-6 text-white" />
              </div>

              {/* Stars */}
              <div className="flex gap-1 mb-6">
                {[...Array(testimonials[currentIndex].rating)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-[#C9A24D] text-[#C9A24D]" />
                ))}
              </div>

              {/* Content */}
              <p className="text-xl md:text-2xl text-[#0B1C2D] leading-relaxed mb-8 font-medium">
                "{testimonials[currentIndex].content}"
              </p>

              {/* Author */}
              <div className="flex items-center gap-4">
                <img
                  src={testimonials[currentIndex].image}
                  alt={testimonials[currentIndex].name}
                  className="w-16 h-16 rounded-full object-cover ring-4 ring-gray-100"
                />
                <div>
                  <h4 className="font-bold text-[#0B1C2D] text-lg">{testimonials[currentIndex].name}</h4>
                  <p className="text-gray-600">{testimonials[currentIndex].role}</p>
                  <p className="text-[#0FB9B1] text-sm font-medium">{testimonials[currentIndex].company}</p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-4 mt-8">
            <button
              onClick={prev}
              className="w-12 h-12 rounded-full border-2 border-[#0B1C2D]/20 flex items-center justify-center hover:border-[#0FB9B1] hover:bg-[#0FB9B1] hover:text-white transition-all duration-300"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>

            {/* Dots */}
            <div className="flex gap-2">
              {testimonials.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrentIndex(i)}
                  className={`w-3 h-3 rounded-full transition-all duration-300 ${
                    i === currentIndex 
                      ? 'bg-[#0FB9B1] w-8' 
                      : 'bg-gray-300 hover:bg-gray-400'
                  }`}
                />
              ))}
            </div>

            <button
              onClick={next}
              className="w-12 h-12 rounded-full border-2 border-[#0B1C2D]/20 flex items-center justify-center hover:border-[#0FB9B1] hover:bg-[#0FB9B1] hover:text-white transition-all duration-300"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Client Logos */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-20 pt-12 border-t border-gray-200"
        >
          <p className="text-center text-gray-500 text-sm uppercase tracking-widest mb-8">Trusted by businesses across UAE</p>
          <div className="flex flex-wrap items-center justify-center gap-8 md:gap-16">
            {['DMCC', 'JAFZA', 'DIFC', 'ADGM', 'SAIF Zone', 'RAK FTZ'].map((zone, i) => (
              <motion.div
                key={zone}
                initial={{ opacity: 0 }}
                animate={isInView ? { opacity: 1 } : {}}
                transition={{ delay: 0.6 + i * 0.1 }}
                className="text-gray-400 font-semibold text-lg hover:text-[#0FB9B1] transition-colors cursor-pointer"
              >
                {zone}
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}