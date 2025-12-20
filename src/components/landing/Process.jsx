// import React, { useState } from 'react';
// import { motion, useInView, AnimatePresence } from 'framer-motion';
// import { useRef } from 'react';
// import { MessageSquare, FileText, CheckCircle, TrendingUp, ArrowRight, X, Clock, Users, FileSearch, BarChart3 } from 'lucide-react';

// const steps = [
//   {
//     number: "01",
//     icon: MessageSquare,
//     title: "Consult",
//     description: "Free consultation to understand your business goals and recommend the best setup structure.",
//     color: "from-[#0FB9B1] to-[#0FB9B1]/70",
//     detailedInfo: {
//       overview: "Our expert consultants conduct a comprehensive analysis of your business needs, goals, and regulatory requirements to recommend the optimal setup structure for your UAE venture.",
//       duration: "1-2 business days",
//       deliverables: [
//         "Initial business assessment report",
//         "Recommended company structure (Mainland, Free Zone, or Offshore)",
//         "Cost estimation and timeline projection",
//         "Regulatory requirements checklist"
//       ],
//       nextSteps: "Once you approve the recommended structure, we move to the setup phase with all necessary documentation prepared."
//     }
//   },
//   {
//     number: "02",
//     icon: FileText,
//     title: "Setup",
//     description: "We handle all documentation, licensing, and registration with relevant authorities.",
//     color: "from-[#C9A24D] to-[#C9A24D]/70",
//     detailedInfo: {
//       overview: "Our team manages the entire company formation process, from document preparation to final licensing, ensuring a smooth and efficient setup experience.",
//       duration: "7-14 business days",
//       deliverables: [
//         "Complete documentation preparation and submission",
//         "Trade license acquisition",
//         "Initial approval certificates",
//         "Bank account setup assistance",
//         "Office space arrangement (if required)"
//       ],
//       nextSteps: "With your company officially registered, we ensure all compliance requirements are in place for smooth operations."
//     }
//   },
//   {
//     number: "03",
//     icon: CheckCircle,
//     title: "Compliance",
//     description: "Ensure your business meets all UAE regulatory requirements and stays compliant.",
//     color: "from-[#0FB9B1] to-[#0FB9B1]/70",
//     detailedInfo: {
//       overview: "We establish robust compliance frameworks and provide ongoing monitoring to ensure your business adheres to all UAE regulations, tax requirements, and corporate governance standards.",
//       duration: "Ongoing",
//       deliverables: [
//         "VAT registration and filing setup",
//         "Corporate tax compliance framework",
//         "ESR (Economic Substance Regulations) filing",
//         "AML compliance documentation",
//         "Annual audit coordination",
//         "Regular compliance health checks"
//       ],
//       nextSteps: "With compliance secured, we focus on strategic growth initiatives to scale your business."
//     }
//   },
//   {
//     number: "04",
//     icon: TrendingUp,
//     title: "Growth",
//     description: "Ongoing support and advisory services to help your business thrive and expand.",
//     color: "from-[#C9A24D] to-[#C9A24D]/70",
//     detailedInfo: {
//       overview: "Our strategic advisory services help you identify growth opportunities, optimize operations, and expand your business footprint in the UAE and beyond.",
//       duration: "Ongoing partnership",
//       deliverables: [
//         "Monthly financial analysis and reporting",
//         "Cash flow optimization strategies",
//         "Business expansion consulting",
//         "Market entry support for new ventures",
//         "Strategic financial planning",
//         "Dedicated account manager support"
//       ],
//       nextSteps: "Your success is our success. We continue to support your growth journey at every milestone."
//     }
//   }
// ];

// export default function Process() {
//   const ref = useRef(null);
//   const isInView = useInView(ref, { once: true, margin: "-100px" });
//   const [selectedStep, setSelectedStep] = useState(null);
//   const [activeStep, setActiveStep] = useState(0);

//   return (
//     <section ref={ref} className="py-24 md:py-32 bg-[#0B1C2D] relative overflow-hidden">
//       {/* Detailed Modal Portal */}
//       <AnimatePresence>
//         {selectedStep && (
//           <>
//             {/* Backdrop */}
//             <motion.div
//               initial={{ opacity: 0 }}
//               animate={{ opacity: 1 }}
//               exit={{ opacity: 0 }}
//               onClick={() => setSelectedStep(null)}
//               className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9998]"
//               style={{ position: 'fixed' }}
//             />

//             {/* Modal */}
//             <motion.div
//               initial={{ opacity: 0, scale: 0.9, y: 20 }}
//               animate={{ opacity: 1, scale: 1, y: 0 }}
//               exit={{ opacity: 0, scale: 0.9, y: 20 }}
//               transition={{ type: "spring", duration: 0.5 }}
//               style={{ position: 'fixed', top: '50%', left: '50%', transform: 'translate(-50%, -50%)' }}
//               className="w-[90%] md:w-full md:max-w-4xl max-h-[90vh] bg-white rounded-3xl z-[9999] overflow-hidden shadow-2xl"
//             >
//               {/* Header */}
//               <div className={`bg-gradient-to-br ${selectedStep.color} p-8 relative overflow-hidden`}>
//                 <div className="absolute inset-0 opacity-10">
//                   <div className="absolute top-0 right-0 w-64 h-64 border border-white rounded-full" />
//                   <div className="absolute bottom-0 left-0 w-48 h-48 border border-white rounded-full" />
//                 </div>
                
//                 <div className="relative flex items-start justify-between">
//                   <div className="flex items-center gap-4">
//                     <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
//                       <selectedStep.icon className="w-8 h-8 text-white" />
//                     </div>
//                     <div>
//                       <p className="text-white/80 text-sm font-medium">Step {selectedStep.number}</p>
//                       <h3 className="text-3xl font-bold text-white">{selectedStep.title}</h3>
//                     </div>
//                   </div>
//                   <button
//                     onClick={() => setSelectedStep(null)}
//                     className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
//                   >
//                     <X className="w-5 h-5 text-white" />
//                   </button>
//                 </div>
//               </div>

//               {/* Content */}
//               <div className="p-8 overflow-y-auto max-h-[calc(90vh-200px)]">
//                 {/* Overview */}
//                 <div className="mb-8">
//                   <h4 className="text-xl font-bold text-[#0B1C2D] mb-3 flex items-center gap-2">
//                     <FileSearch className="w-5 h-5 text-[#0FB9B1]" />
//                     Overview
//                   </h4>
//                   <p className="text-gray-600 leading-relaxed">
//                     {selectedStep.detailedInfo.overview}
//                   </p>
//                 </div>

//                 {/* Duration */}
//                 <div className="mb-8 bg-gray-50 rounded-xl p-6">
//                   <div className="flex items-center gap-3">
//                     <Clock className="w-6 h-6 text-[#C9A24D]" />
//                     <div>
//                       <p className="text-sm text-gray-500 font-medium">Expected Duration</p>
//                       <p className="text-lg font-bold text-[#0B1C2D]">{selectedStep.detailedInfo.duration}</p>
//                     </div>
//                   </div>
//                 </div>

//                 {/* Deliverables */}
//                 <div className="mb-8">
//                   <h4 className="text-xl font-bold text-[#0B1C2D] mb-4 flex items-center gap-2">
//                     <BarChart3 className="w-5 h-5 text-[#0FB9B1]" />
//                     What You'll Receive
//                   </h4>
//                   <div className="grid gap-3">
//                     {selectedStep.detailedInfo.deliverables.map((item, index) => (
//                       <motion.div
//                         key={index}
//                         initial={{ opacity: 0, x: -20 }}
//                         animate={{ opacity: 1, x: 0 }}
//                         transition={{ delay: index * 0.1 }}
//                         className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl hover:bg-[#0FB9B1]/5 transition-colors"
//                       >
//                         <CheckCircle className="w-5 h-5 text-[#0FB9B1] flex-shrink-0 mt-0.5" />
//                         <span className="text-gray-700">{item}</span>
//                       </motion.div>
//                     ))}
//                   </div>
//                 </div>

//                 {/* Next Steps */}
//                 <div className="bg-gradient-to-br from-[#0FB9B1]/10 to-[#C9A24D]/10 rounded-xl p-6 border-2 border-dashed border-[#0FB9B1]/30">
//                   <h4 className="text-lg font-bold text-[#0B1C2D] mb-2 flex items-center gap-2">
//                     <ArrowRight className="w-5 h-5 text-[#0FB9B1]" />
//                     What Happens Next
//                   </h4>
//                   <p className="text-gray-700">
//                     {selectedStep.detailedInfo.nextSteps}
//                   </p>
//                 </div>

//                 {/* CTA */}
//                 <div className="mt-8 text-center">
//                   <button
//                     onClick={() => {
//                       setSelectedStep(null);
//                       window.open('https://wa.me/971525283863', '_blank');
//                     }}
//                     className="inline-flex items-center gap-2 bg-[#0FB9B1] hover:bg-[#0FB9B1]/90 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(15,185,177,0.3)]"
//                   >
//                     Get Started with This Step
//                     <ArrowRight className="w-5 h-5" />
//                   </button>
//                 </div>
//               </div>
//             </motion.div>
//           </>
//         )}
//       </AnimatePresence>
//       {/* Background Elements */}
//       <div className="absolute inset-0">
//         <motion.div
//           animate={{ rotate: 360 }}
//           transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
//           className="absolute top-20 left-20 w-[600px] h-[600px] border border-white/5 rounded-full"
//         />
//         <motion.div
//           animate={{ rotate: -360 }}
//           transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
//           className="absolute bottom-20 right-20 w-[400px] h-[400px] border border-white/5 rounded-full"
//         />
//       </div>

//       <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
//         {/* Header */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={isInView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.8 }}
//           className="text-center mb-20"
//         >
//           <span className="text-[#0FB9B1] font-semibold tracking-widest uppercase text-sm">Our Process</span>
//           <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-4">
//             Four Steps to
//             <span className="text-[#C9A24D]"> Success</span>
//           </h2>
//           <p className="text-gray-400 text-lg mt-4 max-w-2xl mx-auto">
//             A streamlined journey from consultation to business growth
//           </p>
//         </motion.div>

//         {/* Process Steps */}
//         <div className="relative">
//           {/* Connecting Line */}
//           <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-y-1/2" />

//           <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
//             {steps.map((step, index) => (
//               <motion.div
//                 key={step.title}
//                 initial={{ opacity: 0, y: 50 }}
//                 animate={isInView ? { opacity: 1, y: 0 } : {}}
//                 transition={{ duration: 0.6, delay: index * 0.15 }}
//                 className="relative group"
//                 onMouseEnter={() => setActiveStep(index)}
//               >
//                 {/* Arrow between steps */}
//                 {index < 3 && (
//                   <div className="hidden lg:block absolute top-1/2 -right-4 -translate-y-1/2 z-10">
//                     <motion.div
//                       initial={{ opacity: 0, x: -10 }}
//                       animate={isInView ? { opacity: 1, x: 0 } : {}}
//                       transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
//                     >
//                       <ArrowRight className={`w-8 h-8 transition-colors duration-300 ${
//                         activeStep >= index ? 'text-[#0FB9B1]' : 'text-white/30'
//                       }`} />
//                     </motion.div>
//                   </div>
//                 )}

//                 <motion.div 
//                   onClick={() => setSelectedStep(step)}
//                   className={`relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border cursor-pointer transition-all duration-500 ${
//                     activeStep === index 
//                       ? 'border-[#0FB9B1] bg-white/10 shadow-[0_0_30px_rgba(15,185,177,0.2)]' 
//                       : 'border-white/10 hover:border-white/20 hover:bg-white/10'
//                   }`}
//                   whileHover={{ scale: 1.02 }}
//                   whileTap={{ scale: 0.98 }}
//                 >
//                   {/* Step Number */}
//                   <motion.div
//                     whileHover={{ scale: 1.1, rotate: 5 }}
//                     className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 shadow-lg`}
//                   >
//                     <step.icon className="w-8 h-8 text-white" />
//                   </motion.div>

//                   {/* Number Badge */}
//                   <div className={`absolute top-6 right-6 text-5xl font-bold transition-colors duration-500 ${
//                     activeStep === index ? 'text-[#0FB9B1]/20' : 'text-white/5 group-hover:text-white/10'
//                   }`}>
//                     {step.number}
//                   </div>

//                   <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
//                   <p className="text-gray-400 leading-relaxed mb-4">{step.description}</p>

//                   {/* Click to learn more indicator */}
//                   <div className="flex items-center gap-2 text-[#0FB9B1] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
//                     <span>Click to learn more</span>
//                     <ArrowRight className="w-4 h-4" />
//                   </div>

//                   {/* Animated Border */}
//                   <motion.div
//                     initial={{ scaleX: 0 }}
//                     animate={isInView ? { scaleX: activeStep >= index ? 1 : 0.3 } : {}}
//                     transition={{ duration: 0.8, delay: 0.5 + index * 0.15 }}
//                     className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${step.color} rounded-b-2xl origin-left`}
//                   />
//                 </motion.div>
//               </motion.div>
//             ))}
//           </div>
//         </div>

//         {/* Progress Indicator */}
//         <motion.div
//           initial={{ opacity: 0 }}
//           animate={isInView ? { opacity: 1 } : {}}
//           transition={{ duration: 0.8, delay: 1 }}
//           className="mt-12 flex justify-center gap-3"
//         >
//           {steps.map((_, index) => (
//             <motion.div
//               key={index}
//               className={`h-2 rounded-full transition-all duration-500 ${
//                 activeStep >= index ? 'bg-[#0FB9B1] w-12' : 'bg-white/20 w-8'
//               }`}
//               animate={{
//                 width: activeStep >= index ? 48 : 32
//               }}
//             />
//           ))}
//         </motion.div>

//         {/* CTA */}
//         <motion.div
//           initial={{ opacity: 0, y: 30 }}
//           animate={isInView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 0.8, delay: 0.8 }}
//           className="text-center mt-16"
//         >
//           <button 
//             onClick={() => window.open('https://wa.me/971525283863', '_blank')}
//             className="group inline-flex items-center gap-2 bg-white text-[#0B1C2D] font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:bg-[#0FB9B1] hover:text-white hover:shadow-[0_0_40px_rgba(15,185,177,0.3)]"
//           >
//             Start Your Journey Today
//             <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
//           </button>
//         </motion.div>
//       </div>
//     </section>
//   );
// }

import React, { useState } from 'react';
import { motion, useInView, AnimatePresence } from 'framer-motion';
import { useRef } from 'react';
import { MessageSquare, FileText, CheckCircle, TrendingUp, ArrowRight, X, Clock, Users, FileSearch, BarChart3 } from 'lucide-react';

const steps = [
  {
    number: "01",
    icon: MessageSquare,
    title: "Consult",
    description: "Free consultation to understand your business goals and recommend the best setup structure.",
    color: "from-[#0FB9B1] to-[#0FB9B1]/70",
    detailedInfo: {
      overview: "Our expert consultants conduct a comprehensive analysis of your business needs, goals, and regulatory requirements to recommend the optimal setup structure for your UAE venture.",
      duration: "1-2 business days",
      deliverables: [
        "Initial business assessment report",
        "Recommended company structure (Mainland, Free Zone, or Offshore)",
        "Cost estimation and timeline projection",
        "Regulatory requirements checklist"
      ],
      nextSteps: "Once you approve the recommended structure, we move to the setup phase with all necessary documentation prepared."
    }
  },
  {
    number: "02",
    icon: FileText,
    title: "Setup",
    description: "We handle all documentation, licensing, and registration with relevant authorities.",
    color: "from-[#C9A24D] to-[#C9A24D]/70",
    detailedInfo: {
      overview: "Our team manages the entire company formation process, from document preparation to final licensing, ensuring a smooth and efficient setup experience.",
      duration: "7-14 business days",
      deliverables: [
        "Complete documentation preparation and submission",
        "Trade license acquisition",
        "Initial approval certificates",
        "Bank account setup assistance",
        "Office space arrangement (if required)"
      ],
      nextSteps: "With your company officially registered, we ensure all compliance requirements are in place for smooth operations."
    }
  },
  {
    number: "03",
    icon: CheckCircle,
    title: "Compliance",
    description: "Ensure your business meets all UAE regulatory requirements and stays compliant.",
    color: "from-[#0FB9B1] to-[#0FB9B1]/70",
    detailedInfo: {
      overview: "We establish robust compliance frameworks and provide ongoing monitoring to ensure your business adheres to all UAE regulations, tax requirements, and corporate governance standards.",
      duration: "Ongoing",
      deliverables: [
        "VAT registration and filing setup",
        "Corporate tax compliance framework",
        "ESR (Economic Substance Regulations) filing",
        "AML compliance documentation",
        "Annual audit coordination",
        "Regular compliance health checks"
      ],
      nextSteps: "With compliance secured, we focus on strategic growth initiatives to scale your business."
    }
  },
  {
    number: "04",
    icon: TrendingUp,
    title: "Growth",
    description: "Ongoing support and advisory services to help your business thrive and expand.",
    color: "from-[#C9A24D] to-[#C9A24D]/70",
    detailedInfo: {
      overview: "Our strategic advisory services help you identify growth opportunities, optimize operations, and expand your business footprint in the UAE and beyond.",
      duration: "Ongoing partnership",
      deliverables: [
        "Monthly financial analysis and reporting",
        "Cash flow optimization strategies",
        "Business expansion consulting",
        "Market entry support for new ventures",
        "Strategic financial planning",
        "Dedicated account manager support"
      ],
      nextSteps: "Your success is our success. We continue to support your growth journey at every milestone."
    }
  }
];

export default function Process() {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [selectedStep, setSelectedStep] = useState(null);
  const [activeStep, setActiveStep] = useState(0);

  return (
    <section id="process" ref={ref} className="py-24 md:py-32 bg-[#0B1C2D] relative overflow-hidden">
      {/* Detailed Modal Portal */}
      <AnimatePresence>
        {selectedStep && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedStep(null)}
              className="fixed inset-0 bg-black/80 backdrop-blur-sm z-[9998]"
              style={{ position: 'fixed' }}
            />

            {/* Centered Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.9, x: "-50%", y: "-45%" }}
              animate={{ opacity: 1, scale: 1, x: "-50%", y: "-50%" }}
              exit={{ opacity: 0, scale: 0.9, x: "-50%", y: "-45%" }}
              transition={{ type: "spring", duration: 0.5, bounce: 0.3 }}
              style={{ position: 'fixed', top: '50%', left: '50%' }}
              className="w-[90%] md:w-full md:max-w-4xl max-h-[90vh] bg-white rounded-3xl z-[9999] overflow-hidden shadow-2xl"
            >
              {/* Modal Header */}
              <div className={`bg-gradient-to-br ${selectedStep.color} p-8 relative overflow-hidden`}>
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-0 right-0 w-64 h-64 border border-white rounded-full" />
                  <div className="absolute bottom-0 left-0 w-48 h-48 border border-white rounded-full" />
                </div>
                
                <div className="relative flex items-start justify-between">
                  <div className="flex items-center gap-4">
                    <div className="w-16 h-16 bg-white/20 backdrop-blur-sm rounded-2xl flex items-center justify-center">
                      <selectedStep.icon className="w-8 h-8 text-white" />
                    </div>
                    <div>
                      <p className="text-white/80 text-sm font-medium">Step {selectedStep.number}</p>
                      <h3 className="text-3xl font-bold text-white">{selectedStep.title}</h3>
                    </div>
                  </div>
                  <button
                    onClick={() => setSelectedStep(null)}
                    className="w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center transition-colors"
                  >
                    <X className="w-5 h-5 text-white" />
                  </button>
                </div>
              </div>

              {/* Modal Body */}
              <div className="p-8 overflow-y-auto max-h-[calc(90vh-200px)]">
                <div className="mb-8">
                  <h4 className="text-xl font-bold text-[#0B1C2D] mb-3 flex items-center gap-2">
                    <FileSearch className="w-5 h-5 text-[#0FB9B1]" />
                    Overview
                  </h4>
                  <p className="text-gray-600 leading-relaxed">
                    {selectedStep.detailedInfo.overview}
                  </p>
                </div>

                <div className="mb-8 bg-gray-50 rounded-xl p-6">
                  <div className="flex items-center gap-3">
                    <Clock className="w-6 h-6 text-[#C9A24D]" />
                    <div>
                      <p className="text-sm text-gray-500 font-medium">Expected Duration</p>
                      <p className="text-lg font-bold text-[#0B1C2D]">{selectedStep.detailedInfo.duration}</p>
                    </div>
                  </div>
                </div>

                <div className="mb-8">
                  <h4 className="text-xl font-bold text-[#0B1C2D] mb-4 flex items-center gap-2">
                    <BarChart3 className="w-5 h-5 text-[#0FB9B1]" />
                    What You'll Receive
                  </h4>
                  <div className="grid gap-3">
                    {selectedStep.detailedInfo.deliverables.map((item, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start gap-3 p-4 bg-gray-50 rounded-xl hover:bg-[#0FB9B1]/5 transition-colors"
                      >
                        <CheckCircle className="w-5 h-5 text-[#0FB9B1] flex-shrink-0 mt-0.5" />
                        <span className="text-gray-700">{item}</span>
                      </motion.div>
                    ))}
                  </div>
                </div>

                <div className="bg-gradient-to-br from-[#0FB9B1]/10 to-[#C9A24D]/10 rounded-xl p-6 border-2 border-dashed border-[#0FB9B1]/30">
                  <h4 className="text-lg font-bold text-[#0B1C2D] mb-2 flex items-center gap-2">
                    <ArrowRight className="w-5 h-5 text-[#0FB9B1]" />
                    What Happens Next
                  </h4>
                  <p className="text-gray-700">
                    {selectedStep.detailedInfo.nextSteps}
                  </p>
                </div>

                <div className="mt-8 text-center">
                  <button
                    onClick={() => {
                      setSelectedStep(null);
                      window.open('https://wa.me/971525283863', '_blank');
                    }}
                    className="inline-flex items-center gap-2 bg-[#0FB9B1] hover:bg-[#0FB9B1]/90 text-white font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:shadow-[0_0_30px_rgba(15,185,177,0.3)]"
                  >
                    Get Started with This Step
                    <ArrowRight className="w-5 h-5" />
                  </button>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Background Shapes */}
      <div className="absolute inset-0">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 100, repeat: Infinity, ease: "linear" }}
          className="absolute top-20 left-20 w-[600px] h-[600px] border border-white/5 rounded-full"
        />
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 80, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-20 right-20 w-[400px] h-[400px] border border-white/5 rounded-full"
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 lg:px-8 relative">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-20"
        >
          <span className="text-[#0FB9B1] font-semibold tracking-widest uppercase text-sm">Our Process</span>
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white mt-4">
            Four Steps to
            <span className="text-[#C9A24D]"> Success</span>
          </h2>
          <p className="text-gray-400 text-lg mt-4 max-w-2xl mx-auto">
            A streamlined journey from consultation to business growth
          </p>
        </motion.div>

        {/* Process Cards Grid */}
        <div className="relative">
          <div className="hidden lg:block absolute top-1/2 left-0 right-0 h-0.5 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-y-1/2" />

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {steps.map((step, index) => (
              <motion.div
                key={step.title}
                initial={{ opacity: 0, y: 50 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: index * 0.15 }}
                className="relative group"
                onMouseEnter={() => setActiveStep(index)}
              >
                {index < 3 && (
                  <div className="hidden lg:block absolute top-1/2 -right-4 -translate-y-1/2 z-10">
                    <motion.div
                      initial={{ opacity: 0, x: -10 }}
                      animate={isInView ? { opacity: 1, x: 0 } : {}}
                      transition={{ duration: 0.5, delay: 0.8 + index * 0.1 }}
                    >
                      <ArrowRight className={`w-8 h-8 transition-colors duration-300 ${
                        activeStep >= index ? 'text-[#0FB9B1]' : 'text-white/30'
                      }`} />
                    </motion.div>
                  </div>
                )}

                <motion.div 
                  onClick={() => setSelectedStep(step)}
                  className={`relative bg-white/5 backdrop-blur-sm rounded-2xl p-8 border cursor-pointer transition-all duration-500 ${
                    activeStep === index 
                      ? 'border-[#0FB9B1] bg-white/10 shadow-[0_0_30px_rgba(15,185,177,0.2)]' 
                      : 'border-white/10 hover:border-white/20 hover:bg-white/10'
                  }`}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <motion.div
                    whileHover={{ scale: 1.1, rotate: 5 }}
                    className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${step.color} flex items-center justify-center mb-6 shadow-lg`}
                  >
                    <step.icon className="w-8 h-8 text-white" />
                  </motion.div>

                  <div className={`absolute top-6 right-6 text-5xl font-bold transition-colors duration-500 ${
                    activeStep === index ? 'text-[#0FB9B1]/20' : 'text-white/5 group-hover:text-white/10'
                  }`}>
                    {step.number}
                  </div>

                  <h3 className="text-xl font-bold text-white mb-3">{step.title}</h3>
                  <p className="text-gray-400 leading-relaxed mb-4">{step.description}</p>

                  <div className="flex items-center gap-2 text-[#0FB9B1] text-sm font-medium opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <span>Click to learn more</span>
                    <ArrowRight className="w-4 h-4" />
                  </div>

                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={isInView ? { scaleX: activeStep >= index ? 1 : 0.3 } : {}}
                    transition={{ duration: 0.8, delay: 0.5 + index * 0.15 }}
                    className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${step.color} rounded-b-2xl origin-left`}
                  />
                </motion.div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Indicator Progress Dots */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={isInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8, delay: 1 }}
          className="mt-12 flex justify-center gap-3"
        >
          {steps.map((_, index) => (
            <motion.div
              key={index}
              className={`h-2 rounded-full transition-all duration-500 ${
                activeStep >= index ? 'bg-[#0FB9B1] w-12' : 'bg-white/20 w-8'
              }`}
              animate={{
                width: activeStep >= index ? 48 : 32
              }}
            />
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="text-center mt-16"
        >
          <button 
            onClick={() => window.open('https://wa.me/971525283863', '_blank')}
            className="group inline-flex items-center gap-2 bg-white text-[#0B1C2D] font-semibold px-8 py-4 rounded-full transition-all duration-300 hover:bg-[#0FB9B1] hover:text-white hover:shadow-[0_0_40px_rgba(15,185,177,0.3)]"
          >
            Start Your Journey Today
            <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
          </button>
        </motion.div>
      </div>
    </section>
  );
}